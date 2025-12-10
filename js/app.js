const icon = document.querySelector('.play-icon');
const section = document.querySelector('.video-section');
const video = document.querySelector('video');
const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll(".dot");
const modal = document.getElementById('myModal'); 
const closeModalButton = document.getElementById('closeModal');
const sendButton = document.querySelector('.contact-form button');
const form = document.querySelector('.contact-form');
let currentTestimonial = 0;
let slideInterval;

/*video play/pause*/
section.addEventListener('click', function () {
    if (video.paused) {
        video.play();
        icon.classList.add('hide');
    } else {
        video.pause();
        icon.classList.remove('hide');
    }
});
/* End video play/pause*/

/*Slider*/
const changeSlide = (index) => {
    slides.forEach((slide, i) => {
        slide.style.transform = `translateX(${(i - index) * 100}%)`;
        dots[i].classList.remove("active");
    });
    dots[index].classList.add("active");
};

const nextSlide = () => {
    currentTestimonial = (currentTestimonial + 1) % slides.length;
    changeSlide(currentTestimonial);
};

const startSlider = () => {
    slideInterval = setInterval(nextSlide, 5000);
};

slider.addEventListener("click", () => {
    clearInterval(slideInterval);
});

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        clearInterval(slideInterval);
        currentTestimonial = index;
        changeSlide(currentTestimonial);
    });
});

changeSlide(currentTestimonial);
startSlider();
/*End Slider*/

/*Modal*/
sendButton.addEventListener('click', (event) => {
    event.preventDefault();

    if (form.checkValidity()) {
        modal.classList.remove('hide'); 
        form.reset(); 
    } else {
        form.reportValidity();
    }
});

closeModalButton.addEventListener('click', () => {
    modal.classList.add('hide'); 
});
/*End Modal*/