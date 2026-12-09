const buttons = document.querySelectorAll("[data-view]");
const panels = document.querySelectorAll("[data-panel]");

for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const tab of buttons) {
      tab.setAttribute("aria-pressed", String(tab === button));
    }
    for (const panel of panels) {
      panel.hidden = panel.dataset.panel !== button.dataset.view;
    }
  });
}
