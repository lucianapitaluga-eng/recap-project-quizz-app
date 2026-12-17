const saveButton = document.querySelector('[data-js="save-button"]');
const save = saveButton.querySelector("img");

let isSaved = false;

saveButton.addEventListener("click", () => {
  isSaved = !isSaved;

  save.src = isSaved
    ? "./assets/Bookmark-Fill.svg"
    : "./assets/Bookmark-Line.svg";
});
