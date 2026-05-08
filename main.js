const menuBtn = document.getElementById("menu-btn");
const navlinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
    navlinks.classList.toggle("open");

    const isOpen = navlinks.classList.contains("open");

    menuBtnIcon.setAttribute(
        "class",
        isOpen ? "ri-close-line" : "ri-menu-line"
    );
});

navlinks.addEventListener("click", () => {
    navlinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollReveal = ScrollReveal({
    distance: "50px",
    origin: "bottom",
    duration: 1000,
});

scrollReveal.reveal(".header__image img", {
    origin: "right",
});

scrollReveal.reveal(".header__content h1", {
    delay: 500,
});

scrollReveal.reveal(".header__content p", {
    delay: 1000,
});

scrollReveal.reveal(".header__content form", {
    delay: 1500,
});

scrollReveal.reveal(".header__content .bar", {
    delay: 2000,
});

scrollReveal.reveal(".header__image__card", {
    duration: 1000,
    interval: 500,
    delay: 2500,
});