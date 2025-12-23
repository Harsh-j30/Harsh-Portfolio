// script.js
console.log("Portfolio JavaScript is connected!");

document.addEventListener('DOMContentLoaded', () => {

    /* SKILLS PROGRESS BAR ANIMATION */
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar .progress');
        progressBars.forEach(bar => {
            const progressValue = bar.getAttribute('data-progress');
            if (progressValue) {
                bar.style.width = progressValue + '%';
            }
        });
    }
    animateProgressBars();


    /*   SMOOTH SCROLLING FOR NAV LINKS */
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const targetId = link.getAttribute('href')?.substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });


    /* DARK / LIGHT MODE TOGGLE */
    const themeToggle = document.createElement('button');
    themeToggle.className = 'theme-toggle';
    document.body.appendChild(themeToggle);

    function enableDarkMode() {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'dark');
    }

    function disableDarkMode() {
        document.body.classList.remove('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'light');
    }

    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    savedTheme === 'dark' ? enableDarkMode() : disableDarkMode();

    themeToggle.addEventListener('click', () => {
        document.body.classList.contains('dark-mode')
            ? disableDarkMode()
            : enableDarkMode();
    });


    /*  AUTO-TYPING EFFECT*/
    const autoTypeTextElement = document.getElementById('auto-type-text');

    if (autoTypeTextElement) {
        const phrases = [
            "Web Developer.",
            "Full-Stack Developer.",
            "Problem Solver.",
            "DevOps Enthusiast."
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                autoTypeTextElement.textContent = currentPhrase.substring(0, charIndex--);
                if (charIndex < 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    setTimeout(typeEffect, 800);
                } else {
                    setTimeout(typeEffect, 50);
                }
            } else {
                autoTypeTextElement.textContent = currentPhrase.substring(0, ++charIndex);
                if (charIndex === currentPhrase.length) {
                    isDeleting = true;
                    setTimeout(typeEffect, 1500);
                } else {
                    setTimeout(typeEffect, 100);
                }
            }
        }
        typeEffect();
    }


    /*   PROJECT READ MORE */
    document.querySelectorAll('.project-card .read-toggle').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            const paragraph = btn.closest('.read-more');
            if (!paragraph) return;

            paragraph.classList.toggle('expanded');
            btn.textContent = paragraph.classList.contains('expanded')
                ? 'Read less'
                : 'Read more';
        });
    });


    /* CERTIFICATE READ MORE */
    document.querySelectorAll('.read-more-certificate-link').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const container = link.closest('.certificate-description');
            if (!container) return;

            container.classList.toggle('expanded');
            link.textContent = container.classList.contains('expanded')
                ? 'Read Less'
                : 'Read More';
        });
    });

});

   
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});

