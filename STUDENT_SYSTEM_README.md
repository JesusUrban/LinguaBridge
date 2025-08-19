# Student Login System - LinguaBridge Language School

## Overview
This system provides a complete student dashboard where students can log in, view their progress, join classes, and access study materials.

## Features

### 1. Student Login Button
- Located in the top-right corner of the main page
- Click to access the student dashboard
- Responsive design that adapts to mobile devices

### 2. Student Dashboard
- **Welcome Section**: Personalized greeting with student's name
- **Progress Overview**: Shows classes completed, current level, and last login
- **Quick Actions**: 
  - Join Class button (opens Google Meet link)
  - Study Materials button (opens Google Doc)
- **Recent Activity**: Displays recent learning activities

### 3. Authentication System
- Email and password-based login
- Session persistence using localStorage
- Secure logout functionality

## How to Use

### For Students:
1. **Access**: Click the "Student Login" button in the top-right corner of the main page
2. **Login**: Use your email and password (see sample credentials below)
3. **Dashboard**: View your progress, classes taken, and current level
4. **Join Class**: Click "Enter Class" to join your scheduled session
5. **Study Materials**: Click "Open Document" to access your shared Google Doc
6. **Logout**: Click the logout button when finished

### Sample Student Credentials:
- **Email**: maria.gonzalez@email.com | **Password**: password123
- **Email**: john.smith@email.com | **Password**: password123
- **Email**: carlos.rodriguez@email.com | **Password**: password123
- **Email**: emma.wilson@email.com | **Password**: password123

## File Structure

```
├── data/
│   └── students.json          # Student data and credentials
├── student.html               # Student dashboard page
├── styles/
│   └── student.css            # Dashboard styling
├── scripts/
│   └── student.js             # Dashboard functionality
└── index.html                 # Main page with login button
```

## Student Data Structure

Each student record contains:
- **Personal Info**: ID, name, email, password
- **Progress**: Classes taken, total classes, current level
- **Links**: Google Meet class link, Google Doc study materials
- **Timestamps**: Last login, progress percentage

## Customization

### Adding New Students:
1. Edit `data/students.json`
2. Add new student object with required fields
3. Set appropriate class links and Google Doc URLs

### Modifying Dashboard:
1. Edit `student.html` for layout changes
2. Modify `styles/student.css` for styling
3. Update `scripts/student.js` for functionality

### Changing Links:
- Update `classLink` for new meeting platforms
- Modify `googleDocLink` for different document types
- Add new action buttons as needed

## Security Notes

- **Current Implementation**: Uses simple email/password authentication
- **Production Use**: Consider implementing proper authentication (JWT, OAuth, etc.)
- **Data Protection**: Ensure student data is properly secured in production

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile and tablet devices
- Requires JavaScript enabled

## Future Enhancements

- Teacher dashboard for managing students
- Progress tracking and analytics
- Assignment submission system
- Real-time notifications
- Multi-language support for dashboard
- Integration with learning management systems

