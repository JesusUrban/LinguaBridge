// Student Dashboard JavaScript

class StudentDashboard {
    constructor() {
        this.currentStudent = null;
        this.studentsData = null;
        this.i18n = new StudentI18n();
        this.init();
    }

    async init() {
        await this.loadStudentsData();
        await this.i18n.init();
        this.setupEventListeners();
        this.checkLoginStatus();
        this.applyPreferredLanguage();
    }

    async loadStudentsData() {
        try {
            const response = await fetch('data/students.json');
            const data = await response.json();
            this.studentsData = data.students;
        } catch (error) {
            console.error('Error loading students data:', error);
            // Fallback data if JSON file can't be loaded
            this.studentsData = [
                {
                    id: "ST001",
                    name: "María González",
                    email: "maria.gonzalez@email.com",
                    password: "password123",
                    language: "Spanish",
                    classesTaken: 12,
                    totalClasses: 20,
                    currentLevel: "Intermediate",
                    classLink: "https://meet.google.com/abc-defg-hij",
                    googleDocLink: "https://docs.google.com/document/d/1ABC123DEF456GHI789JKL012MNO345PQR678STU901VWX234YZA567BCD890EFG",
                    lastLogin: "2024-01-15T10:30:00Z",
                    progress: 60
                }
            ];
        }
    }

    setupEventListeners() {
        // Language switcher
        const langButtons = document.querySelectorAll('.lang-btn');
        langButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.target.getAttribute('data-lang');
                this.i18n.setLanguage(lang);
                // Update active button
                document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
                const activeBtn = document.querySelector(`[data-lang="${lang}"]`);
                if (activeBtn) activeBtn.classList.add('active');
            });
        });

        // Login form submission
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Close modal
        const closeBtn = document.querySelector('.close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.closeModal();
            });
        }

        // Close modal when clicking outside
        const modal = document.getElementById('loginModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        }

        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.handleLogout();
            });
        }

        // Join class button
        const joinClassBtn = document.getElementById('joinClassBtn');
        if (joinClassBtn) {
            joinClassBtn.addEventListener('click', () => {
                this.joinClass();
            });
        }

        // Open document button
        const openDocBtn = document.getElementById('openDocBtn');
        if (openDocBtn) {
            openDocBtn.addEventListener('click', () => {
                this.openDocument();
            });
        }
    }

    checkLoginStatus() {
        const savedStudent = localStorage.getItem('currentStudent');
        if (savedStudent) {
            try {
                this.currentStudent = JSON.parse(savedStudent);
                this.showDashboard();
            } catch (error) {
                console.error('Error parsing saved student data:', error);
                this.showLoginModal();
            }
        } else {
            this.showLoginModal();
        }
    }

    showLoginModal() {
        const modal = document.getElementById('loginModal');
        if (modal) {
            modal.style.display = 'block';
        }
    }

    closeModal() {
        const modal = document.getElementById('loginModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    handleLogin() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        if (!email || !password) {
            this.showNotification(this.i18n.getText('student.notifications.fillAll'), 'error');
            return;
        }

        const student = this.studentsData.find(s => 
            s.email === email && s.password === password
        );

        if (student) {
            this.currentStudent = student;
            localStorage.setItem('currentStudent', JSON.stringify(student));
            this.closeModal();
            this.showDashboard();
            this.showNotification(this.i18n.interpolate('student.notifications.welcomeBack', { name: student.name }), 'success');
        } else {
            this.showNotification(this.i18n.getText('student.notifications.invalidCredentials'), 'error');
        }
    }

    handleLogout() {
        this.currentStudent = null;
        localStorage.removeItem('currentStudent');
        this.showLoginModal();
        this.showNotification(this.i18n.getText('student.notifications.loggedOut'), 'info');
        const paymentsSection = document.getElementById('paymentsSection');
        if (paymentsSection) paymentsSection.style.display = 'none';
    }

    showDashboard() {
        if (!this.currentStudent) return;

        // Update welcome messages
        const welcomeName = document.getElementById('welcomeName');
        const studentName = document.getElementById('studentName');
        
        if (welcomeName) welcomeName.textContent = this.currentStudent.name;
        if (studentName) studentName.textContent = `${this.i18n.getText('student.header.welcomeStatic')}, ${this.currentStudent.name}`;

        // Update progress information
        const classesTaken = document.getElementById('classesTaken');
        const totalClasses = document.getElementById('totalClasses');
        const progressFill = document.getElementById('progressFill');
        const progressPercentage = document.getElementById('progressPercentage');
        const currentLevel = document.getElementById('currentLevel');
        const firstLogin = document.getElementById('firstLogin');

        if (classesTaken) classesTaken.textContent = this.currentStudent.classesTaken;
        if (totalClasses) totalClasses.textContent = this.currentStudent.totalClasses;
        if (progressFill) progressFill.style.width = `${this.currentStudent.progress}%`;
        if (progressPercentage) progressPercentage.textContent = `${this.currentStudent.progress}%`;
        if (currentLevel) currentLevel.textContent = this.currentStudent.currentLevel;
        if (firstLogin) firstLogin.textContent = this.formatFirstLogin(this.currentStudent.lastLogin);

        // Hide login modal if it's visible
        this.closeModal();

        // Show payments section
        const paymentsSection = document.getElementById('paymentsSection');
        if (paymentsSection) paymentsSection.style.display = 'block';
    }

    formatFirstLogin(firstLoginString) {
        const firstLogin = new Date(firstLoginString);
        return firstLogin.toLocaleDateString();
    }

    joinClass() {
        if (!this.currentStudent || !this.currentStudent.classLink) {
            this.showNotification('No class link available', 'error');
            return;
        }

        // Open class link in new tab
        window.open(this.currentStudent.classLink, '_blank');
        this.showNotification('Opening class session...', 'success');
    }

    openDocument() {
        if (!this.currentStudent || !this.currentStudent.googleDocLink) {
            this.showNotification('No document link available', 'error');
            return;
        }

        // Open Google Doc in new tab
        window.open(this.currentStudent.googleDocLink, '_blank');
        this.showNotification('Opening study materials...', 'success');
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
            z-index: 10001;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            ${type === 'success' ? 'background: #28a745;' : 
              type === 'error' ? 'background: #dc3545;' : 
              'background: #17a2b8;'}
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
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
}

