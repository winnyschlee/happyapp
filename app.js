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
const nextButton = document.querySelector("#nextButton");
const shareButton = document.querySelector("#shareButton");
const toast = document.querySelector("#toast");

let activeStream;
let lastCompliment = -1;
let toastTimer;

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

function showCompliment({ animate = false } = {}) {
  const update = () => {
    lastCompliment = randomIndex();
    complimentText.textContent = compliments[lastCompliment];
    complimentCard.classList.add("is-visible");
    complimentCard.classList.remove("is-changing");
  };

  if (animate && complimentCard.classList.contains("is-visible")) {
    complimentCard.classList.add("is-changing");
    window.setTimeout(update, 190);
  } else {
    update();
  }
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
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

async function shareApp() {
  const shareData = {
    title: "happyapp",
    text: "Ein kleiner Spiegel mit einem Kompliment für dich 💛",
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Link kopiert");
    }
  } catch (error) {
    if (error?.name !== "AbortError") showToast("Teilen war gerade nicht möglich");
  }
}

cameraButton.addEventListener("click", startCamera);
nextButton.addEventListener("click", () => showCompliment({ animate: true }));
shareButton.addEventListener("click", shareApp);
window.addEventListener("pagehide", () => activeStream?.getTracks().forEach((track) => track.stop()));

window.setTimeout(showCompliment, 3000);
startCamera();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("service-worker.js"));
}
