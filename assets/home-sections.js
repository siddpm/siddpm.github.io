const switcher = document.querySelector(".home-switcher");
const sections = Array.from(switcher.querySelectorAll("button"), button => ({
  button,
  panel: document.getElementById(button.getAttribute("aria-controls")),
}));

for (const { button, panel } of sections) {
  panel.hidden = button.getAttribute("aria-expanded") !== "true";
  button.addEventListener("click", () => {
    for (const section of sections) {
      const isOpen = section.button === button;
      section.panel.hidden = !isOpen;
      section.button.setAttribute("aria-expanded", String(isOpen));
    }
  });
}

switcher.hidden = false;
