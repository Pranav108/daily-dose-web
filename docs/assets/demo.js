const demo = document.querySelector("#dose-demo");
const action = demo.querySelector("[data-demo-action]");
const button = demo.querySelector("[data-dose-button]");
const progress = demo.querySelector("[data-progress]");
const doseState = demo.querySelector("[data-dose-state]");
const announcement = demo.querySelector("[data-announcement]");

let eveningTaken = false;

button.addEventListener("click", () => {
  eveningTaken = !eveningTaken;
  progress.textContent = eveningTaken ? "2 of 2" : "1 of 2";
  doseState.textContent = eveningTaken ? "Taken" : "Due now";
  doseState.classList.toggle("taken", eveningTaken);
  doseState.classList.toggle("due", !eveningTaken);
  button.textContent = eveningTaken ? "Undo evening dose" : "Mark evening dose as taken";
  announcement.textContent = eveningTaken
    ? "Evening dose marked taken. 2 of 2 doses taken."
    : "Evening dose is due again. 1 of 2 doses taken.";
});

action.hidden = false;
document.querySelector("[data-demo-link]").textContent = "Try a dose reminder";
