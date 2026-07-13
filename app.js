const compliments = [
  "Du siehst heute gut aus.",
  "Du siehst heute richtig gut aus.",
  "Du siehst fantastisch aus.",
  "Du siehst großartig aus.",
  "Du siehst wunderschön aus.",
  "Du siehst umwerfend aus.",
  "Du siehst bezaubernd aus.",
  "Du siehst heute besonders hübsch aus.",
  "Du siehst einfach toll aus.",
  "Du siehst richtig klasse aus.",
  "Du siehst echt super aus.",
  "Du siehst unglaublich gut aus.",
  "Du siehst heute strahlend aus.",
  "Du siehst hinreißend aus.",
  "Du siehst elegant aus.",
  "Du siehst heute richtig schick aus.",
  "Du bist heute ein echter Hingucker.",
  "Du strahlst heute richtig.",
  "Du siehst aus wie aus dem Ei gepellt.",
  "Du hast heute einen richtig tollen Look.",
  "Dein Outfit steht dir richtig gut.",
  "Dein Look ist heute einfach on point.",
  "Du machst heute echt was her.",
  "Wow, du siehst toll aus!",
  "Wow, du siehst heute echt umwerfend aus!",
  "Du schaust heute richtig gut aus.",
  "Du siehst heute mega aus.",
  "Du siehst echt Hammer aus.",
  "Du siehst heute verdammt gut aus.",
  "Du siehst richtig stark aus.",
  "Du siehst heute top aus.",
  "Du siehst einfach spitze aus.",
  "Du siehst heute echt genial aus.",
  "Du bist heute besonders schön anzusehen.",
  "Du hast heute eine tolle Ausstrahlung.",
  "Du siehst heute einfach blendend aus.",
  "Du wirkst heute besonders attraktiv.",
  "Du siehst heute wie verwandelt aus – richtig toll!",
  "Dieser Look steht dir ausgezeichnet.",
  "Ganz ehrlich: Du siehst heute großartig aus!"
];

const camera = document.querySelector("#camera");
const cameraButton = document.querySelector("#cameraButton");
const cameraStatus = document.querySelector("#cameraStatus");
const statusText = document.querySelector("#statusText");
const permissionCard = document.querySelector("#permissionCard");
const complimentCard = document.querySelector("#complimentCard");
const complimentText = document.querySelector("#compliment");
const fireworksCanvas = document.querySelector("#fireworks");
const fireworksContext = fireworksCanvas.getContext("2d");

let activeStream;
let lastCompliment = -1;
let complimentTimer;
let complimentRevealTimer;
let animationFrame;
let burstTimers = [];
let particles = [];

const fireworkColors = ["#ffffff", "#ffd166", "#ff7d6d", "#f7a8ff", "#8ee8ff"];

function randomIndex() {
  if (compliments.length < 2) return 0;
  let index;
  do {
    const random = globalThis.crypto?.getRandomValues
      ? crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32
      : Math.random();
    index = Math.floor(random * compliments.length);
  } while (index === lastCompliment);
  return index;
}

function showCompliment() {
  lastCompliment = randomIndex();
  complimentText.textContent = compliments[lastCompliment];
  complimentCard.classList.add("is-visible");
}

function resizeFireworksCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const { width, height } = fireworksCanvas.getBoundingClientRect();
  fireworksCanvas.width = Math.round(width * pixelRatio);
  fireworksCanvas.height = Math.round(height * pixelRatio);
  fireworksContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function createBurst(x, y, color) {
  const particleCount = 86;
  for (let index = 0; index < particleCount; index += 1) {
    const angle = (Math.PI * 2 * index) / particleCount + Math.random() * 0.08;
    const speed = 3.8 + Math.random() * 7.8;
    particles.push({
      x,
      y,
      previousX: x,
      previousY: y,
      color,
      radius: 1.5 + Math.random() * 2.3,
      velocityX: Math.cos(angle) * speed,
      velocityY: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.008 + Math.random() * 0.009
    });
  }
}

