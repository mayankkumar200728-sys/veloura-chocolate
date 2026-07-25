// Initialize Animations
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-in-out'
    });
});

// Navbar Scroll Effect
window.onscroll = function() {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
};

// Simple Cart Logic
let count = 0;
const cartCountElement = document.querySelector('.cart-count');
const addButtons = document.querySelectorAll('.btn-quick-add');

addButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        count++;
        cartCountElement.innerText = count;
        
        // Luxury notification
        btn.innerText = "Added to Box";
        btn.style.background = "#FFFFFF";
        btn.style.color = "#0B0B0B";
        
        setTimeout(() => {
            btn.innerText = "Quick Add";
            btn.style.background = "#D4AF37";
            btn.style.color = "#0B0B0B";
        }, 2000);
    });
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    item.addEventListener('click', () => {
        const icon = item.querySelector('i');
        const answer = item.querySelector('.faq-answer');
        
        if (answer.style.display === "block") {
            answer.style.display = "none";
            icon.classList.replace('fa-minus', 'fa-plus');
        } else {
            answer.style.display = "block";
            icon.classList.replace('fa-plus', 'fa-minus');
        }
    });
});

// Smooth Scrolling for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});