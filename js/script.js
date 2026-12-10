const bouton = document.querySelector("#theme");
const themeEnregistre = localStorage.getItem("theme");

if (themeEnregistre === "light") {
    document.body.classList.remove("dark");
} else if (themeEnregistre === "dark") {
    document.body.classList.add("dark");
}

bouton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const theme = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", theme);
});

/*
const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
burger.addEventListener("click",() => menu.classList.toggle ("ouverte"));
*/

const swiper = new Swiper(".swiper", {
  effect: "fade",
  speed: 700,
  loop: true,
  pagination: { el: ".swiper-pagination", clickable: true },
  navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
  keyboard: { enabled: true }
});

const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");

document.addEventListener("DOMContentLoaded", () => {

    const burger = document.querySelector("#burger");
    const menu = document.querySelector("#menu");

    if (burger && menu) {

        burger.addEventListener("click", () => {

            menu.classList.toggle("ouverte");

            const ouvert = menu.classList.contains("ouverte");

            burger.setAttribute("aria-expanded", ouvert);
        });

    }

});