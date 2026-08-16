const header = document.getElementById("header");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 20));

const savedTheme = localStorage.getItem("lash-theme");
if (savedTheme === "dark") document.body.classList.add("dark");
const updateThemeIcon = () => {
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", document.body.classList.contains("dark") ? "Ativar tema claro" : "Ativar tema escuro");
};
updateThemeIcon();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("lash-theme", document.body.classList.contains("dark") ? "dark" : "light");
  updateThemeIcon();
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add("visible"); });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

/* Galeria antes & depois: autoplay horizontal, dots, setas e pausa no hover/touch */
const carousel = document.getElementById("baCarousel");
const track = document.getElementById("baTrack");
const slides = [...document.querySelectorAll(".ba-slide")];
const dots = document.getElementById("carouselDots");
let current = 0;
let timer;

slides.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", `Ir para o resultado ${index + 1}`);
  dot.addEventListener("click", () => goTo(index));
  dots.appendChild(dot);
});

function goTo(index) {
  current = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  document.querySelectorAll(".dot").forEach((dot, i) => dot.classList.toggle("active", i === current));
}
function startAuto() {
  clearInterval(timer);
  timer = setInterval(() => goTo(current + 1), 4200);
}
function pauseAuto() { clearInterval(timer); }

document.getElementById("nextSlide").addEventListener("click", () => { goTo(current + 1); startAuto(); });
document.getElementById("prevSlide").addEventListener("click", () => { goTo(current - 1); startAuto(); });
carousel.addEventListener("mouseenter", pauseAuto);
carousel.addEventListener("mouseleave", startAuto);
carousel.addEventListener("focusin", pauseAuto);
carousel.addEventListener("focusout", startAuto);
carousel.addEventListener("touchstart", pauseAuto, { passive: true });
carousel.addEventListener("touchend", startAuto, { passive: true });

goTo(0);
startAuto();