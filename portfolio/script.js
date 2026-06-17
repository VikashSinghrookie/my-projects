// Initialize tsParticles
const getParticlesConfig = (isDark) => {
    return {
        fullScreen: { enable: false },
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        interactivity: {
            events: {
                onClick: { enable: true, mode: "push" },
                onHover: { enable: true, mode: "grab" },
                resize: true,
            },
            modes: {
                grab: { distance: 200, links: { opacity: isDark ? 0.8 : 0.5 } },
                push: { quantity: 4 },
            },
        },
        particles: {
            color: { value: isDark ? ["#2496ED", "#FF9900"] : ["#1d7bb8", "#cc7a00"] },
            links: {
                color: isDark ? "#2496ED" : "#1d7bb8",
                distance: 150,
                enable: true,
                opacity: isDark ? 0.3 : 0.2,
                width: 1,
            },
            move: {
                direction: "none",
                enable: true,
                outModes: { default: "bounce" },
                random: false,
                speed: 1.5,
                straight: false,
            },
            number: { density: { enable: true, area: 800 }, value: 30 },
            opacity: { value: 0.5 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 3 } },
        },
        detectRetina: true,
    };
};

let particlesContainer;

tsParticles.load("tsparticles", getParticlesConfig(true)).then((container) => {
    particlesContainer = container;
});

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const lightModeBg = document.getElementById('light-mode-bg');

themeToggle.addEventListener('click', () => {
    htmlElement.classList.toggle('dark');
    const isDark = htmlElement.classList.contains('dark');
    
    // Update Particles config
    if (particlesContainer) {
        particlesContainer.destroy();
    }
    tsParticles.load("tsparticles", getParticlesConfig(isDark)).then((container) => {
        particlesContainer = container;
    });

    // Show/hide animated blobs
    if (!isDark) {
        lightModeBg.classList.remove('opacity-0');
        lightModeBg.classList.add('opacity-100');
    } else {
        lightModeBg.classList.remove('opacity-100');
        lightModeBg.classList.add('opacity-0');
    }
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    
    // Hero Entrance
    gsap.from(".hero-content > *", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
    });

    // Section Titles
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: "top 80%",
            },
            x: -50,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.7)"
        });
    });

    // Experience Cards
    gsap.utils.toArray('.exp-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
            },
            y: 50,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.2,
            ease: "power2.out"
        });
    });

    // Project Cards
    gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
            },
            scale: 0.8,
            opacity: 0,
            duration: 0.8,
            ease: "elastic.out(1, 0.5)"
        });
    });

    // Education Items
    gsap.utils.toArray('.edu-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 85%",
            },
            x: -30,
            opacity: 0,
            duration: 0.5,
            delay: i * 0.15,
            ease: "power2.out"
        });
    });

    // Skills Matrix
    gsap.utils.toArray('.skill-category').forEach((category, i) => {
        gsap.from(category, {
            scrollTrigger: {
                trigger: category,
                start: "top 85%",
            },
            x: 50,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.2,
            ease: "power2.out"
        });
        
        // Stagger skill tags inside category
        const tags = category.querySelectorAll('.skill-tag');
        gsap.from(tags, {
            scrollTrigger: {
                trigger: category,
                start: "top 85%",
            },
            scale: 0,
            opacity: 0,
            duration: 0.4,
            stagger: 0.05,
            delay: i * 0.2 + 0.3,
            ease: "back.out(2)"
        });
    });

    // Certifications
    gsap.utils.toArray('.cert-card').forEach((cert, i) => {
        gsap.from(cert, {
            scrollTrigger: {
                trigger: ".cert-card", 
                start: "top 80%",
            },
            rotationY: 90,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.15,
            ease: "back.out(1.5)"
        });
    });
});

// Modal Logic with GSAP Physics & Screen Shake
const modalOverlay = document.getElementById('modal-overlay');
const modalContent = document.getElementById('modal-content');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');

