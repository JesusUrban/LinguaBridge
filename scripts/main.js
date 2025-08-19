// Internationalization (i18n) System
class I18n {
    constructor() {
        this.currentLang = 'en';
        this.translations = {
            en: {
                title: 'Narvaez Language School',
                schoolName: 'Narvaez Academy',
                nav: {
                    home: 'Home',
                    courses: 'Courses',
                    about: 'About',
                    teacher: 'Teacher',
                    contact: 'Contact'
                },
                hero: {
                    title: 'Learn Languages, Connect Cultures',
                    subtitle: 'Master multiple languages with our innovative bilingual education approach. Join students from around the world in an immersive learning experience.',
                    cta: {
                        primary: 'Start Learning',
                        secondary: 'Learn More'
                    }
                },
                features: {
                    title: 'Why Choose Our School?',
                    bilingual: {
                        title: 'Bilingual Immersion',
                        description: 'Learn languages through complete immersion in authentic cultural contexts.'
                    },
                    teachers: {
                        title: 'Expert Teachers',
                        description: 'Native speakers and certified educators with years of teaching experience.'
                    },
                    technology: {
                        title: 'Modern Technology',
                        description: 'Interactive learning platforms and digital resources for enhanced education.'
                    },
                    culture: {
                        title: 'Cultural Exchange',
                        description: 'Connect with students worldwide and experience diverse cultures firsthand.'
                    }
                },
                courses: {
                    title: 'Our Language Programs',
                    enroll: 'Enroll Now',
                    spanish: {
                        title: 'Spanish',
                        description: 'Master Spanish through conversation, literature, and cultural activities.',
                        feature1: 'Beginner to Advanced levels',
                        feature2: 'Conversation practice',
                        feature3: 'Cultural workshops'
                    },
                    english: {
                        title: 'English',
                        description: 'Master English through comprehensive language instruction and cultural immersion.',
                        feature1: 'All proficiency levels',
                        feature2: 'Grammar & pronunciation',
                        feature3: 'Business & academic English'
                    }
                },
                payment: {
                    title: 'Payment Methods',
                    subtitle: 'We accept various payment methods for your convenience',
                    pichincha: {
                        title: 'Banco Pichincha',
                        description: 'Traditional bank transfer through Banco Pichincha'
                    },
                    nequi: {
                        title: 'Nequi Colombia',
                        description: 'Digital wallet payments through Nequi Colombia'
                    },
                    binance: {
                        title: 'Crypto with Binance',
                        description: 'Cryptocurrency payments through Binance platform'
                    }
                },
                about: {
                    title: 'About Our School',
                    description: 'Founded with a vision to bridge cultures through language education, our bilingual school has been empowering students for over 15 years. We believe that language learning goes beyond grammar and vocabulary—it\'s about understanding people, cultures, and perspectives.',
                    stats: {
                        students: 'Students',
                        countries: 'Countries',
                        satisfaction: 'Satisfaction'
                    }
                },
                teacher: {
                    title: 'Meet Your Teacher',
                    name: 'Jesús Narváez',
                    description: 'I embody both an experienced developer and a competent English teacher, perfectly merging the realms of coding proficiency and educational enlightenment. With native Spanish fluency and high English proficiency, I bring a unique perspective to language instruction.',
                    qualifications: {
                        title: 'Education & Certifications',
                        cert1: {
                            title: 'Bachelor\'s Degree in Computer Science',
                            description: 'University of the People, California (2022 - Present). Strong foundation in computing and coding from circuit design to complex algorithms in Java, Python, and Assembly language.'
                        },
                        cert2: {
                            title: 'Full Stack Web Development',
                            description: 'Academlo Web Developer Full Stack (2024 - Present). Strong foundation in JavaScript/TypeScript, React, and Express frameworks for frontend and backend development.'
                        },
                        cert3: {
                            title: 'High School Computer Science',
                            description: 'UEIB-Rumipamba, La Joya de Los Sachas (2007-2021). Comprehensive foundation in computer science and technology.'
                        }
                    },
                    experience: {
                        title: 'Professional Experience',
                        online: {
                            title: 'Online Spanish/English Teacher',
                            description: 'Alianza America - Taught intermediate and advanced level students through virtual platforms, specializing in both Spanish and English instruction.'
                        },
                        substitute: {
                            title: 'Substitute Teacher',
                            description: 'Ceila, Lago Agrio - Replaced absent teachers, graded assignments, and managed student records through Moodle, Drive, and Ministry of Education databases.'
                        },
                        developer: {
                            title: 'Java Developer',
                            description: 'Ekaz idiomas, Guayaquil - Developed desktop applications using programming languages, both independent and integrated with office software packages.'
                        }
                    }
                },
                contact: {
                    title: 'Get In Touch',
                    address: {
                        title: 'Address',
                        text: '123 Language Street, Education City, EC 12345'
                    },
                    phone: {
                        title: 'Phone'
                    },
                    email: {
                        title: 'Email'
                    },
                    form: {
                        name: 'Full Name',
                        email: 'Email Address',
                        subject: 'Subject',
                        message: 'Message',
                        submit: 'Send Message'
                    }
                },
                footer: {
                    description: 'Empowering students to become global citizens through language education and cultural understanding.',
                    quickLinks: 'Quick Links',
                    languages: 'Languages',
                    social: 'Follow Us',
                    rights: 'All rights reserved.'
                }
            },
            es: {
                title: 'Escuela de Idiomas Narvaez',
                schoolName: 'Academia Narvaez',
                nav: {
                    home: 'Inicio',
                    courses: 'Cursos',
                    about: 'Acerca de',
                    teacher: 'Profesor',
                    contact: 'Contacto'
                },
                hero: {
                    title: 'Aprende Idiomas, Conecta Culturas',
                    subtitle: 'Domina múltiples idiomas con nuestro enfoque educativo bilingüe innovador. Únete a estudiantes de todo el mundo en una experiencia de aprendizaje inmersiva.',
                    cta: {
                        primary: 'Comenzar a Aprender',
                        secondary: 'Saber Más'
                    }
                },
                features: {
                    title: '¿Por Qué Elegir Nuestra Escuela?',
                    bilingual: {
                        title: 'Inmersión Bilingüe',
                        description: 'Aprende idiomas a través de la inmersión completa en contextos culturales auténticos.'
                    },
                    teachers: {
                        title: 'Profesores Expertos',
                        description: 'Hablantes nativos y educadores certificados con años de experiencia docente.'
                    },
                    technology: {
                        title: 'Tecnología Moderna',
                        description: 'Plataformas de aprendizaje interactivas y recursos digitales para una educación mejorada.'
                    },
                    culture: {
                        title: 'Intercambio Cultural',
                        description: 'Conéctate con estudiantes de todo el mundo y experimenta diversas culturas de primera mano.'
                    }
                },
                courses: {
                    title: 'Nuestros Programas de Idiomas',
                    enroll: 'Inscribirse Ahora',
                    spanish: {
                        title: 'Español',
                        description: 'Domina el español a través de conversación, literatura y actividades culturales.',
                        feature1: 'Niveles principiante a avanzado',
                        feature2: 'Práctica de conversación',
                        feature3: 'Talleres culturales'
                    },
                    english: {
                        title: 'Inglés',
                        description: 'Domina el inglés a través de instrucción lingüística integral e inmersión cultural.',
                        feature1: 'Todos los niveles de competencia',
                        feature2: 'Gramática y pronunciación',
                        feature3: 'Inglés de negocios y académico'
                    }
                },
                payment: {
                    title: 'Métodos de Pago',
                    subtitle: 'Aceptamos varios métodos de pago para tu conveniencia',
                    pichincha: {
                        title: 'Banco Pichincha',
                        description: 'Transferencia bancaria tradicional a través de Banco Pichincha'
                    },
                    nequi: {
                        title: 'Nequi Colombia',
                        description: 'Pagos a través de billetera digital Nequi Colombia'
                    },
                    binance: {
                        title: 'Cripto con Binance',
                        description: 'Pagos en criptomonedas a través de la plataforma Binance'
                    }
                },
                about: {
                    title: 'Acerca de Nuestra Escuela',
                    description: 'Fundada con la visión de unir culturas a través de la educación en idiomas, nuestra escuela bilingüe ha estado empoderando estudiantes durante más de 15 años. Creemos que el aprendizaje de idiomas va más allá de la gramática y el vocabulario—se trata de entender personas, culturas y perspectivas.',
                    stats: {
                        students: 'Estudiantes',
                        countries: 'Países',
                        satisfaction: 'Satisfacción'
                    }
                },
                teacher: {
                    title: 'Conoce a Tu Profesor',
                    name: 'Jesús Narváez',
                    description: 'Con amplia experiencia en educación de idiomas y pasión por el intercambio cultural, estoy dedicado a ayudar a los estudiantes a dominar el español y el inglés a través de métodos de enseñanza innovadores e instrucción personalizada.',
                    qualifications: {
                        title: 'Calificaciones y Certificaciones',
                        cert1: {
                            title: 'Certificación de Enseñanza de Idiomas',
                            description: 'Instructor de idiomas certificado con entrenamiento especializado en metodologías de educación bilingüe.'
                        },
                        cert2: {
                            title: 'Métodos Avanzados de Enseñanza',
                            description: 'Certificación avanzada en técnicas modernas de enseñanza de idiomas y estrategias de inmersión cultural.'
                        },
                        cert3: {
                            title: 'Especialista en Intercambio Cultural',
                            description: 'Entrenamiento especializado en programas de intercambio cultural y comunicación intercultural.'
                        }
                    },
                    experience: {
                        title: 'Experiencia Docente',
                        years: 'Años de Experiencia',
                        description: 'Dedicado a ayudar a los estudiantes a lograr fluidez en español e inglés a través de métodos de enseñanza probados.',
                        students: 'Estudiantes Enseñados',
                        studentsDesc: 'Guié exitosamente a cientos de estudiantes desde niveles principiantes hasta avanzados.'
                    }
                },
                contact: {
                    title: 'Ponte en Contacto',
                    address: {
                        title: 'Dirección',
                        text: '123 Calle del Idioma, Ciudad Educativa, EC 12345'
                    },
                    phone: {
                        title: 'Teléfono'
                    },
                    email: {
                        title: 'Correo'
                    },
                    form: {
                        name: 'Nombre Completo',
                        email: 'Dirección de Correo',
                        subject: 'Asunto',
                        message: 'Mensaje',
                        submit: 'Enviar Mensaje'
                    }
                },
                footer: {
                    description: 'Empoderando estudiantes para convertirse en ciudadanos globales a través de la educación en idiomas y la comprensión cultural.',
                    quickLinks: 'Enlaces Rápidos',
                    languages: 'Idiomas',
                    social: 'Síguenos',
                    rights: 'Todos los derechos reservados.'
                }
            },
            fr: {
                title: 'École de Langues Narvaez',
                schoolName: 'Académie Narvaez',
                nav: {
                    home: 'Accueil',
                    courses: 'Cours',
                    about: 'À Propos',
                    teacher: 'Professeur',
                    contact: 'Contact'
                },
                hero: {
                    title: 'Apprenez les Langues, Connectez les Cultures',
                    subtitle: 'Maîtrisez plusieurs langues avec notre approche éducative bilingue innovante. Rejoignez des étudiants du monde entier dans une expérience d\'apprentissage immersive.',
                    cta: {
                        primary: 'Commencer à Apprendre',
                        secondary: 'En Savoir Plus'
                    }
                },
                features: {
                    title: 'Pourquoi Choisir Notre École?',
                    bilingual: {
                        title: 'Immersion Bilingue',
                        description: 'Apprenez les langues grâce à une immersion complète dans des contextes culturels authentiques.'
                    },
                    teachers: {
                        title: 'Professeurs Experts',
                        description: 'Locuteurs natifs et éducateurs certifiés avec des années d\'expérience en enseignement.'
                    },
                    technology: {
                        title: 'Technologie Moderne',
                        description: 'Plateformes d\'apprentissage interactives et ressources numériques pour une éducation améliorée.'
                    },
                    culture: {
                        title: 'Échange Culturel',
                        description: 'Connectez-vous avec des étudiants du monde entier et découvrez diverses cultures de première main.'
                    }
                },
                courses: {
                    title: 'Nos Programmes de Langues',
                    enroll: 'S\'Inscrire Maintenant',
                    spanish: {
                        title: 'Espagnol',
                        description: 'Maîtrisez l\'espagnol à travers la conversation, la littérature et les activités culturelles.',
                        feature1: 'Niveaux débutant à avancé',
                        feature2: 'Pratique de conversation',
                        feature3: 'Ateliers culturels'
                    },
                    english: {
                        title: 'Anglais',
                        description: 'Maîtrisez l\'anglais grâce à un enseignement linguistique complet et une immersion culturelle.',
                        feature1: 'Tous les niveaux de compétence',
                        feature2: 'Grammaire et prononciation',
                        feature3: 'Anglais des affaires et académique'
                    }
                },
                payment: {
                    title: 'Méthodes de Paiement',
                    subtitle: 'Nous acceptons diverses méthodes de paiement pour votre commodité',
                    pichincha: {
                        title: 'Banco Pichincha',
                        description: 'Virement bancaire traditionnel via Banco Pichincha'
                    },
                    nequi: {
                        title: 'Nequi Colombie',
                        description: 'Paiements via portefeuille numérique Nequi Colombie'
                    },
                    binance: {
                        title: 'Crypto avec Binance',
                        description: 'Paiements en cryptomonnaies via la plateforme Binance'
                    }
                },
                about: {
                    title: 'À Propos de Notre École',
                    description: 'Fondée avec la vision de rapprocher les cultures à travers l\'éducation linguistique, notre école bilingue autonomise les étudiants depuis plus de 15 ans. Nous croyons que l\'apprentissage des langues va au-delà de la grammaire et du vocabulaire—il s\'agit de comprendre les personnes, les cultures et les perspectives.',
                    stats: {
                        students: 'Étudiants',
                        countries: 'Pays',
                        satisfaction: 'Satisfaction'
                    }
                },
                teacher: {
                    title: 'Rencontrez Votre Professeur',
                    name: 'Jesús Narváez',
                    description: 'Avec une vaste expérience dans l\'éducation linguistique et une passion pour l\'échange culturel, je me consacre à aider les étudiants à maîtriser l\'espagnol et l\'anglais grâce à des méthodes d\'enseignement innovantes et une instruction personnalisée.',
                    qualifications: {
                        title: 'Qualifications et Certifications',
                        cert1: {
                            title: 'Certification d\'Enseignement des Langues',
                            description: 'Instructeur de langues certifié avec une formation spécialisée dans les méthodologies d\'éducation bilingue.'
                        },
                        cert2: {
                            title: 'Méthodes d\'Enseignement Avancées',
                            description: 'Certification avancée en techniques modernes d\'enseignement des langues et stratégies d\'immersion culturelle.'
                        },
                        cert3: {
                            title: 'Spécialiste en Échange Culturel',
                            description: 'Formation spécialisée dans les programmes d\'échange culturel et la communication interculturelle.'
                        }
                    },
                    experience: {
                        title: 'Expérience d\'Enseignement',
                        years: 'Années d\'Expérience',
                        description: 'Dédié à aider les étudiants à atteindre la fluidité en espagnol et en anglais grâce à des méthodes d\'enseignement éprouvées.',
                        students: 'Étudiants Enseignés',
                        studentsDesc: 'Guidé avec succès des centaines d\'étudiants du niveau débutant au niveau avancé.'
                    }
                },
                contact: {
                    title: 'Contactez-Nous',
                    address: {
                        title: 'Adresse',
                        text: '123 Rue des Langues, Ville Éducative, EC 12345'
                    },
                    phone: {
                        title: 'Téléphone'
                    },
                    email: {
                        title: 'Email'
                    },
                    form: {
                        name: 'Nom Complet',
                        email: 'Adresse Email',
                        language: {
                            placeholder: 'Sélectionner la Langue',
                            spanish: 'Espagnol',
                            english: 'Anglais'
                        },
                        message: 'Message',
                        submit: 'Envoyer le Message'
                    }
                },
                footer: {
                    description: 'Autonomiser les étudiants pour devenir des citoyens du monde à travers l\'éducation linguistique et la compréhension culturelle.',
                    quickLinks: 'Liens Rapides',
                    languages: 'Langues',
                    social: 'Suivez-Nous',
                    rights: 'Tous droits réservés.'
                }
            }
        };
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
            if (value && value[k]) {
                value = value[k];
            } else {
                return key; // Return key if translation not found
            }
        }
        
        return value;
    }

    updateContent() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getText(key);
            
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else if (element.tagName === 'OPTION') {
                element.textContent = translation;
            } else {
                element.textContent = translation;
            }
        });

        // Update document title
        document.title = this.getText('title');
        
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
        document.querySelector(`[data-lang="${lang}"]`).classList.add('active');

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
