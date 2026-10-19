const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.style.background = "rgba(0,0,0,0.7)";
    nav.style.backdropFilter = "blur(15px)";
  } else {
    nav.style.background = "rgba(0,0,0,0.15)";
  }
});
