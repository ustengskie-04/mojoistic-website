const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}
document.querySelectorAll(".recipe-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const details = button.nextElementSibling;
    const opening = details.hidden;
    details.hidden = !opening;
    button.setAttribute("aria-expanded", String(opening));
    button.querySelector("span").textContent = opening ? "－" : "＋";
    button.firstChild.textContent = opening ? "Hide recipe " : "View recipe ";
  });
});
