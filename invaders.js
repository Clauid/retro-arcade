let invadersInterval;
function initInvaders() {
    const canvas = document.getElementById("invadersCanvas");
    const ctx = canvas.getContext("2d");

    let player = { x: 180, y: 360, width: 40, height: 20 };
    let bullets = [];
    let enemies = [];
    let enemyDirection = 1;
    let score = 0;

    // Gegner erstellen
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 6; c++) {
            enemies.push({ x: c * 50 + 50, y: r * 30 + 30, width: 30, height: 20 });
        }
    }

    document.addEventListener("keydown", e => {
        if (e.key === "ArrowLeft" && player.x > 0) player.x -= 15;
        if (e.key === "ArrowRight" && player.x < canvas.width - player.width) player.x += 15;
        if (e.key === " " || e.key === "ArrowUp") bullets.push({ x: player.x + 18, y: player.y, width: 4, height: 10 });
    });

    function update() {
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Spieler zeichnen (Grünes Rechteck)
        ctx.fillStyle = "#2ecc71";
        ctx.fillRect(player.x, player.y, player.width, player.height);

        // Kugeln bewegen & zeichnen
        ctx.fillStyle = "#f1c40f";
        bullets.forEach((b, bIdx) => {
            b.y -= 5;
            ctx.fillRect(b.x, b.y, b.width, b.height);
            if (b.y < 0) bullets.splice(bIdx, 1);
        });

        // Gegner bewegen & zeichnen
        let hitWall = false;
        ctx.fillStyle = "#e74c3c";
        enemies.forEach(e => {
            e.x += enemyDirection * 1.5;
            ctx.fillRect(e.x, e.y, e.width, e.height);
            if (e.x <= 0 || e.x >= canvas.width - e.width) hitWall = true;
        });

        if (hitWall) {
            enemyDirection *= -1;
            enemies.forEach(e => e.y += 10);
        }

        // Kollisionsprüfung Kugel -> Gegner
        bullets.forEach((b, bIdx) => {
            enemies.forEach((e, eIdx) => {
                if (b.x > e.x && b.x < e.x + e.width && b.y > e.y && b.y < e.y + e.height) {
                    enemies.splice(eIdx, 1);
                    bullets.splice(bIdx, 1);
                    score += 10;
                }
            });
        });

        // Gewonnen oder verloren prüfen
        if (enemies.length === 0) {
            clearInterval(invadersInterval);
            alert("SIEGER! Score: " + score);
            showMenu();
        }

        enemies.forEach(e => {
            if (e.y >= player.y) {
                clearInterval(invadersInterval);
                alert("GAME OVER! Die Aliens haben dich erreicht.");
                showMenu();
            }
        });
    }

    if (typeof invadersInterval !== 'undefined') clearInterval(invadersInterval);
    invadersInterval = setInterval(update, 1000 / 30);
}