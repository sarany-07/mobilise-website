document.querySelectorAll('.marquee-set').forEach((set) => {
    const clone = set.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    set.parentElement.appendChild(clone);
});

const flipMarquee = document.querySelector('.flip-marquee');
const flipCards = Array.from(document.querySelectorAll('.flip-marquee .flip-card'));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (flipMarquee && flipCards.length && !reduceMotion) {
    let isPaused = false;
    let lastFlippedCard = null;

    flipMarquee.addEventListener('mouseenter', () => { isPaused = true; });
    flipMarquee.addEventListener('mouseleave', () => { isPaused = false; });
    flipMarquee.addEventListener('focusin', () => { isPaused = true; });
    flipMarquee.addEventListener('focusout', () => { isPaused = false; });

    window.setInterval(() => {
        if (isPaused || document.hidden) return;

        const viewportCenter = window.innerWidth / 2;
        let centeredCard = null;
        let shortestDistance = Infinity;

        flipCards.forEach((card) => {
            const bounds = card.getBoundingClientRect();
            const cardCenter = bounds.left + (bounds.width / 2);
            const distance = Math.abs(cardCenter - viewportCenter);

            if (distance < shortestDistance) {
                shortestDistance = distance;
                centeredCard = card;
            }
        });

        if (!centeredCard) return;

        const centerZone = centeredCard.offsetWidth * 0.14;
        if (shortestDistance > centerZone || centeredCard === lastFlippedCard) return;

        flipCards.forEach((card) => card.classList.remove('is-flipped'));
        centeredCard.classList.add('is-flipped');
        lastFlippedCard = centeredCard;

        window.setTimeout(() => centeredCard.classList.remove('is-flipped'), 1500);
    }, 120);
}
