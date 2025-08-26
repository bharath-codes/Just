document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetSection.offsetTop - 70,
                behavior: 'smooth'
            });
        });
    });
    
    // Sticky navigation on scroll
    const nav = document.querySelector('nav');
    const navTop = nav.offsetTop;
    
    function handleScroll() {
        if (window.scrollY >= navTop) {
            document.body.classList.add('fixed-nav');
        } else {
            document.body.classList.remove('fixed-nav');
        }
        
        // Highlight active section in navigation
        const scrollPosition = window.scrollY;
        
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                document.querySelector(`nav a[href="#${sectionId}"]`).classList.add('active');
            } else {
                document.querySelector(`nav a[href="#${sectionId}"]`).classList.remove('active');
            }
        });
    }
    
    window.addEventListener('scroll', handleScroll);
    
    // Love Timer Functionality
    function updateLoveTimer() {
        const now = new Date();
        const targetTime = new Date();
        
        // Set the target time to 8:00 PM today
        targetTime.setHours(20, 0, 0, 0);
        
        // If it's already past 8:00 PM, set target to tomorrow
        if (now > targetTime) {
            targetTime.setDate(targetTime.getDate() + 1);
        }
        
        // Calculate time difference
        const diff = targetTime - now;
        
        // Calculate hours, minutes, seconds
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        // Update the timer display
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        
        // Check if it's time to show the message
        if (diff <= 0) {
            document.querySelector('.special-message').classList.add('show');
        } else {
            document.querySelector('.special-message').classList.remove('show');
        }
    }
    
    // Update the timer every second
    setInterval(updateLoveTimer, 1000);
    
    // Initial update
    updateLoveTimer();
    
    // Form submission handling
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simple form validation
            if (!name || !email || !message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // In a real application, you would send this data to a server
            // For this demo, we'll just show a success message
            alert(`Thank you for your message, ${name}! I'll get back to you soon.`);
            contactForm.reset();
        });
    }
    
    // Add active class to navigation links
    function addActiveClass() {
        navLinks.forEach(link => {
            link.classList.add('nav-link');
        });
    }
    
    addActiveClass();
    
    // Portfolio item hover effect enhancement
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.querySelector('.portfolio-overlay').style.opacity = '1';
        });
        
        item.addEventListener('mouseleave', function() {
            this.querySelector('.portfolio-overlay').style.opacity = '0';
        });
    });
    
    // Floating hearts animation
    function createFloatingHearts() {
        const container = document.querySelector('.hero');
        if (!container) return;
        
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        
        // Random position, size, and animation duration
        const size = Math.random() * 20 + 10;
        const left = Math.random() * 100;
        const animationDuration = Math.random() * 5 + 5;
        
        heart.style.left = `${left}%`;
        heart.style.fontSize = `${size}px`;
        heart.style.animationDuration = `${animationDuration}s`;
        
        container.appendChild(heart);
        
        // Remove heart after animation completes
        setTimeout(() => {
            heart.remove();
        }, animationDuration * 1000);
    }
    
    // Create floating hearts periodically
    setInterval(createFloatingHearts, 1000);
    
    // Add floating hearts style
    const heartStyle = document.createElement('style');
    heartStyle.innerHTML = `
        .floating-heart {
            position: absolute;
            bottom: -20px;
            color: #e84a5f;
            opacity: 0.7;
            animation: floatUp linear forwards;
            z-index: 1;
        }
        
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0.7;
            }
            50% {
                opacity: 0.5;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(heartStyle);
    
    // Add animation to skill bars
    function animateSkills() {
        const skillLevels = document.querySelectorAll('.skill-level');
        
        skillLevels.forEach(skill => {
            const width = skill.style.width;
            skill.style.width = '0';
            
            setTimeout(() => {
                skill.style.transition = 'width 1s ease-in-out';
                skill.style.width = width;
            }, 200);
        });
    }
    
    // Trigger skill animation when about section is in view
    const aboutSection = document.querySelector('#about');
    
    if (aboutSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkills();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(aboutSection);
    }
    
    // Add CSS class for active navigation link
    const addNavStyles = () => {
        const style = document.createElement('style');
        style.textContent = `
            nav a.active {
                color: #4a6eb5;
            }
            
            nav a.active::after {
                width: 100%;
            }
            
            .fixed-nav nav {
                position: fixed;
                top: 0;
                width: 100%;
                box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
                animation: slideDown 0.5s;
            }
            
            @keyframes slideDown {
                from {
                    transform: translateY(-100%);
                }
                to {
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    };
    
    addNavStyles();
    
    // Special time message
    function checkSpecialTime() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        
        // Check if it's 8:00 PM
        if (hours === 20 && minutes === 0) {
            const specialTimeMessage = document.querySelector('.special-time .time-answer');
            if (specialTimeMessage) {
                specialTimeMessage.innerHTML = 'It\'s 8:00 PM! <span class="highlight">I love you with all my heart!</span>';
                
                // Add a pulsing effect to the message
                specialTimeMessage.style.animation = 'pulse 2s infinite';
                
                // Add the animation style
                const pulseStyle = document.createElement('style');
                pulseStyle.innerHTML = `
                    @keyframes pulse {
                        0% { transform: scale(1); }
                        50% { transform: scale(1.05); }
                        100% { transform: scale(1); }
                    }
                `;
                document.head.appendChild(pulseStyle);
            }
        }
    }
    
    // Check special time every minute
    setInterval(checkSpecialTime, 60000);
    
    // Initial check
    checkSpecialTime();
});