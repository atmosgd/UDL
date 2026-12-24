function initAutoTop1Counter() {
  const box = document.createElement("div");
  box.id = "top1-reign-box";
  box.style.cssText = `
    background: #120d1d;
    border: 2px solid #9d4edd;
    border-radius: 10px;
    padding: 14px 20px;
    color: #f3e8ff;
    font-family: 'Lexend Deca', sans-serif;
    text-align: center;
    max-width: 440px;
    margin: 15px auto;
    box-shadow: 0 0 15px rgba(157, 78, 221, 0.35);
  `;

  box.innerHTML = `
    <div id="top1-title" style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1.5px; color: #c77dff; font-weight: bold;">
      Current #1: Loading...
    </div>
    <div id="reign-timer" style="font-size: 1.35rem; font-weight: 800; margin-top: 6px; color: #ffffff;">
      Top 1 for: -- Day(s) -- Hour(s)
    </div>
  `;

  // Inserts right below your header bar
  const header = document.querySelector("header");
  if (header) {
    header.after(box);
  } else {
    document.body.prepend(box);
  }

  // Checks for all-caps LEVELS from your levels.js
  if (typeof LEVELS === "undefined" || !LEVELS[0]) {
    document.getElementById("top1-title").innerText = "Error: LEVELS not found";
    return;
  }

  const top1 = LEVELS[0];
  document.getElementById("top1-title").innerText = `Current #1: ${top1.name}`;

  if (!top1.top1Date) {
    document.getElementById("reign-timer").innerText = "Add top1Date to #1 level";
    return;
  }

  const startTime = new Date(top1.top1Date).getTime();

  function updateTimer() {
    const now = Date.now();
    const diff = Math.max(0, now - startTime);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

    document.getElementById("reign-timer").innerText = 
      `Top 1 for: ${days} Day(s) ${hours} Hour(s)`;
  }

  updateTimer();
  setInterval(updateTimer, 60000);
}

window.addEventListener("DOMContentLoaded", initAutoTop1Counter);
