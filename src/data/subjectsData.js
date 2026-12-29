export const subjectsData = [
  {
    id: "english",
    name: "English",
    icon: "📚",
    color: "#4F46E5",
    lessons: [
      {
        title: "Parts of Speech",
        flowchart: ["Words", "Noun / Pronoun", "Verb / Adverb", "Adjective / Conjunction"],
        notes: "Parts of speech explain how a word is used in a sentence. There are 8 main parts of speech in English grammar.",
        examples: [
          "Noun: Chennai is a big city.",
          "Verb: She runs every morning.",
          "Adjective: The blue sky looks calm."
        ],
        mcqs: [
          {
            question: "Which word is a Verb in: 'The dog barked loudly'?",
            options: ["dog", "barked", "loudly", "The"],
            answer: "barked",
            explanation: "'Barked' shows an action, so it is a verb."
          },
          {
            question: "Which word is an Adjective in: 'The blue sky looks calm'?",
            options: ["sky", "blue", "looks", "calm"],
            answer: "blue",
            explanation: "'Blue' describes the noun 'sky'."
          },
          {
            question: "Which word is an Adverb in: 'The dog barked loudly'?",
            options: ["dog", "barked", "loudly", "The"],
            answer: "loudly",
            explanation: "'Loudly' modifies how the verb 'barked' happened."
          }
        ]
      },
      {
        title: "Tenses Basics",
        flowchart: ["Past (Completed)", "Present (Now / Habit)", "Future (Will happen)"],
        notes: "Tenses show when an action happens: Past, Present, or Future.",
        examples: [
          "Present Simple: I read daily.",
          "Past Simple: I wrote the exam yesterday.",
          "Future Simple: I will score well."
        ],
        mcqs: [
          {
            question: "Choose the correct past tense of 'go':",
            options: ["goed", "went", "gone", "going"],
            answer: "went",
            explanation: "'Go' is an irregular verb; its simple past form is 'went'."
          }
        ]
      }
    ]
  },
  {
    id: "tamil",
    name: "Tamil (தமிழ்)",
    icon: "📖",
    color: "#D97706",
    lessons: [
      {
        title: "திருக்குறள் (Thirukkural)",
        flowchart: ["அறத்துப்பால்", "பொருட்பால்", "காமத்துப்பால்"],
        notes: "திருவள்ளுவரால் இயற்றப்பட்ட திருக்குறள் 133 அதிகாரங்களும் 1330 குறள்களும் கொண்ட உலகப் பொதுமறையாகும்.",
        examples: [
          "அகர முதல எழுத்தெல்லாம் ஆதி பகவன் முதற்றே உலகு.",
          "கற்க கசடறக் கற்பவை கற்றபின் நிற்க அதற்குத் தக."
        ],
        mcqs: [
          {
            question: "திருக்குறளில் உள்ள மொத்த அதிகாரங்கள் எத்தனை?",
            options: ["120", "133", "130", "100"],
            answer: "133",
            explanation: "திருக்குறளில் 133 அதிகாரங்கள், ஒவ்வொன்றிலும் 10 குறள்கள் வீதம் மொத்தம் 1330 குறள்கள் உள்ளன."
          },
          {
            question: "திருக்குறளின் மொத்த குறள்கள் எத்தனை?",
            options: ["1000", "1250", "1330", "1500"],
            answer: "1330",
            explanation: "133 அதிகாரம் × 10 குறள் = 1330 குறள்கள்."
          },
          {
            question: "திருக்குறளை இயற்றியவர் யார்?",
            options: ["கம்பர்", "திருவள்ளுவர்", "இளங்கோவடிகள்", "ஔவையார்"],
            answer: "திருவள்ளுவர்",
            explanation: "திருக்குறளை இயற்றியவர் திருவள்ளுவர்."
          }
        ]
      }
    ]
  },
  {
    id: "maths",
    name: "Maths",
    icon: "➗",
    color: "#059669",
    lessons: [
      {
        title: "Linear Equations",
        flowchart: ["Identify Variable (x)", "Move Constants", "Divide/Multiply", "Verify Answer"],
        notes: "A linear equation is an equation of degree 1. Standard form: ax + b = c.",
        examples: [
          "Solve: 2x + 4 = 10 → 2x = 6 → x = 3",
          "Solve: x + 5 = 12 → x = 7"
        ],
        mcqs: [
          {
            question: "If x + 5 = 12, what is x?",
            options: ["5", "6", "7", "8"],
            answer: "7",
            explanation: "Subtract 5 from both sides: x = 12 - 5 = 7."
          },
          {
            question: "Solve for x: 2x = 10",
            options: ["2", "5", "8", "20"],
            answer: "5",
            explanation: "Divide both sides by 2: x = 10 / 2 = 5."
          },
          {
            question: "What is the standard form of a linear equation in one variable?",
            options: ["ax² + bx + c = 0", "ax + b = c", "a/x = b", "x³ = 1"],
            answer: "ax + b = c",
            explanation: "Linear equations have highest power (degree) 1."
          }
        ]
      }
    ]
  },
  {
    id: "science",
    name: "Science",
    icon: "🔬",
    color: "#2563EB",
    lessons: [
      {
        title: "Photosynthesis",
        flowchart: ["Sunlight + CO₂ + Water", "Chlorophyll in Leaves", "Glucose (Food)", "Oxygen Released"],
        notes: "Photosynthesis is the process by which green plants make their own food using sunlight, water, and carbon dioxide.",
        examples: [
          "6CO₂ + 6H₂O + Light → C₆H₁₂O₆ + 6O₂",
          "Green leaves trap sunlight using chlorophyll."
        ],
        mcqs: [
          {
            question: "Which gas do plants release during photosynthesis?",
            options: ["Carbon Dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
            answer: "Oxygen",
            explanation: "Plants take in CO₂ and release Oxygen as a byproduct."
          },
          {
            question: "Which pigment helps leaves absorb sunlight?",
            options: ["Hemoglobin", "Chlorophyll", "Melanin", "Keratin"],
            answer: "Chlorophyll",
            explanation: "Chlorophyll gives leaves their green color and captures light energy."
          },
          {
            question: "What form of food is produced during photosynthesis?",
            options: ["Glucose", "Protein", "Starch oil", "Salt"],
            answer: "Glucose",
            explanation: "Plants synthesize glucose (sugar) for energy."
          }
        ]
      }
    ]
  },
  {
    id: "social",
    name: "Social Science",
    icon: "🌍",
    color: "#DC2626",
    lessons: [
      {
        title: "Indian Freedom Movement",
        flowchart: ["1857 Revolt", "Formation of INC (1885)", "Non-Cooperation (1920)", "Independence (1947)"],
        notes: "India gained independence on August 15, 1947, through the collective efforts of freedom fighters using both non-violent and revolutionary methods.",
        examples: [
          "Quit India Movement (1942) led by Mahatma Gandhi.",
          "Indian National Congress was founded in 1885."
        ],
        mcqs: [
          {
            question: "In which year did India get Independence?",
            options: ["1945", "1946", "1947", "1950"],
            answer: "1947",
            explanation: "India became independent on August 15, 1947."
          },
          {
            question: "In which year was the Indian National Congress (INC) formed?",
            options: ["1857", "1885", "1920", "1942"],
            answer: "1885",
            explanation: "INC was formed in 1885."
          },
          {
            question: "When did the Quit India Movement take place?",
            options: ["1920", "1930", "1942", "1947"],
            answer: "1942",
            explanation: "Mahatma Gandhi launched the Quit India Movement in 1942."
          }
        ]
      }
    ]
  }
];