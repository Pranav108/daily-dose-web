const header = document.querySelector(".site-header");
const menu = header.querySelector(".menu-toggle");
menu.hidden = false;
menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
});
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) menu.setAttribute("aria-expanded", "false");
});
header.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    menu.setAttribute("aria-expanded", "false");
    menu.focus();
  }
});
header.addEventListener("focusout", event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) {
    menu.setAttribute("aria-expanded", "false");
  }
});

// One sample dose powers both the iPhone preview and the enlarged reminder.
const showcase = document.querySelector(".showcase");
const doseButton = showcase.querySelector("[data-dose-button]");
const reminder = document.querySelector("#reminder");
const start = document.querySelector("[data-start]");
const actions = reminder.querySelector(".demo-actions");
const reset = reminder.querySelector(".reset");
const title = reminder.querySelector("h2");
const message = reminder.querySelector("#demo-message");
const promptText = message.textContent;
const snooze = actions.querySelector('[data-action="snooze"]');
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateDose(result, time = "8:00 AM") {
  const taken = result === "taken";
  const status = taken ? "Taken" : result ? "Skipped" : "Due now";
  const count = taken ? "2/3" : "1/3";
  const remaining = result ? "1 remaining" : "2 remaining";

  if (result) showcase.dataset.logged = result;
  else delete showcase.dataset.logged;
  showcase.querySelector("[data-count]").textContent = count;
  showcase.querySelector("[data-remaining]").textContent = remaining;
  showcase.querySelector("[data-dose-state]").textContent = status;
  showcase.querySelector(".due-time time").textContent = time;
  showcase.querySelector(".mum-note small").textContent = result ? `${status} at ${time}` : "Taken at 7:00 AM";
  showcase.querySelector(".mum-note use").setAttribute("href", result === "skipped" ? "#arrow" : "#check");
  showcase.querySelector(".status-bar b").textContent = result ? time.split(" ")[0] : "8:00";
  doseButton.querySelector("span").textContent = result ? "Undo" : "Take";
  doseButton.querySelector("svg").toggleAttribute("hidden", Boolean(result));
  doseButton.setAttribute("aria-label", result ? "Undo example dose" : "Take example dose of Vitamin D3");
  showcase.querySelector("[data-announcement]").textContent =
    `Example Vitamin D3 dose. ${status}. ${count} taken, ${remaining}.`;
}

doseButton.hidden = false;
doseButton.addEventListener("click", () => {
  updateDose(showcase.dataset.logged ? "" : "taken");
});

function resetDemo() {
  delete reminder.dataset.result;
  title.textContent = "Vitamin D3";
  message.textContent = promptText;
  actions.hidden = false;
  reset.hidden = true;
  snooze.hidden = false;
  if (showcase.dataset.logged) updateDose("");
}

if (reminder.showModal) {
  start.hidden = false;
  start.addEventListener("click", () => {
    resetDemo();
    reminder.showModal();
  });
}

actions.addEventListener("click", event => {
  const action = event.target.dataset.action;
  if (!action) return;
  if (action === "snooze") {
    message.textContent = "Ten minutes later, it’s 8:10 AM. Here’s your reminder again.";
    event.target.hidden = true;
    actions.querySelector("button").focus();
    return;
  }

  const time = snooze.hidden ? "8:10 AM" : "8:00 AM";
  updateDose(action, time);
  const taken = action === "taken";
  reminder.dataset.result = action;
  reminder.querySelector(".demo-art use").setAttribute("href", taken ? "#check" : "#arrow");
  title.textContent = taken ? "Dose logged" : "Dose skipped";
  message.textContent = "Mum shared her routine with you, so you can see the entry in her dose history.";
  reminder.querySelector("[data-update]").textContent = taken
    ? `Mum logged Vitamin D3 at ${time}. That’s 2 of 3 doses taken today.`
    : `Mum marked Vitamin D3 as skipped at ${time}. One dose is left today.`;
  actions.hidden = true;
  reset.hidden = false;
  reset.focus();
});
reset.addEventListener("click", () => {
  resetDemo();
  actions.querySelector("button").focus();
});

