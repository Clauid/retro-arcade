const animals = ['🐶', '🐱', '🦁', '🐷', '🐨', '🐼', '🐸', '🐰'];
let cardValues = [...animals, ...animals];
let firstCard = null, secondCard = null;
let lockBoard = false;
let tries = 0, matches = 0;

function initMemory() {
    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';
    tries = 0;
    matches = 0;
    document.getElementById('triesCount').innerText = tries;
    
    cardValues.sort(() => Math.random() - 0.5);

    cardValues.forEach((animal, index) => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.dataset.animal = animal;
        card.dataset.index = index;
        card.innerText = '❓';
        card.addEventListener('click', flipCard);
        grid.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    this.classList.add('flipped');
    this.innerText = this.dataset.animal;

    if (!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;
    lockBoard = true;
    tries++;
    document.getElementById('triesCount').innerText = tries;

    if (firstCard.dataset.animal === secondCard.dataset.animal) {
        firstCard.removeEventListener('click', flipCard);
        secondCard.removeEventListener('click', flipCard);
        matches++;
        if (matches === animals.length) {
            setTimeout(() => {
                alert(`Gewonnen! Du hast ${tries} Versuche gebraucht.`);
                showMenu();
            }, 500);
        }
        resetBoard();
    } else {
        setTimeout(() => {
            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');
            firstCard.innerText = '❓';
            secondCard.innerText = '❓';
            resetBoard();
        }, 1000);
    }
}

function resetBoard() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}