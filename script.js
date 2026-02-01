const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

/* YES / NO LOGIC */
let yesScale = 1;
let noScale = 1;
let noOpacity = 1;

noBtn.addEventListener("click", () => {
  // Yes grows slowly
  yesScale += 0.12;
  yesBtn.style.transform = `scale(${yesScale})`;

  // No shrinks & fades slowly
  noScale -= 0.12;
  noOpacity -= 0.18;

  noBtn.style.transform = `scale(${noScale})`;
  noBtn.style.opacity = noOpacity;

  if (noOpacity <= 0) {
    noBtn.style.display = "none";
  }
});

yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      flex-direction:column;
      justify-content:center;
      align-items:center;
      background:linear-gradient(135deg,#ff9a9e,#fad0c4);
      text-align:center;
      color:white;">
      <img src="teddy.png" style="width:240px;margin-bottom:20px;">
      <h1 style="font-size:3rem;">I knew it 😍</h1>
      <h2>You are my Valentine 💖</h2>
    </div>
  `;
});

/* ❤️ HEART GENERATOR */
const heartContainer = document.querySelector(".heart-container");

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 6 + Math.random() * 6 + "s";

  const size = 18 + Math.random() * 30;
  heart.style.width = heart.style.height = size + "px";

  heartContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 12000);
}

setInterval(createHeart, 280);