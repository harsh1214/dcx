const navLink = document.querySelector('#navbar-link');
const loader = document.querySelector('.loader-container');

window.onload = () => {
    console.log('loaded');
    loader.style.display = 'none';
}

const navToggle = () => {
    navLink.classList.toggle('max-lg:hidden');
}

// toggle nav
const navLinkText = document.querySelector('.nav-ul-link');

const optionToggle = () => {
    navLinkText.classList.toggle('flex');
    navLinkText.classList.toggle('hidden');
}

const toastClose = () => {
    document.getElementById('heroTopToast').style.height = 0;
    document.getElementById('heroTopToast').style.padding = 0;
}

// const nav = document.getElementById('navbar');
// const contentNav = document.getElementById('content-navbar');
// const subNav = document.getElementById('sub-navbar');
// window.onscroll = function () { 
//     if (document.body.scrollTop >= 1 || document.documentElement.scrollTop >= 1 ) {
//         nav.classList.remove('lg:bg-transparent');
//         nav.classList.add('bg-black');
//     }
//     else {
//         nav.classList.add('lg:bg-transparent');
//         nav.classList.remove('bg-black')
//     }
// };

const aboutUsTextContainerBg = document.getElementById('aboutUsTextContainerBg');
const aboutUsTextContainer = document.getElementById('aboutUsTextContainer');


const readAboutTextClose = () => {
    aboutUsTextContainerBg.classList.add('hidden')
    aboutUsTextContainer.classList.add('hidden')
}

const readAboutTextOpen = () => {
    aboutUsTextContainerBg.classList.remove('hidden')
    aboutUsTextContainer.classList.remove('hidden')
}

// Animation
// Body
// const observerIn = new IntersectionObserver((e) => {
//     e.forEach((e) => {
//         if(e.isIntersecting){
//             e.target.classList.add('speakers-body-animation');
//         }
//     })
// });
// const slideIn = document.querySelectorAll('.speakers-body');
// slideIn.forEach((e) => observerIn.observe(e));

// // Top Angle
// const observerDown = new IntersectionObserver((e) => {
//     e.forEach((e) => {
//         if(e.isIntersecting){
//             e.target.classList.add('speakers-top-angle-animation');
//         }
//     })
// });
// const slideDown = document.querySelectorAll('.speakers-top-angle');
// slideDown.forEach((e) => observerDown.observe(e));

// // Bottom Angle
// const observerDowns = new IntersectionObserver((e) => {
//     e.forEach((e) => {
//         if(e.isIntersecting){
//             e.target.classList.add('speakers-bottom-angle-animation');
//         }
//     })
// });
// const slideDowns = document.querySelectorAll('.speakers-bottom-angle');
// slideDowns.forEach((e) => observerDowns.observe(e));

// Email & Forms