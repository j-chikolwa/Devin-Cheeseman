document.addEventListener("DOMContentLoaded", function() {
    let slides = document.querySelectorAll(".slides img");
    let index = 0;

    function showNextSlide() {
        slides[index].style.display = "none";
        index = (index + 1) % slides.length;
        slides[index].style.display = "block";
    }

    setInterval(showNextSlide, 3000);
});
document.addEventListener("DOMContentLoaded", function () {
    const dropdown = document.querySelector(".dropdown");
    dropdown.addEventListener("click", function () {
        this.querySelector(".dropdown-menu").classList.toggle("show-dropdown");
    });
});
document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".gallery-img");
    const slideshow = document.getElementById("slideshow-container");
    const slideshowImg = document.getElementById("slideshow-image");
    const closeSlideshow = document.getElementById("close-slideshow");
    const prevBtn = document.getElementById("prev");
    const nextBtn = document.getElementById("next");

    let currentIndex = 0;

    images.forEach((img, index) => {
        img.addEventListener("click", function () {
            currentIndex = index;
            showSlideshow();
        });
    });

    function showSlideshow() {
        slideshow.style.visibility = "visible";
        slideshowImg.src = images[currentIndex].src;
    }

    closeSlideshow.addEventListener("click", function () {
        slideshow.style.visibility = "hidden";
    });

    prevBtn.addEventListener("click", function () {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        slideshowImg.src = images[currentIndex].src;
    });

    nextBtn.addEventListener("click", function () {
        currentIndex = (currentIndex + 1) % images.length;
        slideshowImg.src = images[currentIndex].src;
    });
});
let currentSlide = 0;
const images = document.querySelectorAll(".gallery-item");

function openSlideshow(index) {
    currentSlide = index;
    document.getElementById("slideshowModal").style.display = "block";
    document.getElementById("slideshowImage").src = images[index].src;
}

function closeSlideshow() {
    document.getElementById("slideshowModal").style.display = "none";
}

function changeSlide(direction) {
    currentSlide += direction;
    if (currentSlide < 0) currentSlide = images.length - 1;
    if (currentSlide >= images.length) currentSlide = 0;
    document.getElementById("slideshowImage").src = images[currentSlide].src;
}
document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    
    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent default form submission

        let formData = new FormData(form);

        fetch("send_email.php", {
            method: "POST",
            body: formData,
        })
        .then(response => response.text())
        .then(data => {
            alert(data); // Show success or error message
            form.reset(); // Clear the form after submission
        })
        .catch(error => console.error("Error:", error));
    });
});
