const slides = document.querySelectorAll(".slide");
const thumbnails = document.querySelectorAll(".thumbnail img");

let current = 0;
let autoSlide;

/* TAMPILKAN SLIDE */
function showSlide(index) {

    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");

    current = index;
}

/* THUMBNAIL */
function setSlide(index) {
    showSlide(index);
    resetAutoSlide();
}

/* NEXT SLIDE */
function nextSlide() {
    current++;

    if (current >= slides.length) {
        current = 0;
    }

    showSlide(current);
}

/* AUTO SLIDE 4 DETIK */
function startAutoSlide() {
    autoSlide = setInterval(() => {
        nextSlide();
    }, 4000);
}

/* RESET TIMER */
function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
}

/* START */
startAutoSlide();


/* ========================= */
/* SWIPE HP + DRAG LAPTOP */
/* ========================= */

const slider = document.querySelector(".slider");

let startX = 0;
let endX = 0;

/* TOUCH HP */
slider.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

slider.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
});

/* MOUSE LAPTOP */
slider.addEventListener("mousedown", (e) => {
    startX = e.clientX;
});

slider.addEventListener("mouseup", (e) => {
    endX = e.clientX;
    handleSwipe();
});

/* DETEKSI ARAH */
function handleSwipe() {

    let diff = startX - endX;

    /* GESER KIRI */
    if (diff > 50) {
        current++;

        if (current >= slides.length) {
            current = 0;
        }

        showSlide(current);
        resetAutoSlide();
    }

    /* GESER KANAN */
    else if (diff < -50) {
        current--;

        if (current < 0) {
            current = slides.length - 1;
        }

        showSlide(current);
        resetAutoSlide();
    }
}