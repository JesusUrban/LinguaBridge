// Internationalization (i18n) System
class I18n {
    constructor() {
        this.currentLang = 'en';
        this.translations = {};
        this.init();
    }

    async init() {
        try {
            await this.loadTranslations();
            this.updateContent();
        } catch (error) {
            console.error('Error initializing i18n:', error);
            // Still try to update content with fallback translations
            this.updateContent();
        }
    }

    async loadTranslations() {
        try {
            console.log('Loading translations...');
            
            // Load English translations
            const enResponse = await fetch('i18n/en.json');
            console.log('English response status:', enResponse.status);
            if (!enResponse.ok) {
                throw new Error(`Failed to load English translations: ${enResponse.status} ${enResponse.statusText}`);
            }
            const enData = await enResponse.json();
            console.log('English translations loaded successfully');
            
            // Load Spanish translations
            const esResponse = await fetch('i18n/es.json');
            console.log('Spanish response status:', esResponse.status);
            if (!esResponse.ok) {
                throw new Error(`Failed to load Spanish translations: ${esResponse.status} ${esResponse.statusText}`);
            }
            const esData = await esResponse.json();
            console.log('Spanish translations loaded successfully');
            
            this.translations = {
                en: enData,
                es: esData
            };
            
            console.log('All translations loaded:', this.translations);
        } catch (error) {
            console.error('Error loading translations:', error);
            // Fallback to basic translations if JSON files can't be loaded
            this.translations = {
                en: {
                    title: 'Narvaez Language School',
                    schoolName: 'Narvaez Academy',
                    nav: {
                        home: 'Home',
                        courses: 'Courses',
                        courseDetails: 'Course Details',
                        downloads: 'Downloads',
                        materials: 'Materials',
                        educationalMaterials: 'Educational Materials',
                        about: 'About',
                        teacher: 'Teacher',
                        contact: 'Contact',
                        studentLogin: 'Student Login'
                    }
                },
                es: {
                    title: 'Escuela de Idiomas Narvaez',
                    schoolName: 'Academia Narvaez',
                    nav: {
                        home: 'Inicio',
                        courses: 'Cursos',
                        courseDetails: 'Detalles del Curso',
                        downloads: 'Descargas',
                        materials: 'Materiales',
                        educationalMaterials: 'Materiales Educativos',
                        about: 'Acerca de',
                        teacher: 'Profesor',
                        contact: 'Contacto',
                        studentLogin: 'Inicio de Sesión'
                    }
                }
            };
        }
    }

    setLanguage(lang) {
        this.currentLang = lang;
        this.updateContent();
        localStorage.setItem('preferredLanguage', lang);
    }

    getText(key) {
        const keys = key.split('.');
        let value = this.translations[this.currentLang];
        
        for (const k of keys) {
            if (value && Object.prototype.hasOwnProperty.call(value, k)) {
                value = value[k];
            } else {
                return null; // Do not override existing text if translation is missing
            }
        }
        
        return value;
    }

    updateContent() {
        const elements = document.querySelectorAll('[data-i18n]');
        
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getText(key);
            
            if (translation == null) return; // keep existing content

            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else if (element.tagName === 'OPTION') {
                element.textContent = translation;
            } else {
                element.textContent = translation;
            }
        });

        // Update document title
        const titleTranslation = this.getText('title');
        if (titleTranslation != null) {
            document.title = titleTranslation;
        }
        
        // Update HTML lang attribute
        document.documentElement.lang = this.currentLang;
    }
}

// Main Application Class
class BilingualSchoolApp {
    constructor() {
        this.i18n = new I18n();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadPreferredLanguage();
        this.setupMobileNavigation();
        this.setupSmoothScrolling();
        this.setupFormHandling();
        this.setupAnimations();
        this.setupHeaderScroll();
        this.setupEmailJS();
    }

