const bords = [
  {
    image: "./borden/1.jpg",
    betekenis: "Lorem Lorem 1",
    questions: [
      {
        question: "Wie heeft het bord gemaakt?",
        answer: "Test",
      },
      {
        question: "Hoe oud is dit?",
        answer: "Test",
      },
      {
        question: "Klopt het dat dit en dat?",
        answer: "Test",
      },
    ],
  },
  {
    image: "./borden/2.jpeg",
    betekenis: "Lorem Lorem 2",
    questions: [
      {
        question: "Wie heeft het bord gemaakt?",
        answer: "Test",
      },
    ],
  },
  {
    image: "./borden/3.jpg",
    betekenis: "Lorem Lorem 3",
    questions: [
      {
        question: "Wie heeft het bord gemaakt?",
        answer: "Test",
      },
      {
        question: "Hoe oud is dit?",
        answer: "Test",
      },
    ],
  },
];

const imageElement = document.getElementById("bord-image");
const betekenisElement = document.getElementById("betekenis");
const questionsListElement = document.getElementById("questions-list");
const nextBtn = document.getElementById("next");

function InitBord() {
  const bord = getRandomBord();
  imageElement.src = bord.image;
  betekenisElement.innerHTML = `<p class="blur" onclick="revealAnswer(this, '${bord.betekenis}')">#### ### #### ###</p>`;
  questionsListElement.innerHTML = ``;
  bord.questions.forEach((q) => {
    questionsListElement.innerHTML += `
      <ul class="question-item">
        <li class="question">${q.question}</li>
        <li class="answer blur" onclick="revealAnswer(this, '${q.answer}')">#####</li>
      </ul>`;
  });
}

function getRandomBord() {
  const randomIndex = Math.floor(Math.random() * bords.length);
  const randomBord = bords[randomIndex];
  bords.splice(randomIndex, 1);
  return randomBord;
}

function revealAnswer(answerEl, answer) {
  answerEl.innerHTML = answer;
  answerEl.classList.remove("blur");
}

nextBtn.addEventListener("click", () => {
  if (bords.length > 0) {
    InitBord();
  } else {
    document.body.innerHTML = `<div class="finish"><h1>Alle Borden zijn bekeken!</h1></div>`;
  }
});

InitBord();