const scenes = document.querySelectorAll(".scene");
const features = [...document.querySelectorAll(".feature-list details")];
features.forEach((feature, index) => {
  feature.addEventListener("toggle", () => {
    const active = feature.open ? index : Math.max(0, features.findIndex(item => item.open));
    scenes.forEach((scene, i) => { scene.hidden = active !== i; });
  });
});

const callPreview = document.querySelector("#call-preview");
const callButton = document.querySelector("[data-call]");
if (callPreview.showModal) {
  callButton.hidden = false;
  callButton.addEventListener("click", () => callPreview.showModal());
}

// The personal widget is a separate sample from Mum’s Today screen.
const widget = document.querySelector(".dose-widget");
const widgetActions = widget.querySelector(".widget-actions");
const widgetResult = widget.querySelector(".widget-result");
const widgetUndo = widgetResult.querySelector("button");
const widgetTitle = widget.querySelector(".widget-heading span");
const widgetIcon = widget.querySelector(".widget-heading use");
const widgetTime = widget.querySelector("time");
const dueTime = widgetTime.textContent;
let lastWidgetAction;

widgetActions.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    lastWidgetAction = button;
    const snoozed = button.value === "Snoozed";
    widgetTitle.textContent = snoozed ? "Up next" : "Logged";
    widgetIcon.setAttribute("href", button.querySelector("use").getAttribute("href"));
    widgetTime.textContent = snoozed ? "8:10 PM" : dueTime;
    widgetResult.querySelector("output").textContent = snoozed ? "Snoozed for 10 minutes" : `${button.value} at ${dueTime}`;
    widgetActions.hidden = true;
    widgetResult.hidden = false;
    widgetUndo.focus({ preventScroll: true });
  });
});
widgetUndo.addEventListener("click", () => {
  widgetTitle.textContent = "Due now";
  widgetIcon.setAttribute("href", "#sun");
  widgetTime.textContent = dueTime;
  widgetResult.hidden = true;
  widgetActions.hidden = false;
  lastWidgetAction.focus({ preventScroll: true });
});

function setupSwitch(group, onChange) {
  const choices = group.querySelectorAll("button");
  choices.forEach((button, index) => {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-pressed") === "true") return;
      choices.forEach(choice => choice.setAttribute("aria-pressed", choice === button));
      onChange(index);
    });
  });
}

const familySwitch = document.querySelector(".family .switch");
const portraits = document.querySelector(".connection");
function showCareExample(index) {
  document.querySelectorAll(".care-copy p").forEach((item, i) => { item.hidden = index !== i; });
  document.querySelectorAll(".care-art .sample").forEach((item, i) => { item.hidden = index !== i; });
}
familySwitch.hidden = false;
showCareExample(0);
setupSwitch(familySwitch, index => {
  showCareExample(index);
  if (!reducedMotion.matches) {
    portraits.querySelector("svg").animate({ scale: [1, 1.22, 1] }, { duration: 420 });
  }
});

const region = document.querySelector("#region");
const planOptions = document.querySelector(".plan-options");
function showPrices() {
  const period = planOptions.querySelector('[aria-pressed="true"]').dataset.period;
  const yearly = period === "year";
  document.querySelector("[data-free]").textContent = region.value === "IN" ? "₹0" : "$0";
  document.querySelectorAll("[data-region]").forEach(price => {
    price.hidden = price.dataset.region !== region.value || price.dataset.billing !== period;
  });
  document.querySelector("[data-trial]").hidden = !yearly;
  document.querySelector("[data-monthly]").hidden = yearly;
}

if (navigator.language.endsWith("-IN")) region.value = "IN";
showPrices();
setupSwitch(planOptions, showPrices);
region.addEventListener("change", showPrices);
planOptions.hidden = false;
