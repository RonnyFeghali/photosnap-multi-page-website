const hamburgerMenu = document.querySelector('.menu-icon')
const closeIcon = document.querySelector('.close-icon')
const nav = document.querySelector('.nav')

function toggleMenu() {
    nav.classList.toggle('show')

    if (nav.classList.contains('show')) {
        hamburgerMenu.style.visibility = 'hidden'
        closeIcon.style.visibility = 'visible'
    } else {
        hamburgerMenu.style.visibility = 'visible'
        closeIcon.style.visibility = 'hidden'
    }
}

hamburgerMenu.addEventListener('click', toggleMenu)
closeIcon.addEventListener('click', toggleMenu)
