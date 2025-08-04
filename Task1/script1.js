// script.js

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('header'); // Select the navbar (header) element

  // Add scroll event listener
  window.addEventListener('scroll', () => {
    // Check if the window has scrolled more than 50px
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled'); // Add the 'scrolled' class to the navbar
    } else {
      navbar.classList.remove('scrolled'); // Remove the 'scrolled' class when scrolling back up
    }
  });
});