function drawFireworks() {
  const width = fireworksCanvas.clientWidth;
  const height = fireworksCanvas.clientHeight;
  fireworksContext.clearRect(0, 0, width, height);
  fireworksContext.globalCompositeOperation = "lighter";

  particles = particles.filter((particle) => particle.alpha > 0.02);
  particles.forEach((particle) => {
    particle.previousX = particle.x;
    particle.previousY = particle.y;
    particle.velocityX *= 0.98;
    particle.velocityY = particle.velocityY * 0.98 + 0.055;
    particle.x += particle.velocityX;
    particle.y += particle.velocityY;
    particle.alpha -= particle.decay;

    fireworksContext.beginPath();
    fireworksContext.moveTo(particle.previousX, particle.previousY);
    fireworksContext.lineTo(particle.x, particle.y);
    fireworksContext.strokeStyle = particle.color;
    fireworksContext.lineWidth = particle.radius;
    fireworksContext.lineCap = "round";
    fireworksContext.globalAlpha = Math.max(particle.alpha * 0.82, 0);
    fireworksContext.stroke();

    fireworksContext.beginPath();
    fireworksContext.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    fireworksContext.fillStyle = particle.color;
    fireworksContext.globalAlpha = Math.max(particle.alpha, 0);
    fireworksContext.fill();
  });

  fireworksContext.globalAlpha = 1;
  if (particles.length > 0) {
    animationFrame = window.requestAnimationFrame(drawFireworks);
  } else {
    animationFrame = undefined;
  }
}

function clearCelebration() {
  window.clearTimeout(complimentRevealTimer);
  burstTimers.forEach((timer) => window.clearTimeout(timer));
  burstTimers = [];
  particles = [];
  window.cancelAnimationFrame(animationFrame);
  animationFrame = undefined;
  fireworksContext.clearRect(0, 0, fireworksCanvas.clientWidth, fireworksCanvas.clientHeight);
}

function startFireworks() {
  resizeFireworksCanvas();
  const width = fireworksCanvas.clientWidth;
  const height = fireworksCanvas.clientHeight;
  const bursts = [
    { delay: 0, x: width * 0.2, y: height * 0.24 },
    { delay: 140, x: width * 0.78, y: height * 0.2 },
    { delay: 280, x: width * 0.48, y: height * 0.34 },
    { delay: 420, x: width * 0.14, y: height * 0.52 },
    { delay: 560, x: width * 0.86, y: height * 0.48 },
    { delay: 700, x: width * 0.62, y: height * 0.16 },
    { delay: 820, x: width * 0.36, y: height * 0.56 }
  ];

  bursts.forEach((burst, index) => {
    const timer = window.setTimeout(() => {
      createBurst(burst.x, burst.y, fireworkColors[index % fireworkColors.length]);
      if (!animationFrame) animationFrame = window.requestAnimationFrame(drawFireworks);
    }, burst.delay);
    burstTimers.push(timer);
  });
}

function startCelebration() {
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion) startFireworks();
  complimentRevealTimer = window.setTimeout(showCompliment, reducedMotion ? 150 : 1000);
}

function startComplimentTimer() {
  window.clearTimeout(complimentTimer);
  clearCelebration();
  complimentCard.classList.remove("is-visible");
  complimentText.textContent = "";
  complimentTimer = window.setTimeout(startCelebration, 3000);
}

async function startCamera() {
  if (!navigator.mediaDevices?.getUserMedia) {
    statusText.textContent = "Kamera hier nicht verfügbar";
    permissionCard.hidden = false;
    cameraButton.hidden = true;
    return;
  }

  cameraButton.disabled = true;
  statusText.textContent = "Kamera wird geöffnet …";

  try {
    if (activeStream) activeStream.getTracks().forEach((track) => track.stop());
    activeStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: "user",
        width: { ideal: 1280 },
        height: { ideal: 1920 }
      }
    });
    camera.srcObject = activeStream;
    await camera.play();
    camera.classList.add("is-ready");
    cameraStatus.classList.add("is-ready");
    permissionCard.hidden = true;
    startComplimentTimer();
  } catch (error) {
    const denied = error?.name === "NotAllowedError" || error?.name === "SecurityError";
    statusText.textContent = denied ? "Kamerazugriff erlauben" : "Kamera nicht erreichbar";
    cameraStatus.classList.remove("is-ready");
    permissionCard.hidden = false;
    cameraButton.hidden = false;
    cameraButton.textContent = denied ? "Kamera erlauben" : "Erneut versuchen";
  } finally {
    cameraButton.disabled = false;
  }
}

cameraButton.addEventListener("click", startCamera);
window.addEventListener("resize", resizeFireworksCanvas);
window.addEventListener("pagehide", () => {
  activeStream?.getTracks().forEach((track) => track.stop());
  clearCelebration();
});

startCamera();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("service-worker.js"));
}
