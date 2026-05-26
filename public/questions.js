const QUESTION_BANK = [
  // IONIC BOND BASICS
  {
    type: 'mc',
    q: 'What is an ionic bond?',
    options: [
      'Transfer of electrons forming oppositely charged ions held by electrostatic attraction',
      'Sharing of electrons between two non-metals',
      'Electrostatic attraction between metal ions and delocalised electrons',
      'Donation of electrons between two metals'
    ],
    a: 0
  },
  {
    type: 'tf',
    q: 'An ionic bond forms between a metal and a non-metal.',
    a: true
  },
  {
    type: 'mc',
    q: 'What are valence electrons?',
    options: [
      'Electrons in the outermost shell',
      'Electrons in the innermost shell',
      'Electrons shared between atoms',
      'Electrons found in the nucleus'
    ],
    a: 0
  },
  {
    type: 'mc',
    q: 'What is the electron configuration of sodium (Na)?',
    options: ['2,8,1', '2,8,2', '2,1', '2,8,8,1'],
    a: 0
  },
  {
    type: 'mc',
    q: 'What is the electron configuration of chlorine (Cl)?',
    options: ['2,8,7', '2,7', '2,8,8', '2,8,6'],
    a: 0
  },
  {
    type: 'mc',
    q: 'What does the octet rule state?',
    options: [
      'Atoms gain, lose or share electrons to achieve a full outer shell of 8 electrons',
      'Atoms always share 8 electrons when bonding',
      'Only 8 elements can form bonds',
      'Atoms need 8 protons to be stable'
    ],
    a: 0
  },
  // ION FORMATION
  {
    type: 'mc',
    q: 'What charge does a sodium ion have?',
    options: ['1+', '1-', '2+', '2-'],
    a: 0
  },
  {
    type: 'mc',
    q: 'What charge does a chloride ion have?',
    options: ['1-', '1+', '2-', '2+'],
    a: 0
  },
  {
    type: 'mc',
    q: 'How many electrons does magnesium lose to become Mg²⁺?',
    options: ['2', '1', '3', '4'],
    a: 0
  },
  {
    type: 'mc',
    q: 'What charge does an oxide ion have?',
    options: ['2-', '2+', '1-', '1+'],
    a: 0
  },
  {
    type: 'mc',
    q: 'How many electrons does aluminium lose to form Al³⁺?',
    options: ['3', '2', '1', '4'],
    a: 0
  },
  {
    type: 'mc',
    q: 'Calcium is in Group 2. What charge will a calcium ion have?',
    options: ['2+', '2-', '1+', '1-'],
    a: 0
  },
  // IONIC FORMULAS
  {
    type: 'mc',
    q: 'What is the formula of sodium chloride?',
    options: ['NaCl', 'NaCl₂', 'Na₂Cl', 'Na₂Cl₂'],
    a: 0
  },
  {
    type: 'mc',
    q: 'What is the formula of magnesium oxide?',
    options: ['MgO', 'MgO₂', 'Mg₂O', 'Mg₂O₂'],
    a: 0
  },
  {
    type: 'mc',
    q: 'What is the formula of calcium chloride?',
    options: ['CaCl₂', 'CaCl', 'Ca₂Cl', 'CaCl₃'],
    a: 0
  },
  {
    type: 'mc',
    q: 'What is the formula of potassium sulfide?',
    options: ['K₂S', 'KS', 'KS₂', 'K₂S₂'],
    a: 0
  },
  {
    type: 'mc',
    q: 'What is the formula of aluminium oxide?',
    options: ['Al₂O₃', 'AlO', 'Al₃O₂', 'AlO₃'],
    a: 0
  },
  {
    type: 'tf',
    q: 'Calcium oxide (CaO) has a 1:1 ratio of Ca²⁺ to O²⁻ ions.',
    a: true
  },
  // LATTICE STRUCTURE & PROPERTIES
  {
    type: 'mc',
    q: 'What type of structure do ionic compounds form?',
    options: ['Giant ionic lattice', 'Simple molecular structure', 'Giant metallic lattice', 'Covalent network'],
    a: 0
  },
  {
    type: 'mc',
    q: 'Why do ionic solids have high melting points?',
    options: [
      'Strong electrostatic attraction throughout the giant lattice requires large amounts of energy to overcome',
      'Weak bonds between molecules make it hard to separate them',
      'Delocalised electrons hold the structure together strongly',
      'Large molecules are difficult to pull apart'
    ],
    a: 0
  },
  {
    type: 'tf',
    q: 'Ionic solids are hard but brittle.',
    a: true
  },
  {
    type: 'mc',
    q: 'Why are ionic solids brittle?',
    options: [
      'When layers shift, same charges align and repel, shattering the structure',
      'The bonds are too weak to hold under pressure',
      'Delocalised electrons cannot prevent cracking',
      'The lattice is irregular and breaks easily'
    ],
    a: 0
  },
  {
    type: 'mc',
    q: 'In the ionic lattice, each ion is surrounded by ions of...',
    options: ['Opposite charge', 'The same charge', 'No charge', 'Mixed charges'],
    a: 0
  },
  // CONDUCTIVITY
  {
    type: 'tf',
    q: 'Solid NaCl can conduct electricity.',
    a: false
  },
  {
    type: 'mc',
    q: 'Why does solid NaCl NOT conduct electricity?',
    options: [
      'Ions are held in fixed positions in the lattice and cannot move to carry charge',
      'There are no charged particles present in NaCl',
      'The ions are too large to carry charge',
      'The electrostatic attraction is too weak to create charge flow'
    ],
    a: 0
  },
  {
    type: 'tf',
    q: 'Molten NaCl can conduct electricity.',
    a: true
  },
  {
    type: 'mc',
    q: 'Why does NaCl dissolved in water conduct electricity?',
    options: [
      'Water separates the ions from the lattice, making them free to move and carry charge',
      'Water provides extra electrons for conduction',
      'The covalent bonds in water break, releasing electrons',
      'The lattice becomes stronger in water, allowing conduction'
    ],
    a: 0
  },
  {
    type: 'mc',
    q: 'What are the charge carriers in molten NaCl?',
    options: ['Ions (Na⁺ and Cl⁻)', 'Electrons', 'Protons', 'Neutrons'],
    a: 0
  },
  // METALLIC BONDING
  {
    type: 'mc',
    q: 'What is a metallic bond?',
    options: [
      'Electrostatic attraction between positive metal cations and a sea of delocalised electrons',
      'Transfer of electrons between two metal atoms',
      'Sharing of electrons between metal atoms',
      'Attraction between positive and negative metal ions'
    ],
    a: 0
  },
  {
    type: 'mc',
    q: 'What are the charge carriers in a metallic solid?',
    options: ['Delocalised electrons', 'Metal ions', 'Protons', 'Both ions and electrons equally'],
    a: 0
  },
  {
    type: 'tf',
    q: 'Solid copper can conduct electricity.',
    a: true
  },
  {
    type: 'mc',
    q: 'Why can solid metals conduct electricity but solid ionic compounds cannot?',
    options: [
      'Metals have delocalised electrons already free to move; ionic solids have ions fixed in the lattice',
      'Metals have no charged particles; ionic solids do',
      'Metals have ions that can move freely; ionic solids have fixed electrons',
      'Both can conduct — just at different temperatures'
    ],
    a: 0
  },
  {
    type: 'mc',
    q: 'What makes metals malleable?',
    options: [
      'Delocalised electrons shift with displaced cations, maintaining the metallic bond',
      'Strong ionic bonds allow bending without breaking',
      'The lattice has no fixed positions so it can flex',
      'Covalent bonds can stretch and reform'
    ],
    a: 0
  },
  {
    type: 'mc',
    q: 'Which of these conducts electricity in the solid state?',
    options: ['Copper (Cu)', 'Sodium chloride (NaCl)', 'Magnesium oxide (MgO)', 'Potassium iodide (KI)'],
    a: 0
  },
  {
    type: 'mc',
    q: 'What happens to the ionic lattice when MgO is dissolved in water?',
    options: [
      'Water molecules surround and separate the ions (dissociation), disrupting the lattice',
      'The lattice gets stronger as water bonds to it',
      'Electrons are released from the lattice into solution',
      'Nothing — MgO lattice is too strong to dissolve'
    ],
    a: 0
  }
];

// Shuffle and pick n questions
function getQuestions(n = 15) {
  const shuffled = [...QUESTION_BANK].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

if (typeof module !== 'undefined') module.exports = { QUESTION_BANK, getQuestions };
