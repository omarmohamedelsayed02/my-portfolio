// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Interactive background: bubbles on mouse move and fixed shapes
const interactiveBg = document.getElementById('interactive-bg');
const fixedShapesContainer = document.querySelector('.fixed-shapes-container');

function createBubble(x, y) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    const size = Math.random() * 20 + 5; // Smaller bubbles for better performance
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${x - size / 2}px`;
    bubble.style.top = `${y - size / 2}px`;
    interactiveBg.appendChild(bubble);

    setTimeout(() => {
        bubble.remove();
    }, 2000);
}

document.addEventListener('mousemove', (e) => {
    // Only create bubbles on desktop for performance
    if (window.innerWidth > 768) {
        createBubble(e.clientX, e.clientY);
    }
    
    // Animate fixed shapes away from the mouse
    const fixedShapes = document.querySelectorAll('.fixed-shape');
    fixedShapes.forEach(shape => {
        const rect = shape.getBoundingClientRect();
        const shapeX = rect.left + rect.width / 2;
        const shapeY = rect.top + rect.height / 2;

        const deltaX = e.clientX - shapeX;
        const deltaY = e.clientY - shapeY;

        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const maxDistance = 150; // Radius of effect

        if (distance < maxDistance) {
            const moveX = (deltaX / distance) * -50;
            const moveY = (deltaY / distance) * -50;
            shape.style.transform = `translate(${moveX}px, ${moveY}px)`;
        } else {
            shape.style.transform = `translate(var(--x), var(--y))`;
        }
    });
});


// Create initial fixed shapes with continuous movement
for (let i = 0; i < 70; i++) { // Increased number of shapes for more density
    const shape = document.createElement('div');
    shape.className = `fixed-shape`;
    shape.style.left = `${Math.random() * 100}vw`;
    shape.style.top = `${Math.random() * 100}vh`;
    shape.style.setProperty('--x', `${(Math.random() - 0.5) * 250}px`); // Larger movement range
    shape.style.setProperty('--y', `${(Math.random() - 0.5) * 250}px`); // Larger movement range
    fixedShapesContainer.appendChild(shape);
}


// "OMAR" typing animation
const typingText = document.getElementById('typing-text');
const textToType = "OMAR";
let charIndex = 0;
const typingSpeed = 200;

function typeWriter() {
    if (charIndex < textToType.length) {
        typingText.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, typingSpeed);
    } else {
        const lightningEffect = document.querySelector('.lightning-effect');
        lightningEffect.style.opacity = '1';
        // NEW: Add glitch effect after typing is complete
        typingText.classList.add('glitch');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    typingText.textContent = ''; // Clear the initial text to prevent duplication
    typeWriter();
    // NEW: Initialize Matrix Rain on DOMContentLoaded
    if (window.innerWidth > 768) { // Only on desktop
        initializeMatrixRain();
    }
});

// NEW: Matrix Rain Effect Logic
const matrixRainContainer = document.querySelector('.matrix-rain-container');
const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+-=[]{}|;:,.<>?';

function createMatrixColumn() {
    const column = document.createElement('div');
    column.className = 'matrix-column';
    column.style.left = `${Math.random() * 100}vw`;
    column.style.animationDuration = `${Math.random() * 5 + 5}s`; // 5-10 seconds
    column.style.animationDelay = `-${Math.random() * 5}s`; // Stagger start times

    const columnHeight = Math.floor(Math.random() * 20) + 10; // 10-30 characters
    for (let i = 0; i < columnHeight; i++) {
        const charSpan = document.createElement('span');
        charSpan.textContent = chars[Math.floor(Math.random() * chars.length)];
        // Store multiple random chars for animation
        for (let j = 0; j < 5; j++) {
            charSpan.setAttribute(`data-char-${j}`, chars[Math.floor(Math.random() * chars.length)]);
        }
        column.appendChild(charSpan);
    }
    matrixRainContainer.appendChild(column);

    // Remove column after it falls off screen to prevent memory leak
    column.addEventListener('animationend', () => {
        column.remove();
        createMatrixColumn(); // Create a new one
    });
}

function initializeMatrixRain() {
    // Clear any existing columns if re-initializing
    matrixRainContainer.innerHTML = ''; 
    for (let i = 0; i < 70; i++) { // Number of columns, increased for more density
        createMatrixColumn();
    }
}

// Re-initialize matrix rain on resize if it was disabled for mobile
window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && matrixRainContainer.style.display === 'none') {
        matrixRainContainer.style.display = 'block';
        initializeMatrixRain();
    } else if (window.innerWidth <= 768 && matrixRainContainer.style.display !== 'none') {
        matrixRainContainer.style.display = 'none';
    }
});


// NEW: Skills 3D Sphere Positioning
function positionSkills3D() {
    const sphere = document.getElementById('skills-3d-sphere');
    const skillItems = document.querySelectorAll('.skill-item-wrapper');
    const numItems = skillItems.length;
    const radius = sphere.clientWidth / 2; // Radius of the sphere
    const itemSize = skillItems[0].clientWidth; // Size of an individual skill item

    skillItems.forEach((item, i) => {
        // Calculate angles for spherical distribution
        const phi = Math.acos(-1 + (2 * i) / numItems); // Vertical angle
        const theta = Math.sqrt(numItems * Math.PI) * phi; // Horizontal angle

        // Calculate 3D coordinates
        const x = radius * Math.cos(theta) * Math.sin(phi);
        const y = radius * Math.sin(theta) * Math.sin(phi);
        const z = radius * Math.cos(phi);

        // Apply 3D transform
        item.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${theta * (180 / Math.PI)}deg) rotateX(${phi * (180 / Math.PI)}deg)`;
        item.style.opacity = 1; // Make visible
    });
}

