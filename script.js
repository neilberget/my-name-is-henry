const yesButton = document.querySelector("#yesButton");
const noButton = document.querySelector("#noButton");
const questionView = document.querySelector("#questionView");
const greetingView = document.querySelector("#greetingView");

yesButton.addEventListener("click", () => {
  questionView.classList.add("hidden");
  greetingView.classList.remove("hidden");
});

noButton.addEventListener("click", () => {
  document.body.classList.add("blackout");
});
