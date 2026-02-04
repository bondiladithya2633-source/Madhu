let currentAudio = null;
let currentButton = null;

document.querySelectorAll(".track").forEach(track => {
  const button = track.querySelector(".play-btn");
  const audioSrc = track.getAttribute("data-audio");

  const audio = new Audio(audioSrc);

  button.addEventListener("click", () => {
    // If another song is playing → stop it
    if (currentAudio && currentAudio !== audio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentButton.textContent = "▶️";
      currentButton.closest(".track").classList.remove("playing");
       stopMemories();
  stopHearts();
    }

    // Toggle play / pause
    if (audio.paused) {
  audio.play();
  startMemories(); // 👈 START POLAROIDS
  button.textContent = "⏸️";
  track.classList.add("playing");
  startMemories();   // ✅ ADD
  startHearts(); 

  currentAudio = audio;
  currentButton = button;
}
   else {
  audio.pause();
  stopMemories(); // 👈 STOP POLAROIDS
  button.textContent = "▶️";
  track.classList.remove("playing");
  stopMemories();    // ✅ ADD
  stopHearts();   
}


  });

  // Reset when song ends
  audio.addEventListener("ended", () => {
    button.textContent = "▶️";
    track.classList.remove("playing");
  });
});
const photos = [
  { src: "Photos/2.jpeg", caption: "Us 💕" },
  { src: "Photos/3.jpeg", caption: "My favorite memory" },
  { src: "Photos/4.jpeg", caption: "Us 💕" },
  { src: "Photos/5.jpeg", caption: "My favorite memory" },
  { src: "Photos/6.jpeg", caption: "Always you" },
  { src: "Photos/7.jpeg", caption: "My favorite memory" },
  { src: "Photos/8.jpeg", caption: "Always you" },
  { src: "Photos/9.jpeg", caption: "My favorite memory" },
  { src: "Photos/10.jpeg", caption: "Always you" },
  { src: "Photos/11.jpeg", caption: "My favorite memory" },
  
];

let photoInterval = null;
let photoIndex = 0;

function startMemories() {
  const layer = document.getElementById("memory-layer");

  photoInterval = setInterval(() => {
    if (photoIndex >= photos.length) photoIndex = 0;

    const polaroid = document.createElement("div");
    polaroid.className = "polaroid";
    polaroid.style.left = Math.random() * 70 + 10 + "%";
    polaroid.style.top = Math.random() * 50 + 15 + "%";
    polaroid.style.setProperty("--rot", `${Math.random()*10-5}deg`);

    polaroid.innerHTML = `
      <img src="${photos[photoIndex].src}">
      <span>${photos[photoIndex].caption}</span>
    `;

    layer.appendChild(polaroid);

    setTimeout(() => polaroid.remove(), 7000);
    photoIndex++;
  }, 3500);
}

function stopMemories() {
  clearInterval(photoInterval);
}
let heartInterval = null;

function startHearts() {
  heartInterval = setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = Math.random() > 0.5 ? "💗" : "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.setProperty("--x", `${Math.random()*40-20}px`);
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
  }, 700);
}

function stopHearts() {
  clearInterval(heartInterval);
}
document.body.classList.add("playing");   // when play
document.body.classList.remove("playing"); // when pause/end

