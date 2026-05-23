# Sachin Singh - Frontend Developer Portfolio

A modern, responsive portfolio website built with React.js featuring a dark/light theme toggle, smooth animations, and a fully functional contact form.

## 🌟 Features

- **Dark/Light Theme**: Toggle between dark and light modes with persistent storage
- **Responsive Design**: Fully responsive layout that works on all devices
- **Smooth Navigation**: Smooth scroll navigation between sections
- **Hero Section**: Eye-catching introduction with gradient text and animations
- **About Section**: Detailed professional summary with key highlights
- **Experience Timeline**: Interactive timeline displaying professional experience
- **Skills Showcase**: Organized skills by category with hover effects
- **Projects Gallery**: Display of featured projects with technologies used
- **Contact Form**: Fully functional contact form with EmailJS integration
- **Footer**: Quick links and social media connections
- **Accessibility**: Built with accessibility best practices in mind

## 🚀 Technologies Used

- **React.js**: Frontend framework
- **React Icons**: Icon library
- **React Scroll**: Smooth scrolling navigation
- **EmailJS**: Email service for contact form
- **CSS3**: Styling with modern features and animations
- **HTML5**: Semantic markup

## 📋 Sections

1. **Navbar** - Navigation with theme toggle
2. **Hero** - Welcome section with CTA buttons
3. **About** - Professional background and highlights
4. **Experience** - Detailed work experience timeline
5. **Skills** - Technical skills organized by category
6. **Projects** - Featured projects showcase
7. **Contact** - Contact information and form
8. **Footer** - Quick links and social media

## 🔧 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Create EmailJS Account and Set Up:
   - Visit [EmailJS](https://www.emailjs.com/)
   - Sign up for a free account
   - Create an email service
   - Create an email template
   - Get your Public Key, Service ID, and Template ID

4. Update Contact Component:
   - Open `src/components/Contact.js`
   - Replace `YOUR_EMAILJS_PUBLIC_KEY` with your actual public key
   - Replace `YOUR_SERVICE_ID` with your service ID
   - Replace `YOUR_TEMPLATE_ID` with your template ID

5. Start the development server:
```bash
npm start
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📧 Email Configuration

For the contact form to work properly:

1. Set up EmailJS template with the following parameters:
   - `from_name`
   - `from_email`
   - `subject`
   - `message`
   - `to_email`

2. Emails will be sent to: `sachin.prof.dev@gmail.com`

## 🎨 Customization

### Colors
Modify the CSS custom properties in `src/index.css`:
```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #ec4899;
  /* ... other colors ... */
}
```

### Content
- Update personal information in each component
- Modify projects in `src/components/Projects.js`
- Update experience in `src/components/Experience.js`
- Edit skills in `src/components/Skills.js`

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your GitHub repo to Vercel
3. Vercel will auto-deploy on every push

### Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `build` folder to Netlify

### GitHub Pages

1. Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/portfolio"
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Add deploy scripts to `package.json`
4. Run: `npm run deploy`

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📄 License

This project is open source and available under the MIT License.

## 📞 Contact

- **Email**: sachin.prof.dev@gmail.com
- **Phone**: 7983538042
- **LinkedIn**: [Sachin Singh](https://www.linkedin.com/in/sachin-singh-6b1433204/)
- **Location**: Agra, UP 282007, India

## 🙏 Acknowledgments

- React.js community
- EmailJS for email service
- React Icons for beautiful icons
- All the amazing tools and libraries used

---

**Made with ❤️ by Sachin Singh**
