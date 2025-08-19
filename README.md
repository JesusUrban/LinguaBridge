# Bilingual Language School Website

A modern, responsive website for a bilingual language school with full internationalization support in English, Spanish, and French.

## 🌟 Features

### ✨ Modern Design
- Clean, professional design with modern UI/UX principles
- Responsive layout that works on all devices
- Smooth animations and transitions
- Beautiful gradient backgrounds and visual effects

### 🌍 Multilingual Support
- Full internationalization (i18n) system
- Support for English, Spanish, and French
- Language switching with persistent preferences
- Culturally appropriate translations

### 📱 Responsive Design
- Mobile-first approach
- Optimized for tablets and desktops
- Touch-friendly navigation
- Adaptive layouts for different screen sizes

### 🎯 Interactive Elements
- Smooth scrolling navigation
- Animated elements on scroll
- Interactive forms with validation
- Modal dialogs for enrollment
- Notification system

### 🚀 Performance Optimized
- Fast loading times
- Optimized images and assets
- Efficient CSS and JavaScript
- Lazy loading for better performance

## 📁 Project Structure

```
bilingual-language-school/
├── index.html              # Main HTML file
├── styles/
│   └── main.css           # Main stylesheet
├── scripts/
│   └── main.js            # Main JavaScript file
├── i18n/                  # Internationalization files
│   ├── en.json           # English translations
│   ├── es.json           # Spanish translations
│   └── fr.json           # French translations
├── assets/
│   └── i18n/             # Additional i18n assets
└── images/               # Image assets
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (ES6+)** - Interactive functionality
- **Font Awesome** - Icons
- **Google Fonts** - Typography (Inter font family)

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- A local web server (optional, for development)

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd bilingual-language-school
   ```

2. **Open the website**
   - Simply open `index.html` in your web browser
   - Or use a local server for development:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (if you have http-server installed)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

3. **Access the website**
   - Navigate to `http://localhost:8000` (if using a server)
   - Or open `index.html` directly in your browser

## 🎨 Customization

### Adding New Languages

1. Create a new translation file in the `i18n/` directory (e.g., `de.json` for German)
2. Add the language button to the navigation in `index.html`
3. Update the JavaScript translations object in `scripts/main.js`

### Modifying Styles

The CSS is organized into logical sections:
- Base styles and typography
- Component styles (buttons, forms, cards)
- Layout sections (header, hero, features, etc.)
- Responsive design
- Animations

### Adding New Sections

1. Add the HTML structure to `index.html`
2. Add corresponding CSS styles to `styles/main.css`
3. Add any JavaScript functionality to `scripts/main.js`
4. Add translations for new content to the i18n files

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Key Features Explained

### Internationalization System
The website uses a custom i18n system built in JavaScript that:
- Loads translations from JSON files
- Supports nested translation keys
- Persists language preferences in localStorage
- Updates all content dynamically when language is changed

### Responsive Navigation
- Desktop: Full horizontal navigation with language switcher
- Mobile: Hamburger menu with collapsible navigation
- Smooth transitions and animations

### Form Handling
- Real-time validation
- Animated form labels
- Success/error notifications
- Modal dialogs for enrollment

### Animations
- Scroll-triggered animations using Intersection Observer
- Smooth hover effects
- Loading animations
- Floating icons in hero section

## 🔧 Development

### File Organization
- **HTML**: Semantic structure with data attributes for i18n
- **CSS**: Modular organization with comments for easy navigation
- **JavaScript**: Object-oriented approach with clear separation of concerns

### Code Quality
- Clean, readable code with comments
- Consistent naming conventions
- Modular architecture
- Error handling and fallbacks

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or support, please contact:
- Email: info@bilingualacademy.com
- Phone: +1 (555) 123-4567

## 🎉 Acknowledgments

- Font Awesome for icons
- Google Fonts for typography
- Modern CSS techniques and best practices
- The language learning community for inspiration

---

**Built with ❤️ for language learners worldwide**

