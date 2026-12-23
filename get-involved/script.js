const mobile = window.matchMedia("(max-width: 759px)");

let activeCard = 0;
let oldCard = 0;
let firstTime = true;
const cards = document.querySelectorAll('.card');
const indicators = document.querySelectorAll('#indicator div');
const prevButton = document.getElementById('prevCard');
const nextButton = document.getElementById('nextCard');

function updateCardDisplay() {
    cards[oldCard].parentElement.classList.remove('active');
    cards[activeCard].parentElement.classList.add('active');

    cards[activeCard].classList.remove('slideIn');
    void cards[activeCard].offsetWidth;
    cards[activeCard].classList.add('slideIn');

    indicators[oldCard].style.backgroundColor = '#000000';
    indicators[activeCard].style.backgroundColor = '#f8c423';
}

function cardSlider() {
    cards[activeCard].parentElement.classList.add('active');
    indicators[activeCard].style.backgroundColor = '#f8c423';
}

function resetCards() {
    cards.forEach(card => card.classList.remove('slideIn'));
}

prevButton.addEventListener('click', () => {
    firstTime = false;
    oldCard = activeCard;
    if (activeCard > 0) {
        activeCard--;
    } else {
        activeCard = cards.length - 1;
    }
    updateCardDisplay();
});
nextButton.addEventListener('click', () => {
    firstTime = false;
    oldCard = activeCard;
    if (activeCard < cards.length - 1) {
        activeCard++;
    } else {
        activeCard = 0;
    }
    updateCardDisplay();
});

if (mobile.matches) {
    cardSlider();
    window.addEventListener('load', () => {
        setInterval(() => {
            if (!firstTime) { return; }
            oldCard = activeCard;
            if (activeCard < cards.length - 1) {
                activeCard++;
            } else {
                activeCard = 0;
            }
            updateCardDisplay();
        }, 5000);
    });
}

mobile.addEventListener('change', (e) => {
    if (e.matches) {
        cardSlider();
    } else {
        resetCards();
    }
});