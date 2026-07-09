
// ===== Active Navigation =====

const sections = document.querySelectorAll("section");
const links = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.id;
        }

    });

    links.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});
const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    reveals.forEach(section => {

        const top = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {
            section.classList.add("active");
        } else {
            section.classList.remove("active");
        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();
const quotes = [

    "Code. Swim. Improve.",

    "Dream Big. Work Hard.",

    "Never Stop Learning.",

    "Discipline Beats Talent.",

    "Stay Hungry. Stay Foolish."

];

const quote = document.getElementById("quote");

let quoteIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){

    const current = quotes[quoteIndex];

    if(!deleting){

        quote.textContent = current.substring(0, charIndex);

        charIndex++;

        if(charIndex > current.length){

            deleting = true;

            setTimeout(typeEffect, 1800);

            return;
        }

    }else{

        quote.textContent = current.substring(0, charIndex);

        charIndex--;

        if(charIndex < 0){

            deleting = false;

            quoteIndex++;

            if(quoteIndex >= quotes.length){

                quoteIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 40 : 80);

}

typeEffect();
window.addEventListener("load", () => {

    const loader = document.getElementById("preloader");

    setTimeout(() => {

        loader.classList.add("hide");

    },2000);

});
// ===== Back To Top =====

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        backToTop.classList.add("show");

    }else{

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
