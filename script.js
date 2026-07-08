/* ==========================================
   FIKOŁEK
   script.js
========================================== */

/* ===========================
   Nagłówek po przewinięciu
=========================== */

const header = document.querySelector("header");

function handleHeader() {

    if (window.scrollY > 40) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", handleHeader);
handleHeader();

/* ===========================
   Animacja pojawiania sekcji
=========================== */

const animatedElements = document.querySelectorAll(
    ".about-card, .card, .symptom, .diagnosis-text, .diagnosis-box, .consultation-card, .contact-item, .contact-form, .price-table"
);

animatedElements.forEach((element) => {
    element.classList.add("fade-up");
});

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.15,
    }

);

animatedElements.forEach((element) => {

    observer.observe(element);

});

/* ===========================
   Płynne przewijanie
=========================== */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (!target) return;

        e.preventDefault();

        window.scrollTo({

            top: target.offsetTop - 90,

            behavior: "smooth",

        });

    });

});

/* ===========================
   Efekt kart
=========================== */

document.querySelectorAll(".card").forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});

/* ===========================
   Efekt przycisków
=========================== */

document.querySelectorAll(".btn-primary,.btn-secondary,.btn-menu")

.forEach((button)=>{

button.addEventListener("mousedown",()=>{

button.style.transform="scale(.96)";

});

button.addEventListener("mouseup",()=>{

button.style.transform="";

});

button.addEventListener("mouseleave",()=>{

button.style.transform="";

});

});

/* ===========================
   Aktualny rok w stopce
=========================== */

const copyright = document.querySelector(".copyright");

if(copyright){

copyright.innerHTML =
`© ${new Date().getFullYear()} FIKOŁEK – Podwórko Terapii i Rozwoju. Wszelkie prawa zastrzeżone.`;

}

/* ===========================
   Formularz kontaktowy
=========================== */

const form = document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

alert(
"Dziękujemy za wiadomość!\n\nSkontaktujemy się z Państwem najszybciej jak to możliwe."
);

form.reset();

});

}

/* ===========================
   Lazy loading obrazków
=========================== */

document.querySelectorAll("img").forEach((img)=>{

img.setAttribute("loading","lazy");

});

/* ===========================
   Koniec pliku
=========================== */