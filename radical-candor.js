// Radical Candor Page Interactivity

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tabs functionality
    initTabs();
    
    // Initialize accordion functionality
    initAccordion();
    
    // Add smooth scrolling for anchor links
    initSmoothScrolling();
    
    // Add some entrance animations
    initAnimations();
});

/**
 * Initialize tab functionality
 */
function initTabs() {
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(content => content.classList.add('hidden'));
            
            // Add active class to clicked tab and show corresponding content
            this.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.remove('hidden');
            }
        });
    });
}

/**
 * Initialize accordion functionality
 */
function initAccordion() {
    const accordionButtons = document.querySelectorAll('.accordion-button');
    
    accordionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-accordion');
            const content = document.getElementById(targetId);
            const isActive = this.classList.contains('active');
            
            // Close all accordion items
            accordionButtons.forEach(btn => {
                btn.classList.remove('active');
                const btnContent = document.getElementById(btn.getAttribute('data-accordion'));
                if (btnContent) {
                    btnContent.classList.remove('active');
                }
            });
            
            // If this wasn't active, open it
            if (!isActive) {
                this.classList.add('active');
                if (content) {
                    content.classList.add('active');
                }
            }
        });
    });
}

/**
 * Initialize smooth scrolling for anchor links
 */
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return; // Skip empty anchors
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Initialize entrance animations
 */
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const elementsToAnimate = document.querySelectorAll('.quadrant, .cards > ul > li, .accordion-item');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        observer.observe(el);
    });
    
    // Add fadeInUp animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

/**
 * Add interactive hover effects for quadrants
 */
function addQuadrantInteractivity() {
    const quadrants = document.querySelectorAll('.quadrant');
    
    quadrants.forEach(quadrant => {
        quadrant.addEventListener('mouseenter', function() {
            // Add a subtle pulse effect
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        quadrant.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

/**
 * Add click-to-copy functionality for key concepts
 */
function addCopyFunctionality() {
    const keyPhrases = document.querySelectorAll('.quadrant h3');
    
    keyPhrases.forEach(phrase => {
        phrase.style.cursor = 'pointer';
        phrase.title = 'Click to copy';
        
        phrase.addEventListener('click', function() {
            const text = this.textContent;
            navigator.clipboard.writeText(text).then(() => {
                // Show feedback
                const originalText = this.textContent;
                this.textContent = 'Copied!';
                this.style.color = '#4CAF50';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.color = '';
                }, 1000);
            }).catch(() => {
                console.log('Copy to clipboard failed');
            });
        });
    });
}

// Initialize additional interactivity
document.addEventListener('DOMContentLoaded', function() {
    addQuadrantInteractivity();
    addCopyFunctionality();
});

/**
 * Add keyboard navigation for tabs
 */
function addKeyboardNavigation() {
    const tabs = document.querySelectorAll('.tab');
    
    tabs.forEach((tab, index) => {
        tab.addEventListener('keydown', function(e) {
            let newIndex;
            
            switch(e.key) {
                case 'ArrowLeft':
                    newIndex = index > 0 ? index - 1 : tabs.length - 1;
                    break;
                case 'ArrowRight':
                    newIndex = index < tabs.length - 1 ? index + 1 : 0;
                    break;
                case 'Home':
                    newIndex = 0;
                    break;
                case 'End':
                    newIndex = tabs.length - 1;
                    break;
                default:
                    return;
            }
            
            e.preventDefault();
            tabs[newIndex].focus();
            tabs[newIndex].click();
        });
    });
}

// Initialize keyboard navigation
document.addEventListener('DOMContentLoaded', addKeyboardNavigation);
