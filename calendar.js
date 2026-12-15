const calendar = document.querySelector("[data-calendar]");
const tabs = Array.from(calendar.querySelectorAll("[role='tab']"));
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

function selectTab(activeIndex) {
  tabs.forEach((tab, index) => {
    const isActive = index === activeIndex;
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
    panels[index].hidden = !isActive;
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(index));
  tab.addEventListener("keydown", (event) => {
    const nextIndex = {
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];

    if (nextIndex === undefined) return;

    event.preventDefault();
    selectTab(nextIndex);
    tabs[nextIndex].focus();
  });
});
