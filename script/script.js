// mobile menu
const burger = document.getElementById("hamburger");
const nav = document.getElementById("nav");
if (burger && nav) {
 burger.addEventListener("click", () => {
   burger.classList.toggle("active");
   nav.classList.toggle("active");
   burger.setAttribute("aria-expanded", nav.classList.contains("active") ? "true" : "false");
 });
}
// year
const y = document.getElementById("footerYear");
if (y) y.textContent = "© " + new Date().getFullYear() + " Večerka Střední škola";