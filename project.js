


/* --- Video Play-Pauce Function  --- */
var Vid = document.getElementById("video");

function playPause() {
    if (Vid.paused)
        Vid.play();
    else
        Vid.pause();
}


/* --- Carousel code source W3 schools --- */
let slideIndex = 1;
showSlides(slideIndex);

// Carousel controls
function plusSlides(n) {
    showSlides(slideIndex += n);
}

// Thumbnail icon controls
function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");

    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }

    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active";
}