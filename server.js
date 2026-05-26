const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const { QUESTION_BANK, getQuestions } = require('./public/questions.js');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

// Room storage
const rooms = {};

function generateCode() {
  return Math.random().toString(36).substring(2, 6).toUpperCase();
}

function shuffleAndPick(n = 15) {
  return [...QUESTION_BANK].sort(() => Math.random() - 0.5).slice(0, n);
}

io.on('connection', (socket) => {

  // HOST: create a room
  socket.on('create-room', ({ hostName }) => {
    let code;
    do { code = generateCode(); } while (rooms[code]);

    rooms[code] = {
      code,
      host: socket.id,
      hostName,
      players: {},
      state: 'lobby',   // lobby | playing | ended
      questions: [],
      currentQ: -1,
      timer: null
    };

    socket.join(code);
    socket.emit('room-created', { code });
  });

  // PLAYER: join a room
  socket.on('join-room', ({ code, name }) => {
    const room = rooms[code];
    if (!room) return socket.emit('join-error', 'Room not found. Check your code!');
    if (room.state !== 'lobby') return socket.emit('join-error', 'Game already started!');
    if (Object.keys(room.players).length >= 30) return socket.emit('join-error', 'Room is full!');

    const colors = ['#FF6B6B','#4ECDC4','#FFE66D','#A8E6CF','#FF8B94','#C7B8EA','#88D8B0','#FFEAA7','#DDA0DD','#98D8C8'];
    const usedColors = Object.values(room.players).map(p => p.color);
    const color = colors.find(c => !usedColors.includes(c)) || colors[Math.floor(Math.random()*colors.length)];

    room.players[socket.id] = { id: socket.id, name, score: 0, progress: 0, answered: false, lastCorrect: false, color };
    socket.join(code);
    socket.data.room = code;
    socket.data.name = name;

    io.to(room.host).emit('player-joined', { players: Object.values(room.players) });
    socket.emit('join-success', { color, players: Object.values(room.players) });
  });

  // HOST: kick off the game
  socket.on('start-game', ({ code }) => {
    const room = rooms[code];
    if (!room || room.host !== socket.id) return;

    room.questions = shuffleAndPick(15);
    room.state = 'playing';
    room.currentQ = -1;

    io.to(code).emit('game-starting', { totalQuestions: room.questions.length });

    setTimeout(() => sendQuestion(code), 2000);
  });

  function sendQuestion(code) {
    const room = rooms[code];
    if (!room) return;

    room.currentQ++;
    if (room.currentQ >= room.questions.length) return endGame(code);

    const q = room.questions[room.currentQ];
    // Reset answered flags
    Object.values(room.players).forEach(p => { p.answered = false; p.lastCorrect = false; });

    const payload = {
      index: room.currentQ,
      total: room.questions.length,
      type: q.type,
      q: q.q,
      options: q.type === 'mc' ? q.options : ['True', 'False']
    };

    io.to(code).emit('question', payload);

    // 20 second timer
    let timeLeft = 20;
    room.timer = setInterval(() => {
      timeLeft--;
      io.to(code).emit('timer', { timeLeft });
      if (timeLeft <= 0) {
        clearInterval(room.timer);
        revealAnswer(code);
      }
    }, 1000);
  }

  function revealAnswer(code) {
    const room = rooms[code];
    if (!room) return;
    const q = room.questions[room.currentQ];
    const correctIndex = q.type === 'tf' ? (q.a ? 0 : 1) : q.a;

    io.to(code).emit('reveal', {
      correctIndex,
      correctText: q.type === 'mc' ? q.options[q.a] : (q.a ? 'True' : 'False'),
      players: Object.values(room.players).map(p => ({ id: p.id, name: p.name, score: p.score, progress: p.progress, color: p.color, lastCorrect: p.lastCorrect }))
    });

    setTimeout(() => {
      if (room.currentQ + 1 < room.questions.length) sendQuestion(code);
      else endGame(code);
    }, 3000);
  }

  // PLAYER: submit answer
  socket.on('submit-answer', ({ answerIndex }) => {
    const code = socket.data.room;
    const room = rooms[code];
    if (!room || room.state !== 'playing') return;

    const player = room.players[socket.id];
    if (!player || player.answered) return;

    player.answered = true;
    const q = room.questions[room.currentQ];
    const correctIndex = q.type === 'tf' ? (q.a ? 0 : 1) : q.a;
    const correct = answerIndex === correctIndex;

    if (correct) {
      player.score += 100;
      player.progress = Math.min(100, player.progress + Math.round(100 / room.questions.length));
      player.lastCorrect = true;
    }

    socket.emit('answer-result', { correct, correctIndex });

    // Broadcast updated car positions to host
    io.to(room.host).emit('cars-update', {
      players: Object.values(room.players).map(p => ({ id: p.id, name: p.name, score: p.score, progress: p.progress, color: p.color }))
    });

    // If all players answered, end question early
    const allAnswered = Object.values(room.players).every(p => p.answered);
    if (allAnswered) {
      clearInterval(room.timer);
      revealAnswer(code);
    }
  });

  function endGame(code) {
    const room = rooms[code];
    if (!room) return;
    room.state = 'ended';

    const sorted = Object.values(room.players).sort((a, b) => b.score - a.score);
    io.to(code).emit('game-over', { leaderboard: sorted });
  }

  // HOST: play again (new question set)
  socket.on('play-again', ({ code }) => {
    const room = rooms[code];
    if (!room || room.host !== socket.id) return;
    Object.values(room.players).forEach(p => { p.score = 0; p.progress = 0; p.answered = false; });
    room.state = 'lobby';
    io.to(code).emit('back-to-lobby', { players: Object.values(room.players) });
  });

  socket.on('disconnect', () => {
    const code = socket.data?.room;
    if (!code || !rooms[code]) return;
    const room = rooms[code];
    if (room.host === socket.id) {
      io.to(code).emit('host-left');
      clearInterval(room.timer);
      delete rooms[code];
    } else {
      delete room.players[socket.id];
      io.to(room.host).emit('player-joined', { players: Object.values(room.players) });
    }
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => console.log(`Electron Rush running on http://localhost:${PORT}`));
