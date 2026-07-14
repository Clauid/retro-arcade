function switchGame(gameName) {
    // Alle Spielelemente und das Menü verstecken
    document.getElementById('startMenu').style.display = 'none';
    document.getElementById('snakeCanvas').style.display = 'none';
    document.getElementById('invadersCanvas').style.display = 'none';
    document.getElementById('memoryGame').style.display = 'none';

    // Nur das gewählte Spiel anzeigen und initialisieren
    if (gameName === 'snake') {
        document.getElementById('snakeCanvas').style.display = 'block';
        initSnake();
    } else if (gameName === 'invaders') {
        document.getElementById('invadersCanvas').style.display = 'block';
        initInvaders();
    } else if (gameName === 'memory') {
        document.getElementById('memoryGame').style.display = 'block';
        initMemory();
    }
}

function showMenu() {
    // Alle Spiele stoppen/verstecken und zurück zum Hauptmenü
    document.getElementById('startMenu').style.display = 'block';
    document.getElementById('snakeCanvas').style.display = 'none';
    document.getElementById('invadersCanvas').style.display = 'none';
    document.getElementById('memoryGame').style.display = 'none';
    
    // Bestehende Game-Loops stoppen (falls aktiv)
    if (typeof snakeInterval !== 'undefined') clearInterval(snakeInterval);
    if (typeof invadersInterval !== 'undefined') clearInterval(invadersInterval);
}