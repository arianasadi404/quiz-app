export function initHeader() {
  // Select DOM elements
  const menu = document.getElementById("mainMenu");
  const menuBtn = document.getElementById("menuBtn");

  // Toggle mobile menu
  menuBtn.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("show");

    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu with Escape key
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && menu.classList.contains("show")) {
      menu.classList.remove("show");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.focus();
    }
  });
}
