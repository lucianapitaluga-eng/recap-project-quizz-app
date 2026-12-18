const saveButton = document.querySelector('[data-js="save-button"]');
const save = saveButton.querySelector("img");
const answerButton = document.querySelector('[data-js="answer-button"]');
const answerBox = document.querySelector('[data-js="answer-box"]');

let isSaved = false;

saveButton.addEventListener("click", () => {
  isSaved = !isSaved;

  save.src = isSaved
    ? "./assets/Bookmark-Fill.svg"
    : "./assets/Bookmark-Line.svg";
});

let isAnswerVisible = false;

answerButton.addEventListener("click", () => {
  isAnswerVisible = !isAnswerVisible;

  answerBox.hidden = !isAnswerVisible ? "" : "id=answer-box";

  answerButton.textContent = isAnswerVisible ? "see answer" : "hide answer";
});

const yourQuestion = document.querySelector('[data-js="your-question"]');
const yourAnswer = document.querySelector('[data-js="your-answer"]');
const addTags = document.querySelector('[data-js="add-tags"]');
