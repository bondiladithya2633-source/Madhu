const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const container = document.querySelector(".buttons");

// YES → redirect
yesBtn.addEventListener("click", () => {
  window.location.href = "love.html";
});

// NO BUTTON DODGE (TRANSFORM ONLY)
let offsetX = 0;
let offsetY = 0;

container.addEventListener("mousemove", (e) => {
  const rect = noBtn.getBoundingClientRect();

  const dx = rect.left + rect.width / 2 - e.clientX;
  const dy = rect.top + rect.height / 2 - e.clientY;
  const distance = Math.sqrt(dx * dx + dy * dy);

  const dangerZone = 120;

  if (distance < dangerZone) {
    const angle = Math.atan2(dy, dx);
    const force = (dangerZone - distance) * 0.6;

    offsetX = Math.cos(angle) * force;
    offsetY = Math.sin(angle) * force;
  } else {
    offsetX *= 0.9;
    offsetY *= 0.9;
  }

  noBtn.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
});

// MUSIC TOGGLE
function toggleMusic() {
  const music = document.getElementById("bgMusic");
  const icon = document.querySelector(".mute");

  if (music.paused) {
    music.play();
    icon.textContent = "🔊";
  } else {
    music.pause();
    icon.textContent = "🔇";
  }
}
