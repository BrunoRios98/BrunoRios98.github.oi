document.addEventListener("DOMContentLoaded", () => {
    const carousel = document.querySelector(".faq-carousel");
    const cards = Array.from(document.querySelectorAll(".faq-carousel .card"));
    const prevBtn = document.querySelector(".faq-prev");
    const nextBtn = document.querySelector(".faq-next");
    const gap = 20;

    let index = 0;

    function getVisibleCards() {
        const width = window.innerWidth;
        if (width > 1024) return 3;
        if (width > 768) return 2;
        return 1;
    }

    function updateCarousel() {
        const cardWidth = cards[0].offsetWidth;
        carousel.style.transform = `translateX(-${index * (cardWidth + gap)}px)`;
    }

    function moveNext() {
        const visible = getVisibleCards();
        index++;
        if (index > cards.length - visible) {
            index = 0; // loop infinito
        }
        updateCarousel();
    }

    function movePrev() {
        const visible = getVisibleCards();
        index--;
        if (index < 0) {
            index = cards.length - visible; // loop infinito
        }
        updateCarousel();
    }

    nextBtn.addEventListener("click", moveNext);
    prevBtn.addEventListener("click", movePrev);

    window.addEventListener("resize", () => {
        const visible = getVisibleCards();
        if (index > cards.length - visible) index = cards.length - visible;
        if (index < 0) index = 0;
        updateCarousel();
    });

    // Inicializar
    updateCarousel();
});
