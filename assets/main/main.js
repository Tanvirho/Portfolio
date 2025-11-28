const toggleBtn = document.querySelector('.toggle_btn')
const toggleBtnIcon = document.querySelector('.toggle_btn i')
const dropDownMenu = document.querySelector('.dropdown_menu')

toggleBtn.onclick = function () {
    dropDownMenu.classList.toggle('open')
    const isOpen = dropDownMenu.classList.contains('open')

    toggleBtnIcon.classList = isOpen
        ? 'fa-solid fa-x'
        : 'fa-solid fa-bars'
}

nav = document.querySelector(".nav").querySelectorAll("a");
console.log(nav);

nav.forEach(Element => {
    Element.addEventListener("click", function () {
        nav.forEach(nav => nav.classList.remove('active'))

        this.classList.add("active");
    })
});


dropdown_menu = document.querySelector(".dropdown_menu").querySelectorAll("a");
console.log(dropdown_menu);

dropdown_menu.forEach(Element => {
    Element.addEventListener("click", function () {
        dropdown_menu.forEach(dropdown_menu => dropdown_menu.classList.remove('active'))

        this.classList.add("active");
    })
});

AOS.init({
    once: true,
    duration: 1000,
});

