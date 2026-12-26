const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");
function toggle(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
document.addEventListener("click", (event) => {
  toggle(menu.contains(event.target) && !nav.classList.contains("open"));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
document.addEventListener("focusin", (event) => {
  if (!event.target.closest("header")) toggle(false);
});
const links = Array.from(nav.querySelectorAll("a"));
const sections = [...document.querySelectorAll("main > section")];
function highlight() {
  const active = sections.filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.32).pop();
  for (const link of links) {
    if (active && link.hash === "#" + active.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", highlight, { passive: true });
window.addEventListener("resize", highlight);
highlight();

const copyButton = document.querySelector(".email button");
const message = document.querySelector(".email small");
if (navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    const address = document.querySelector(".email a");
    try {
      await navigator.clipboard.writeText(address.textContent);
      message.textContent = "Email copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      message.textContent = "Email selected. Copy it manually.";
    }
  });
}
