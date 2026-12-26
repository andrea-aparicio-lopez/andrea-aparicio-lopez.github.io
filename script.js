const root = document.documentElement;

document.querySelector(".theme-button").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  localStorage.setItem("theme", root.dataset.theme);
});

// Expand/contract settings and hamburguer buttons
document.querySelectorAll("[aria-expanded]").forEach(button => {
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", !open);
  });
});

// Close mobile nav menu after choosing a link
document.querySelector("#nav").addEventListener("click", event => {
  if (event.target.closest("a")) {
    document.querySelector(".menu-button").setAttribute("aria-expanded", "false");
  }
});