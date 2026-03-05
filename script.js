// Smooth scroll navigation
document.querySelectorAll('nav a, .scroll-indicator a, .hero-buttons a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }

            // Close mobile menu if open
            const navList = document.getElementById('nav-list');
            if (navList && navList.classList.contains('active')) {
                navList.classList.remove('active');
            }
        }
    });
});

// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const navList = document.getElementById('nav-list');

if (menuToggle && navList) {
    menuToggle.addEventListener('click', () => {
        navList.classList.toggle('active');
    });
}

// Scroll Transition Animations (Intersection Observer)
const revealElements = document.querySelectorAll('.reveal');

const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add 'active' class to trigger the CSS transition
            entry.target.classList.add('active');
            // Stop observing once animated
            observer.unobserve(entry.target);
        }
    });
}, {
    root: null,
    threshold: 0.15, // Trigger when 15% of the element is visible
    rootMargin: "-50px 0px" // Adds a bit of padding to the trigger point
});

revealElements.forEach(el => {
    scrollObserver.observe(el);
});

// Active Navigator Link on Scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav ul li a');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Custom Cursor Logic
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

if (cursorDot && cursorOutline) {
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Dot follows instantly
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Outline follows with a slight delay for a smooth trailing effect
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Add glowing hover effect to interactive elements
    const interactables = document.querySelectorAll('a, button, .menu-toggle, .btn, .tag, .ptag, .skill-box, .impact');

    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });
}

// --- HTML5 Audio Real Sound Effects ---
const doorSound = new Audio('door.ogg');
const laughSound = new Audio('laugh.mp3');
const howlSound = new Audio('howl.ogg');
const thunderSound = new Audio('thunder.ogg');
const wolfSound = new Audio('wolf.mp3');

// Configure volumes (adjust to preference)
doorSound.volume = 0.5;
laughSound.volume = 0.8;
howlSound.volume = 0.2; // Slightly quieter wind
howlSound.loop = true; // Howl continues in the background
thunderSound.volume = 0.9;
wolfSound.volume = 0.6;

let isAudioEnabled = false;

// Audio Toggle Button Logic
const audioToggleBtn = document.getElementById('audio-toggle');
if (audioToggleBtn) {
    audioToggleBtn.addEventListener('click', () => {
        isAudioEnabled = !isAudioEnabled;
        if (isAudioEnabled) {
            audioToggleBtn.classList.add('active');
            audioToggleBtn.innerHTML = '<i class="fas fa-volume-up"></i> <span>Sound On</span>';
            // Play initial background howl and door screeking when "opened"
            howlSound.play().catch(e => console.log("Audio play failed or file missing"));

            const doorClone = doorSound.cloneNode();
            doorClone.volume = doorSound.volume;
            doorClone.play().catch(e => console.log("Audio play failed or file missing"));
        } else {
            audioToggleBtn.classList.remove('active');
            audioToggleBtn.innerHTML = '<i class="fas fa-volume-mute"></i> <span>Enable Sound</span>';
            howlSound.pause();
        }
    });
}

// Play door screech on hover of standard interactive elements
if (interactables) {
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (isAudioEnabled) {
                // Clone to allow overlapping sounds
                const clone = doorSound.cloneNode();
                clone.volume = doorSound.volume;
                clone.play().catch(e => console.log("Audio play failed or file missing"));
            }
        });
    });
}

// Play evil laugh when hovering over projects
document.querySelectorAll('.project').forEach(project => {
    // Also ensuring glowing hover effect applies
    project.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover');
        if (isAudioEnabled) {
            const clone = laughSound.cloneNode();
            clone.volume = laughSound.volume;
            clone.play().catch(e => console.log("Audio play failed or file missing"));
        }
    });
    project.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover');
    });
});

// Play thunder crash when interacting with contact form
const contactElements = document.querySelectorAll('.contact-card, .contact-container input, .contact-container textarea, .contact-container button');
contactElements.forEach(el => {
    el.addEventListener('click', () => {
        if (isAudioEnabled && Math.random() > 0.6) { // 40% chance of thunder on contact
            const clone = thunderSound.cloneNode();
            clone.volume = thunderSound.volume;
            clone.play().catch(e => console.log("Audio play failed or file missing"));
        }
    });
});

// Play distant wolf howl when hovering over skill section tags with a small random chance
const skillTags = document.querySelectorAll('.tag, .skill-box');
skillTags.forEach(tag => {
    tag.addEventListener('mouseenter', () => {
        if (isAudioEnabled && Math.random() > 0.9) { // 10% chance of a wolf howl
            const clone = wolfSound.cloneNode();
            clone.volume = wolfSound.volume;
            clone.play().catch(e => console.log("Audio play failed or file missing"));
        }
    });
});