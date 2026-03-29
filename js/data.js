// data.js

const quizData = Object.freeze({

  math: [
    { question: "5 + 3 = ?", options: ["6","7","8","9"], answer: "8" },
    { question: "12 × 4 = ?", options: ["48","44","52","40"], answer: "48" },
    { question: "144 ÷ 12 = ?", options: ["10","11","12","13"], answer: "12" },
    { question: "√81 = ?", options: ["7","8","9","6"], answer: "9" },
    { question: "25% of 200?", options: ["25","50","75","100"], answer: "50" },
    { question: "15² = ?", options: ["200","225","250","275"], answer: "225" },
    { question: "7³ = ?", options: ["343","243","144","441"], answer: "343" },
    { question: "LCM of 6 & 8?", options: ["12","24","18","16"], answer: "24" },
    { question: "HCF of 12 & 18?", options: ["6","12","3","9"], answer: "6" },
    { question: "3/4 + 1/2 = ?", options: ["5/4","3/2","1/4","1"], answer: "5/4" },

    { question: "8 × 7 = ?", options: ["54","56","48","64"], answer: "56" },
    { question: "100 ÷ 4 = ?", options: ["20","25","30","40"], answer: "25" },
    { question: "Square of 9?", options: ["81","72","91","99"], answer: "81" },
    { question: "Cube of 4?", options: ["16","64","32","48"], answer: "64" },
    { question: "20% of 150?", options: ["20","25","30","35"], answer: "30" },
    { question: "45 × 2 = ?", options: ["80","90","100","85"], answer: "90" },
    { question: "90 ÷ 3 = ?", options: ["20","25","30","35"], answer: "30" },
    { question: "Area of rectangle (5×4)?", options: ["20","25","15","10"], answer: "20" }
  ],

  science: [
    { question: "Gas we breathe?", options: ["Oxygen","CO2","Nitrogen","Hydrogen"], answer: "Oxygen" },
    { question: "Sun rises in?", options: ["East","West","North","South"], answer: "East" },
    { question: "H2SO4 is?", options: ["Acid","Base","Salt","Gas"], answer: "Acid" },
    { question: "Smallest unit of life?", options: ["Cell","Atom","Molecule","Tissue"], answer: "Cell" },
    { question: "Planet closest to sun?", options: ["Mercury","Earth","Mars","Venus"], answer: "Mercury" },

    { question: "Chemical symbol of Gold?", options: ["Au","Ag","Fe","Go"], answer: "Au" },
    { question: "pH of water?", options: ["6","7","8","5"], answer: "7" },
    { question: "Speed of light?", options: ["3x10^8","5x10^8","2x10^8","1x10^8"], answer: "3x10^8" }
  ],

  gk: [
    { question: "Capital of India?", options: ["Mumbai","Delhi","Pune","Chennai"], answer: "Delhi" },
    { question: "National animal of India?", options: ["Lion","Tiger","Elephant","Dog"], answer: "Tiger" },
    { question: "Which is largest state?", options: ["Maharashtra","UP","Rajasthan","MP"], answer: "Rajasthan" },
    { question: "Currency of India?", options: ["Dollar","Euro","Rupee","Yen"], answer: "Rupee" },
    { question: "Independence Day?", options: ["15 Aug","26 Jan","2 Oct","1 May"], answer: "15 Aug" },

    { question: "Capital of Australia?", options: ["Sydney","Canberra","Melbourne","Perth"], answer: "Canberra" },
    { question: "UN HQ?", options: ["London","New York","Paris","Delhi"], answer: "New York" }
  ],

  history: [
  { question: "Battle of Panipat?", options: ["1526","1600","1700","1800"], answer: "1526" },
  { question: "First PM India?", options: ["Nehru","Gandhi","Patel","Modi"], answer: "Nehru" },

  { question: "Who built Taj Mahal?", options: ["Akbar","Shah Jahan","Babur","Aurangzeb"], answer: "Shah Jahan" },
  { question: "Who was Gandhi?", options: ["Leader","Scientist","Actor","King"], answer: "Leader" },
  { question: "First war of India?", options: ["1857","1900","1800","1757"], answer: "1857" },
  { question: "Who was Subhash Chandra Bose?", options: ["Freedom fighter","Doctor","Teacher","King"], answer: "Freedom fighter" },
  { question: "British ruled India for?", options: ["100 yrs","200 yrs","300 yrs","50 yrs"], answer: "200 yrs" }
]

});

window.quizData = quizData;