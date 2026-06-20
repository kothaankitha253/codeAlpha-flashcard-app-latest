let flashcards = [
  {
    question: "What is HTML?",
    answer: "HTML stands for HyperText Markup Language."
  },
  {
    question: "What is CSS?",
    answer: "CSS is used to style web pages."
  },
  {
    question: "What is JavaScript?",
    answer: "JavaScript adds interactivity to websites."
  }
];

let currentCard = 0;

function displayCard() {
  document.getElementById("question").innerText =
    flashcards[currentCard].question;

  document.getElementById("answer").innerText =
    flashcards[currentCard].answer;

  document.getElementById("answer").style.display = "none";
}

function showAnswer() {
  document.getElementById("answer").style.display = "block";
}

function nextCard() {
  if (flashcards.length === 0) return;
  currentCard = (currentCard + 1) % flashcards.length;
  displayCard();
}

function prevCard() {
  if (flashcards.length === 0) return;
  currentCard = (currentCard - 1 + flashcards.length) % flashcards.length;
  displayCard();
}

function addCard() {
  const questionInput = document.getElementById("newQuestion");
  const answerInput = document.getElementById("newAnswer");
  const question = questionInput.value.trim();
  const answer = answerInput.value.trim();

  if (!question || !answer) {
    alert("Please enter both a question and an answer.");
    return;
  }

  flashcards.push({ question, answer });
  currentCard = flashcards.length - 1;
  displayCard();
  questionInput.value = "";
  answerInput.value = "";
}

function editCard() {
  if (flashcards.length === 0) {
    alert("No flashcards to edit.");
    return;
  }

  const questionInput = document.getElementById("newQuestion");
  const answerInput = document.getElementById("newAnswer");
  const question = questionInput.value.trim();
  const answer = answerInput.value.trim();

  if (!question || !answer) {
    alert("Please enter both a question and an answer to edit the current card.");
    return;
  }

  flashcards[currentCard] = { question, answer };
  displayCard();
  questionInput.value = "";
  answerInput.value = "";
}

function deleteCard() {
  if (flashcards.length === 0) {
    alert("No flashcards to delete.");
    return;
  }

  flashcards.splice(currentCard, 1);

  if (flashcards.length === 0) {
    document.getElementById("question").innerText = "No flashcards available.";
    document.getElementById("answer").innerText = "";
    document.getElementById("answer").style.display = "none";
    currentCard = 0;
    return;
  }

  currentCard = currentCard % flashcards.length;
  displayCard();
}

displayCard();