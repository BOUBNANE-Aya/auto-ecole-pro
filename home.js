// script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Logic
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const menuIcon = mobileMenuBtn.querySelector('i');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        
        // Toggle the icon between List (hamburger) and X (close)
        if(mobileMenu.classList.contains('hidden')){
            menuIcon.classList.remove('ph-x');
            menuIcon.classList.add('ph-list');
        } else {
            menuIcon.classList.remove('ph-list');
            menuIcon.classList.add('ph-x');
        }
    });

    // Close the mobile menu automatically when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('ph-x');
            menuIcon.classList.add('ph-list');
        });
    });

    // 2. Back to Top Button & Navbar Scroll Logic
    const backToTopBtn = document.getElementById('backToTopBtn');
    const navbar = document.querySelector('nav');
    
    window.addEventListener('scroll', () => {
        
        // Show or hide the Back to Top button
        if (window.scrollY > 300) {
            backToTopBtn.classList.remove('opacity-0', 'invisible');
            backToTopBtn.classList.add('opacity-100', 'visible');
        } else {
            backToTopBtn.classList.add('opacity-0', 'invisible');
            backToTopBtn.classList.remove('opacity-100', 'visible');
        }

        // Add shadow to Navbar when scrolling down
        if (window.scrollY > 10) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // Smooth scroll back to top when button is clicked
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});