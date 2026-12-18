
// Hamburger Menu

const menuButton = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#main-nav");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        navigation.classList.toggle("is-open");

        const menuIsOpen = navigation.classList.contains("is-open");

        menuButton.setAttribute("aria-expanded", menuIsOpen);

        menuButton.textContent = menuIsOpen ? "✕" : "☰";

    });

}