window.openModal = function(title, htmlContent) {
    modalTitle.innerHTML = title;
    modalBody.innerHTML = htmlContent;
    
    // Extreme screen shake effect on container instead of body to preserve fixed positioning
    gsap.to(".container", {
        x: () => gsap.utils.random(-15, 15),
        y: () => gsap.utils.random(-15, 15),
        rotation: () => gsap.utils.random(-1, 1),
        duration: 0.05,
        yoyo: true,
        repeat: 7,
        onComplete: () => gsap.to(".container", {
            x: 0, 
            y: 0, 
            rotation: 0, 
            duration: 0.1,
            clearProps: "transform"
        })
    });
    
    modalOverlay.classList.remove('hidden');
    modalOverlay.classList.add('flex');
    
    // Physics Spring Animation for Modal
    gsap.fromTo(modalContent, 
        { scale: 0.5, rotationX: -60, rotationY: 20, opacity: 0, z: -500, y: -50 },
        { 
            scale: 1, 
            rotationX: 0, 
            rotationY: 0,
            opacity: 1, 
            z: 0,
            y: 0, 
            duration: 1.2, 
            ease: "elastic.out(1, 0.3)" 
        }
    );
    
    // Prevent background scrolling
    document.body.style.overflow = "hidden";
};

window.closeModal = function() {
    gsap.to(modalContent, {
        scale: 0.8,
        opacity: 0,
        y: 50,
        rotationX: 20,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
            modalOverlay.classList.add('hidden');
            modalOverlay.classList.remove('flex');
            // Restore scrolling
            document.body.style.overflow = "";
        }
    });
};

modalOverlay.addEventListener('click', (e) => {
    if(e.target === modalOverlay) closeModal();
});

document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && !modalOverlay.classList.contains('hidden')) {
        closeModal();
    }
});

// Form Submission & Confetti Rocket Launch
const contactForm = document.getElementById('contact-form');
const contactSuccess = document.getElementById('contact-success');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Fetch API logic to send form data (using Formspree as placeholder)
    fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' }
    }).then(response => {
        // Assume success for visual demonstration
        triggerSuccessAnimation();
    }).catch(error => {
        // Fallback for visual demonstration
        triggerSuccessAnimation();
    });
});

function triggerSuccessAnimation() {
    // Confetti Animation (Rocket Launch style)
    var duration = 4 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        
        confetti(Object.assign({}, defaults, { 
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#2496ED', '#FF9900', '#ffffff']
        }));
        confetti(Object.assign({}, defaults, { 
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#2496ED', '#FF9900', '#ffffff']
        }));
    }, 250);

    // Screen Shake
    gsap.to(".glass-panel", {
        y: () => gsap.utils.random(-10, 10),
        x: () => gsap.utils.random(-10, 10),
        duration: 0.05,
        yoyo: true,
        repeat: 15,
        onComplete: () => gsap.to(".glass-panel", {y: 0, x:0, duration: 0.1})
    });

    // Show Success Modal/Screen
    contactSuccess.classList.remove('hidden');
    contactSuccess.classList.add('flex');
    gsap.fromTo(contactSuccess, 
        { opacity: 0, scale: 0.8 }, 
        { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.5)" }
    );
    
    contactForm.reset();
}

// Custom JS logic for hover effects removed for performance.

// Chaos Control Panel Logic
const btnGravity = document.getElementById('btn-gravity');
const btnWarp = document.getElementById('btn-warp');
const btnHacker = document.getElementById('btn-hacker');

// 1. Zero Gravity Drop
if (btnGravity) {
    btnGravity.addEventListener('click', () => {
        const allElements = document.querySelectorAll('h1, h2, h3, p, .exp-card, .project-card, .cert-card, .skill-category, .edu-item, .section-title');
        
        gsap.to(allElements, {
            y: () => window.innerHeight + 200,
            rotation: () => gsap.utils.random(-90, 90),
            duration: 1.5,
            ease: "bounce.out",
            stagger: 0.02
        });
        
        setTimeout(() => {
            gsap.to(allElements, {
                y: 0,
                rotation: 0,
                duration: 1.5,
                ease: "elastic.out(1, 0.5)",
                stagger: 0.01
            });
        }, 4000);
    });
}

// 2. Warp Drive
if (btnWarp) {
    let isWarping = false;
    btnWarp.addEventListener('click', () => {
        if(isWarping) return;
        isWarping = true;
        
        const container = document.querySelector('.container');
        container.classList.add('warp-drive');
        
        if(particlesContainer) {
            particlesContainer.options.particles.move.speed = 30;
            particlesContainer.refresh();
        }
        
        gsap.to(container, {
            x: () => gsap.utils.random(-10, 10),
            y: () => gsap.utils.random(-10, 10),
            duration: 0.05,
            yoyo: true,
            repeat: 60 
        });
        
        setTimeout(() => {
            container.classList.remove('warp-drive');
            gsap.killTweensOf(container);
            gsap.to(container, {
                x: 0, 
                y: 0, 
                duration: 0.1, 
                clearProps: "transform"
            });
            
            if(particlesContainer) {
                particlesContainer.options.particles.move.speed = 1.5;
                particlesContainer.refresh();
            }
            isWarping = false;
        }, 3000);
    });
}

