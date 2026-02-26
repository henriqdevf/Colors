const menuToggle = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.navbar-menu');
const navLogo = document.querySelector('#navbar-logo');

// Display Mobile Menu
const mobileMenu = () => {
    menuToggle.classList.toggle('is-active');
    menuLinks.classList.toggle('active');
}

menuToggle.addEventListener('click', mobileMenu);

// Mostrar menu Active quando scrollar

const highlightMenu = () => {
    const highlightElement = document.querySelector('.highlight');
    const homeMenu = document.querySelector('#home-page');
    const aboutMenu = document.querySelector('#about-page');
    const servicesMenu = document.querySelector('#services-page');
    let scrollPosition = window.scrollY;
    console.log(scrollPosition);

    // Adiciona a classe highlight aos items do menu
    if (window.innerWidth > 960 && scrollPosition < 600) {
        homeMenu.classList.add('highlight')
        aboutMenu.classList.remove('highlight')
        return;
    } else if (window.innerWidth > 960 && scrollPosition < 1400) {
        aboutMenu.classList.add('highlight')
        homeMenu.classList.remove('highlight')
        servicesMenu.classList.remove('highlight')
        return;
    } else if (window.innerWidth > 960 && scrollPosition < 2400) {
        servicesMenu.classList.add('highlight')
        aboutMenu.classList.remove('highlight')
        return;
    }


    //Remover o highlight no menu hamburger
    if(highlightElement && window.innerWidth <= 960 && scrollPosition < 600 || highlightElement) {
        highlightElement.classList.remove('highlight');
    }
}

window.addEventListener('scroll', highlightMenu);
window.addEventListener('click', highlightMenu);

// Fechar o menu ao clicar em algum item do menu
const hideMobileMenu = () => {
    const menuBars = document.querySelector('.is-active');
    if(window.innerWidth <= 768 && menuToggle) {
        menuToggle.classList.toggle('is-active');
        menuLinks.classList.remove('active');
    }
}

menuLinks.addEventListener('click', hideMobileMenu);
navLogo.addEventListener('click', hideMobileMenu);
