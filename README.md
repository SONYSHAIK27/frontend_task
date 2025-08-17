# Frontend Project - React + Vite

A complete frontend project built with React and Vite, featuring responsive components and modern UI design.

## 🚀 Features

### Task 1: Sign-Up Page
- ✅ Full Name, Email Address, and Password fields
- ✅ Form validation with error messages
- ✅ Modern, responsive design
- ✅ Loading states and user feedback

### Task 2: Navigation Bar
- ✅ Responsive navigation with Home, About, Contact links
- ✅ Mobile-friendly hamburger menu
- ✅ Active page highlighting
- ✅ Sign Up button integration

### Task 3: UserCard Component
- ✅ Displays name and email as props
- ✅ Card-style layout with hover effects
- ✅ Action buttons (View Profile, Message)
- ✅ Responsive design

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with responsive design
- **ES6+** - Modern JavaScript features

## 📁 Project Structure

```
frontend_project/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx          # Responsive navigation bar
│   │   ├── Navigation.css
│   │   ├── SignUpPage.jsx          # Sign-up form with validation
│   │   ├── SignUpPage.css
│   │   ├── UserCard.jsx            # User card component
│   │   └── UserCard.css
│   ├── App.jsx                     # Main application component
│   ├── App.css                     # App-level styles
│   ├── main.jsx                    # Application entry point
│   └── index.css                   # Global styles
├── index.html                      # HTML template
├── package.json                    # Dependencies and scripts
├── vite.config.js                  # Vite configuration
└── README.md                       # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Component Details

### Navigation Component
- **Responsive Design**: Works on both desktop and mobile
- **Mobile Menu**: Hamburger menu for small screens
- **Active States**: Highlights current page
- **Smooth Transitions**: CSS animations and hover effects

### SignUpPage Component
- **Form Validation**: Real-time validation with error messages
- **User Experience**: Loading states and success feedback
- **Accessibility**: Proper labels and form structure
- **Responsive Layout**: Adapts to different screen sizes

### UserCard Component
- **Props Interface**: Accepts `name` and `email` props
- **Visual Design**: Modern card layout with shadows
- **Interactive Elements**: Hover effects and action buttons
- **Responsive Grid**: Adapts to container width

## 📱 Responsive Design

The application is fully responsive and works on:
- **Desktop**: Full navigation with horizontal menu
- **Tablet**: Adaptive layout with touch-friendly elements
- **Mobile**: Collapsible navigation with optimized spacing

## 🔧 Customization

### Colors
The color scheme can be easily modified in the CSS files:
- Primary: `#3498db` (Blue)
- Secondary: `#2c3e50` (Dark Blue)
- Accent: `#e74c3c` (Red)
- Background: `#f5f5f5` (Light Gray)

### Styling
All components use CSS custom properties and can be easily themed by modifying the CSS files.

## 🚀 Deployment

To build for production:
```bash
npm run build
```

The built files will be in the `dist/` folder, ready for deployment to any static hosting service.

## 🤝 Contributing

Feel free to modify and extend this project:
- Add new components
- Implement additional validation rules
- Add more interactive features
- Enhance the styling and animations

## 📄 License

This project is open source and available under the MIT License.
