/* ======== MENU ICON & NAVBAR ======== */
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
};

/* ======== Scroll section active link ======== */
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            document
                .querySelector('header nav a[href*="' + id + '"]')
                .classList.add('active');
        }
    });

    /* ======== sticky navbar ======== */
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    /* ======== remove toggle icon and navbar ======== */
    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};


/* ======== scroll reveal ======== */
ScrollReveal({
    distance: '80px',
    duration: 2000,
    delay: 200,
    reset: false
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .skills-container, .projects-box, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });


/* ======== TYPING TEXT ANIMATION (OPTIONAL) ======== */
const texts = [
    "Web Developer",
    "Full Stack Developer"
];

let index = 0;
let charIndex = 0;
let currentText = "";
let typingSpan = document.querySelector(".multiple-text");

function type() {
    if (charIndex < texts[index].length) {
        currentText += texts[index].charAt(charIndex);
        typingSpan.textContent = currentText;
        charIndex++;
        setTimeout(type, 150);
    } else {
        setTimeout(erase, 1000);
    }
}

function erase() {
    if (charIndex > 0) {
        currentText = currentText.slice(0, -1);
        typingSpan.textContent = currentText;
        charIndex--;
        setTimeout(erase, 100);
    } else {
        index = (index + 1) % texts.length;
        setTimeout(type, 300);
    }
}

type();



function toggleRead() {
    let dots = document.getElementById("dots");
    let moreText = document.getElementById("more");
    let btn = document.getElementById("btn");

    if (dots.style.display === "none") {
        dots.style.display = "inline";
        moreText.style.display = "none";
        btn.innerHTML = "Read More";
    } else {
        dots.style.display = "none";
        moreText.style.display = "inline";
        btn.innerHTML = "Read Less";
    }
}