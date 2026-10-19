const button = document.querySelector(".hero-btn");

const sound = document.querySelector("#hover-sound");

sound.volume = 1.0;

button.addEventListener("mouseenter", () => {
  sound.currentTime = 0;

  sound.play();
});

button.addEventListener("mouseleave", () => {
  sound.pause();

  sound.currentTime = 0;
});