    setupEventListeners() {
        // Language switcher
        const langButtons = document.querySelectorAll('.lang-btn');
        langButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.target.getAttribute('data-lang');
                this.switchLanguage(lang);
            });
        });

        // Hero buttons
        const startLearningBtn = document.querySelector('.btn-primary');
        if (startLearningBtn) {
            startLearningBtn.addEventListener('click', () => {
                document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
            });
        }

        const learnMoreBtn = document.querySelector('.btn-secondary');
        if (learnMoreBtn) {
            learnMoreBtn.addEventListener('click', () => {
                document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
            });
        }

        // Course enrollment buttons
        const enrollButtons = document.querySelectorAll('.course-card .btn');
        enrollButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showEnrollmentModal();
            });
        });
    }

    switchLanguage(lang) {
        // Update active button
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.querySelector(`[data-lang="${lang}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        // Update content
        this.i18n.setLanguage(lang);
    }

    loadPreferredLanguage() {
        const savedLang = localStorage.getItem('preferredLanguage');
        if (savedLang && this.i18n.translations[savedLang]) {
            this.switchLanguage(savedLang);
        }
    }

    setupMobileNavigation() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');

        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            // Close mobile menu when clicking on a link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
        }
    }

    setupSmoothScrolling() {
        // Smooth scrolling for anchor links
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
    }

    setupFormHandling() {
        // Form field animations
        const formGroups = document.querySelectorAll('.form-group');
        formGroups.forEach(group => {
            const input = group.querySelector('input, textarea, select');
            const label = group.querySelector('label');
            
            if (input && label) {
                // Handle initial state
                if (input.value) {
                    label.classList.add('active');
                }

                // Handle focus events
                input.addEventListener('focus', () => {
                    label.classList.add('active');
                });

                input.addEventListener('blur', () => {
                    if (!input.value) {
                        label.classList.remove('active');
                    }
                });

                // Handle input events
                input.addEventListener('input', () => {
                    if (input.value) {
                        label.classList.add('active');
                    } else {
                        label.classList.remove('active');
                    }
                });
            }
        });
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 2rem;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            ${type === 'success' ? 'background: #27ae60;' : 
              type === 'error' ? 'background: #e74c3c;' : 
              'background: #3498db;'}
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }

    showEnrollmentModal() {
        const modal = document.createElement('div');
        modal.className = 'enrollment-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close">&times;</span>
                <h2>${this.i18n.getText('courses.enroll')}</h2>
                <p>Thank you for your interest! Our enrollment team will contact you soon.</p>
                <button class="btn btn-primary">${this.i18n.getText('contact.form.submit')}</button>
            </div>
        `;
        
        // Style the modal
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.cssText = `
            background: white;
            padding: 2rem;
            border-radius: 15px;
            text-align: center;
            max-width: 400px;
            width: 90%;
            position: relative;
            transform: scale(0.7);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(modal);
        
        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'scale(1)';
        }, 100);
        
        // Close functionality
        const closeBtn = modal.querySelector('.close');
        closeBtn.addEventListener('click', () => this.closeModal(modal));
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });
    }

    closeModal(modal) {
        const modalContent = modal.querySelector('.modal-content');
        modal.style.opacity = '0';
        modalContent.style.transform = 'scale(0.7)';
        
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    }

    setupAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('loaded');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.feature-card, .course-card, .contact-item, .stat');
        animatedElements.forEach(el => {
            el.classList.add('loading');
            observer.observe(el);
        });
    }

    setupHeaderScroll() {
        const header = document.querySelector('.header');
        let lastScrollTop = 0;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = 'none';
            }

            // Hide/show header on scroll
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }

            lastScrollTop = scrollTop;
        });
    }

    setupEmailJS() {
        const formDOM = document.querySelector('#form');
        const modalDOM = document.querySelector('#modal');
        const closeButton = document.querySelector('#btn_close-modal');

        if (!formDOM || !modalDOM || !closeButton) return;

        function openModal() {
            modalDOM.showModal();
        }

        function closeModal() {
            modalDOM.close();
        }

        function sendEmail(e) {
            e.preventDefault();
            const params = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value,
            };

            if (params.name && params.email && params.subject && params.message) {
                emailjs
                    .send('service_mh6njza', 'template_ox37jzz', params)
                    .then(() => {
                        openModal();
                        formDOM.reset();
                    })
                    .catch((error) => {
                        console.error('EmailJS Error:', error);
                        alert('Error sending message. Please try again.');
                    });
            }
        }

        formDOM.addEventListener('submit', sendEmail);
        closeButton.addEventListener('click', closeModal);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BilingualSchoolApp();
});

// Add some additional utility functions
window.addEventListener('load', () => {
    // Preload images and optimize performance
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.loading = 'lazy';
    });

    // Add loading animation to page
    document.body.classList.add('loaded');
});

// Handle window resize for responsive design
window.addEventListener('resize', () => {
    // Close mobile menu on resize
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    if (window.innerWidth > 768 && navMenu && hamburger) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});
