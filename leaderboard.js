function getRunPoints(rank, percentStr) {
    if (rank < 1 || rank > 150) return 0;

    let span = 0;
    const clean = String(percentStr).replace(/x\d+/gi, "").replace("%", "").trim();
    if (clean.includes("-")) {
        const parts = clean.split("-").map(Number);
        span = parts[1] - parts[0];
    } else {
        span = parseFloat(clean);
    }

    if (isNaN(span) || span < 3) return 0;

    const multiplier = Number(((100 - (99 * (rank - 1)) / 149) / 100).toFixed(2));
    return span * multiplier;
}

function drawLeaderboard() {
    if (typeof LEVELS === "undefined") return;
    const box = document.getElementById("leaderboardBox");
    if (!box) return;
    box.innerHTML = "";

    const title = document.createElement("h2");
    title.style.color = "var(--purple-bright)";
    title.textContent = "Progress Leaderboard";
    box.appendChild(title);

    const stats = {};

    LEVELS.forEach(function(lvl, levelIndex) {
        const currentRank = levelIndex + 1;
        if (!lvl.progress) return;

        lvl.progress.forEach(function(p) {
            const pts = getRunPoints(currentRank, p.percent);
            if (pts <= 0) return;

            if (!stats[p.player]) {
                stats[p.player] = { points: 0, runs: [] };
            }
            stats[p.player].points += pts;

            // Clean up "80%x3" -> "80%" or "60-100" -> "60-100%" for display
            let displayPct = String(p.percent).replace(/x\d+/gi, "").trim();
            if (!displayPct.endsWith("%")) displayPct += "%";

            stats[p.player].runs.push(lvl.name + " (" + displayPct + ")");
        });
    });

    const players = Object.keys(stats).sort(function(a, b) {
        return stats[b].points - stats[a].points;
    });

    if (players.length === 0) {
        const empty = document.createElement("p");
        empty.style.color = "var(--muted)";
        empty.textContent = "No qualifying progress runs (3%+) added yet.";
        box.appendChild(empty);
        return;
    }

    players.forEach(function(player, idx) {
        const row = document.createElement("div");
        row.className = "record-row";

        const left = document.createElement("span");
        left.textContent = "#" + (idx + 1) + " " + player + " — " + stats[player].runs.join(", ");

        const right = document.createElement("strong");
        right.style.color = "var(--purple-bright)";
        right.style.whiteSpace = "nowrap";
        right.style.marginLeft = "12px";
        right.textContent = stats[player].points.toFixed(2) + " pts";

        row.appendChild(left);
        row.appendChild(right);
        box.appendChild(row);
    });
}

drawLeaderboard();
