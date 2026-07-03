const APK_URL = "https://github.com/Zarvio/MiniMilltia/releases/latest/download/Mini.Milltia2.apk";

const downloadButtons = [
  document.getElementById("navDownloadBtn"),
  document.getElementById("heroDownloadBtn"),
  document.getElementById("downloadSectionBtn"),
  document.getElementById("footerDownloadBtn")
];

const overlay = document.getElementById("downloadOverlay");
const countdownEl = document.getElementById("countdown");

function startDownloadFlow() {
  overlay.classList.add("show");
  let timeLeft = 3;
  countdownEl.textContent = timeLeft;

  const timer = setInterval(() => {
    timeLeft--;
    countdownEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);
      overlay.classList.remove("show");

      const a = document.createElement("a");
      a.href = APK_URL;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  }, 1000);
}

downloadButtons.forEach(btn => {
  if (btn) btn.addEventListener("click", startDownloadFlow);
});

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    overlay.classList.remove("show");
  }
});