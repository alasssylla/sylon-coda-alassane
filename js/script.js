document.addEventListener("DOMContentLoaded", () => {

    const burger = document.querySelector("#burger");
    const menu = document.querySelector("#menu");

    if (!burger || !menu) {
        console.log("Menu ou bouton introuvable");
        return;
    }

    burger.addEventListener("click", () => {

        menu.classList.toggle("ouverte");

        burger.setAttribute(
            "aria-expanded",
            menu.classList.contains("ouverte")
        );

    });

});

const theme = document.querySelector("#theme");

    if (theme) {

        theme.addEventListener("click", () => {

            document.body.classList.toggle("dark");
            document.body.classList.toggle("light");

        });

    }