document.addEventListener('DOMContentLoaded', positionSkills3D);
window.addEventListener('resize', positionSkills3D);


// My Journey section animations
const journeyLines = document.querySelectorAll('.line-animation');
const journeyObserverOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
};

const journeyObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, journeyObserverOptions);

journeyLines.forEach(line => {
    journeyObserver.observe(line);
});

// Projects section fade-in & typing animations (word by word)
const projects = document.querySelectorAll('.project-item');
const projectObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            const typingContainers = entry.target.querySelectorAll('.typing-text-container');
            typingContainers.forEach(container => {
                const paragraph = container.querySelector('p');
                // Get original text content (excluding tech tags)
                const originalTextNode = paragraph.dataset.originalTextContent;
                
                // Check if already typed to prevent re-typing on scroll
                if (!paragraph.dataset.typed) {
                    paragraph.innerHTML = ''; // Clear content
                    paragraph.dataset.typed = 'true'; // Mark as typed

                    const words = originalTextNode.split(' ');
                    words.forEach((word, wordIndex) => {
                        const wordSpan = document.createElement('span');
                        wordSpan.textContent = word + ' ';
                        wordSpan.style.opacity = 0;
                        wordSpan.style.transition = 'opacity 0.2s';
                        paragraph.appendChild(wordSpan);

                        setTimeout(() => {
                            wordSpan.style.opacity = 1;
                        }, wordIndex * 80); // Adjust delay for typing speed
                    });

                    // Append tech tags after typing animation
                    const techTags = Array.from(container.querySelectorAll('.tech-tag')); // Get all tech tags
                    techTags.forEach((tag, index) => {
                        // Remove from original position if it was there
                        if (tag.parentNode) {
                            tag.parentNode.removeChild(tag);
                        }
                        // Append to paragraph
                        paragraph.appendChild(tag);
                        // Animate in
                        setTimeout(() => {
                            tag.style.opacity = 1;
                            tag.style.transform = 'translateY(0)';
                        }, words.length * 80 + (index * 100)); // After text typing, then stagger tags
                    });

                }
            });
            // observer.unobserve(entry.target); // Keep observing if you want re-animation on re-entry
        } else {
            // Optional: Reset text and hide tech tags if element scrolls out of view
            entry.target.querySelectorAll('.typing-text-container p').forEach(p => {
                if (p.dataset.typed) {
                    p.innerHTML = p.dataset.fullOriginalHTML; // Restore full HTML including tags
                    delete p.dataset.typed;
                    // Ensure tech tags are hidden again for next animation cycle
                    p.querySelectorAll('.tech-tag').forEach(tag => {
                        tag.style.opacity = 0;
                        tag.style.transform = 'translateY(10px)';
                    });
                }
            });
        }
    });
}, { threshold: 0.3 });

projects.forEach(project => {
    // Store original text for potential reset (including tech tags for re-appending)
    project.querySelectorAll('.typing-text-container p').forEach(p => {
        p.dataset.fullOriginalHTML = p.innerHTML; // Store full HTML including tags
        // Extract only text content for typing animation
        p.dataset.originalTextContent = Array.from(p.childNodes)
                                            .filter(node => node.nodeType === Node.TEXT_NODE)
                                            .map(node => node.textContent)
                                            .join('')
                                            .trim();
        // Initially hide tech tags
        p.querySelectorAll('.tech-tag').forEach(tag => {
            tag.style.opacity = 0;
            tag.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            tag.style.transform = 'translateY(10px)'; // Set initial transform for animation
        });
    });
    projectObserver.observe(project);
});

// NEW: Testimonials section animations (applied to testimonial-card-new)
const testimonialCards = document.querySelectorAll('.testimonial-card-new'); // Changed selector
const testimonialObserverOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.2 // Trigger when 20% of the card is visible
};

const testimonialObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Stop observing once visible
        }
    });
}, testimonialObserverOptions);

testimonialCards.forEach(card => {
    testimonialObserver.observe(card);
});