// Initialize the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new StudentDashboard();
});

// Add some utility functions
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
    // Any responsive adjustments can go here
});

// Lightweight i18n for the student page
class StudentI18n {
    constructor() {
        this.currentLang = 'en';
        this.translations = {};
    }

    async init() {
        try {
            const [enRes, esRes] = await Promise.all([
                fetch('i18n/en.json'),
                fetch('i18n/es.json')
            ]);
            const [en, es] = await Promise.all([enRes.json(), esRes.json()]);
            this.translations = { en, es };
            const preferred = localStorage.getItem('preferredLanguage') || 'en';
            this.setLanguage(preferred);
        } catch (e) {
            console.error('i18n load failed', e);
        }
    }

    setLanguage(lang) {
        if (!this.translations[lang]) return;
        this.currentLang = lang;
        localStorage.setItem('preferredLanguage', lang);
        this.updateContent();
        document.documentElement.lang = lang;
    }

    getText(key) {
        const keys = key.split('.');
        let value = this.translations[this.currentLang];
        for (const k of keys) {
            if (value && Object.prototype.hasOwnProperty.call(value, k)) {
                value = value[k];
            } else {
                return null; // keep existing content when missing
            }
        }
        return value;
    }

    interpolate(key, params) {
        let text = this.getText(key);
        Object.keys(params || {}).forEach(p => {
            text = text.replace(new RegExp(`\\{${p}\\}`, 'g'), params[p]);
        });
        return text;
    }

    updateContent() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = this.getText(key);
            if (translation == null) return;
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translation;
            } else {
                el.textContent = translation;
            }
        });
        const titleTranslation = this.getText('title');
        if (titleTranslation != null) {
            document.title = titleTranslation;
        }
        // Special static welcome text baseline
        const welcomeStatic = this.getText('student.header.welcomeStatic');
        const studentName = document.getElementById('studentName');
        if (studentName && studentName.textContent) {
            const name = (localStorage.getItem('currentStudent') && JSON.parse(localStorage.getItem('currentStudent')).name) || 'Student';
            studentName.textContent = `${welcomeStatic}, ${name}`;
        }
    }
}

// Apply saved language to toggle state
StudentDashboard.prototype.applyPreferredLanguage = function() {
    const saved = localStorage.getItem('preferredLanguage') || 'en';
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
    const btn = document.querySelector(`[data-lang="${saved}"]`);
    if (btn) btn.classList.add('active');
};
