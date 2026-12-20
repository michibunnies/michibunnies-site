// The list of quizzes shown on the Quizzes page (and under every quiz result).
// To add a new quiz: copy one of the quiz-*.html pages, change its questions/results,
// then add one entry here. "cover" is the painting id from js/art.js used as the card image (or use "img" for any image path).
window.QUIZZES = [
  { url: "reading-tarot.html", tag: "Tarot reading", title: "Your past, present & future, in paint",
    blurb: "Shuffle the deck and draw three painting cards in a tarot-style spread.", img: "images/cover-tarot.jpg" },
  { url: "quiz.html", tag: "Mood", title: "Which painting is on your wavelength?",
    blurb: "Tell us where you're at emotionally and what chapter you're in.", cover: "into-the-unknown" },
  { url: "reading-oracle.html", tag: "Oracle card", title: "Pull an oracle card",
    blurb: "Shuffle, choose one card, and receive the message meant for you today.", img: "images/cover-oracle.jpg" },
  { url: "quiz-aura.html", tag: "Energy", title: "Which painting captures your aura?",
    blurb: "Colors, vibes, the energy you walk into a room with.", cover: "rosie-and-blue" },
  { url: "quiz-personality.html", tag: "Personality", title: "Which painting matches your personality?",
    blurb: "How you think, love, and move through the world.", cover: "woman-with-red-cup" },
  { url: "quiz-essence.html", tag: "Favorite things", title: "Which piece speaks to your essence?",
    blurb: "Your favorite moments, feelings, and little things.", cover: "getting-cozy-with-claude" },
  { url: "quiz-style.html", tag: "Your style", title: "Pick the painting you love most",
    blurb: "Your favorite painting says a lot about you. Find out what it says about your style.", cover: "is-it-fiction" },
  { url: "quiz-quote.html", tag: "A message for you", title: "Which painting is calling to you?",
    blurb: "Choose the one that speaks to you and receive a quote meant for this moment.", cover: "somethings-coming" }
];
