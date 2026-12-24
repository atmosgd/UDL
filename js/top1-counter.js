async function initAutoTop1Counter() {
  // Creates the purple/black counter box automatically
  const box = document.createElement("div");
  box.id = "top1-reign-box";
  box.style.cssText = `
    background: #120d1d;
    border: 2px solid #9d4edd;
    border-radius: 10px;
    padding: 14px 20px;
    color: #f3e8ff;
    font-family: sans-serif;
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

  // Inserts the box at the top of your page (or inside #app if available)
  const target = document.getElementById("app") || document.body;
  target.prepend(box);

  try {
    // 1. Grab the #1 level filename from _list.json
    const listRes = await fetch('./data/_list.json');
    const list = await listRes.json();
    const top1File = list[0];

    // 2. Fetch that #1 level's JSON data
    const levelRes = await fetch(`./data/${top1File}.json`);
    const levelData = await levelRes.json();

    document.getElementById("top1-title").innerText = `Current #1: ${levelData.name}`;

    if (!levelData.top1Date) {
      document.getElementById("reign-timer").innerText = "Top 1 date not set";
      return;
    }

    const startTime = new Date(levelData.top1Date).getTime();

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
  } catch (err) {
    console.error("Failed to load Top 1 counter:", err);
  }
}

window.addEventListener("DOMContentLoaded", initAutoTop1Counter);
