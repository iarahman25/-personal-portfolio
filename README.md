# Personal Portfolio Website

A responsive and interactive personal portfolio website built with **React.js**, **Vite**, and **CSS**. This project showcases skills, projects, and provides a contact form for visitors.

## 🚀 Live Demo

[View Live Website](https://your-vercel-or-netlify-link.vercel.app) _(Replace with your deployed link)_

## 📋 Features

### Required Sections
- **Navbar** — Responsive navigation with smooth scrolling and active section highlighting
- **Home / Hero** — Name, professional title, introduction, profile picture, Download CV and View Projects buttons
- **About Me** — Description, educational background, career goals, and profile information
- **Skills** — Technical skills displayed as progress bars using `.map()` from a data array
- **Projects** — 4+ project cards with images, descriptions, technologies, Live Demo and GitHub buttons (rendered via `.map()`)
- **Contact** — Contact form with Name, Email, Subject, Message fields; React state management; form validation; success message on submit
- **Footer** — Name, social media links, copyright message

### Additional Features (3 of 5)
1. **Dark/Light Mode** — Theme toggle with `localStorage` persistence
2. **Project Filtering** — Filter projects by technology (React, JavaScript, CSS, etc.)
3. **Mobile Responsive** — Works on mobile, tablet, and desktop
4. **Scroll to Top** — Floating button that appears after scrolling
5. **Dynamic Navbar** — Active link highlights based on scroll position

## 🛠 Tech Stack

- **React.js** (v19) — Functional components + hooks
- **Vite** — Build tool and dev server
- **lucide-react** — Icons
- **CSS** — Component-level styling with CSS variables for theming

## 📁 Project Structure

```
src/
├── main.jsx              # React entry point
├── App.jsx               # Main app orchestrator
├── index.css             # Global CSS variables + styles
├── App.css
├── data/
│   ├── projectsData.js   # Array of project objects
│   └── skillsData.js     # Array of skill objects
├── context/
│   └── ThemeContext.jsx  # Dark/Light mode provider
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx/css    # Responsive nav + scroll highlighting
│   │   ├── Footer.jsx/css    # Social links + copyright
│   │   └── ScrollToTop.jsx/css
│   ├── sections/
│   │   ├── Hero.jsx/css      # Hero section with CTAs
│   │   ├── About.jsx/css     # About me content
│   │   ├── Skills.jsx/css    # Skills progress bars
│   │   ├── Projects.jsx/css  # Project cards + filtering
│   │   └── Contact.jsx/css   # Contact form with validation
│   └── ui/
│       ├── ProjectCard.jsx/css
│       └── SkillCard.jsx/css
public/
├── profile.svg           # Replace with your profile picture
└── cv.txt                # Replace with your CV file
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The development server will start at `http://localhost:5173`.

## 📝 Customization

### Replace Placeholder Content

1. **Profile Picture**: Replace `public/profile.svg` with your own image (e.g., `profile.jpg` or `profile.png`), then update the `src` in `src/components/sections/Hero.jsx`.

2. **CV**: Replace `public/cv.txt` with your actual CV file, then update the `href` in `src/components/sections/Hero.jsx`.

3. **Personal Info**: Update text content in:
   - `src/components/sections/Hero.jsx` — Name, title, introduction
   - `src/components/sections/About.jsx` — Bio, education, goals, profile info
   - `src/components/sections/Footer.jsx` — Your name, social links
   - `src/data/projectsData.js` — Your real projects
   - `src/data/skillsData.js` — Your actual skills

4. **Social Links**: Update the `href` attributes in `src/components/layout/Footer.jsx` with your actual GitHub, LinkedIn, and Facebook URLs.

5. **Project Links**: Replace the placeholder `example.com` URLs in `src/data/projectsData.js` with your real live demo and GitHub repository links.

## 🎨 Theming

The app uses CSS custom properties (variables) defined in `src/index.css`. The dark mode toggle adds a `.dark` class to `<html>`, which swaps the color variables automatically. Theme preference is saved to `localStorage` and persists across page reloads.

## 📦 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com) and import your repository
3. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Click Deploy

### Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com) and connect your repository
3. Configure build settings:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
4. Click Deploy Site

## 🧪 Testing Checklist

- [ ] Navbar links scroll to correct sections
- [ ] Active nav link highlights on scroll
- [ ] Dark/Light mode toggle works and persists
- [ ] Mobile hamburger menu opens/closes
- [ ] Hero section displays correctly with profile image
- [ ] Download CV button works
- [ ] About section content is readable
- [ ] Skills render from data array using `.map()`
- [ ] Projects render from data array using `.map()`
- [ ] Project filtering by technology works
- [ ] Contact form validates required fields
- [ ] Contact form shows success message on valid submit
- [ ] Scroll to Top button appears after scrolling
- [ ] Site looks good on mobile, tablet, and desktop
- [ ] No console errors

## 📄 License

MIT License

## 👤 Author

**Abdur Rahman** — Full Stack Developer

GitHub: [@iarahman25](https://github.com/iarahman25)
LinkedIn: [Abdur Rahman](https://linkedin.com/in/abdurrahmanfullstack)