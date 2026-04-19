const listQuestions = [
{
  "prompt": "Which of these is NOT a real dinosaur?",
  "type": "multiple-choice",
  "choices": [
    "Indominus", //CORRECT
    "Microraptor",
    "Doolysaurus",
    "Magnapaulia",
  ],
  "correct": 0
},
{
  "prompt": "Which two dinosaurs are carnivores?",
  "type": "multiple-answer",
  "choices": [
    "Iguanodon",
    "Spinosaurus", //CORRECT
    "Allosaurus", //CORRECT
    "Triceratops",
  ],
  "correct": [1,2]
},
  {
  "prompt": "True or false: The Mosasaurus is a dinosaur",
  "type": "true-false",
  "choices": [
    "True",
    "False", //CORRECT
  ],
  "correct": 1
},
{
  "prompt": "Which of these is a plant-eating dinosaur that also has its own emoji?",
  "type": "multiple-choice",
  "choices": [
    "Ankylosaurus",
    "Stegosaurus",
    "T. Rex",
    "Brachiosaurus", //CORRECT
  ],
  "correct": 3
},

{
  "prompt": "True or false: The pterodactyl is NOT a dinosaur",
  "type": "true-false",
  "choices": [
    "True", //CORRECT
    "False",
  ],
  "correct": 0
},

];

export default listQuestions;