// 3. Hacker Mode
if (btnHacker) {
    let isHacking = false;
    
    function hackTextNodes(element) {
        for (let node of element.childNodes) {
            if (node.nodeType === 3 && node.nodeValue.trim() !== '') { 
                if (typeof node.originalValue === 'undefined') {
                    node.originalValue = node.nodeValue;
                }
                const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
                let newText = '';
                for(let i=0; i<node.originalValue.length; i++) {
                    if(node.originalValue[i] === ' ' || node.originalValue[i] === '\n') {
                        newText += node.originalValue[i];
                    } else {
                        newText += chars[Math.floor(Math.random() * chars.length)];
                    }
                }
                node.nodeValue = newText;
            } else if (node.nodeType === 1 && !node.classList.contains('fas') && !node.classList.contains('fab')) { 
                hackTextNodes(node);
            }
        }
    }

    function restoreTextNodes(element) {
        for (let node of element.childNodes) {
            if (node.nodeType === 3 && typeof node.originalValue !== 'undefined') {
                node.nodeValue = node.originalValue;
            } else if (node.nodeType === 1) {
                restoreTextNodes(node);
            }
        }
    }

    btnHacker.addEventListener('click', () => {
        if(isHacking) return;
        isHacking = true;
        
        const container = document.querySelector('.container');
        
        const hackInterval = setInterval(() => {
            hackTextNodes(container);
        }, 50);
        
        setTimeout(() => {
            clearInterval(hackInterval);
            restoreTextNodes(container);
            isHacking = false;
        }, 3000);
    });
}

// 4. Sonic Boom
const btnSonic = document.getElementById('btn-sonic');
if (btnSonic) {
    btnSonic.addEventListener('click', () => {
        const container = document.querySelector('.container');
        // Dramatic performant scale
        gsap.to(container, {
            scale: 1.5,
            opacity: 0,
            filter: "invert(1) blur(10px)",
            duration: 0.4,
            ease: "power4.in"
        });
        
        setTimeout(() => {
            gsap.to(container, {
                scale: 1,
                opacity: 1,
                filter: "invert(0) blur(0px)",
                duration: 1.5,
                ease: "elastic.out(1, 0.3)"
            });
            // Also trigger a massive confetti explosion
            confetti({
                particleCount: 150,
                spread: 180,
                origin: { y: 0.5 },
                colors: ['#2496ED', '#FF9900', '#ffffff'],
                zIndex: 9999
            });
        }, 500);
    });
}

// 5. Ascension Mode
const btnAscension = document.getElementById('btn-ascension');
let isAscended = false;
if(btnAscension) {
    btnAscension.addEventListener('click', () => {
        if(!isAscended) {
            document.body.classList.add('ascension-mode');
            isAscended = true;
        } else {
            document.body.classList.remove('ascension-mode');
            isAscended = false;
        }
    });
}

// 6. Neon Rave
const btnRave = document.getElementById('btn-rave');
let isRave = false;
if(btnRave) {
    btnRave.addEventListener('click', () => {
        if(!isRave) {
            document.body.classList.add('rave-mode');
            isRave = true;
        } else {
            document.body.classList.remove('rave-mode');
            isRave = false;
        }
    });
}

// 7. The Void
const btnVoid = document.getElementById('btn-void');
if(btnVoid) {
    btnVoid.addEventListener('click', () => {
        // Dramatic void suck-in effect using highly performant CSS clip-path
        document.body.style.transition = "clip-path 1.5s cubic-bezier(0.5, 0, 0.5, 1)";
        document.body.style.clipPath = "circle(0% at 50% 50%)";
        
        // Spit everything back out
        setTimeout(() => {
            document.body.style.clipPath = "circle(150% at 50% 50%)";
            // Clean up inline styles
            setTimeout(() => {
                document.body.style.transition = "";
                document.body.style.clipPath = "";
            }, 1500);
        }, 2000);
    });
}
