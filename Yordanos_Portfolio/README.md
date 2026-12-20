# Personal Portfolio Website: Yordanos Andualem

Individual assignment for **Internet Programming I (INSY3061)**, Department of Information Systems, Kombolcha Institute of Technology, Wollo University.

- **Student:** Yordanos Andualem
- **ID:** 2076/17
- **GitHub repository:** https://github.com/your-username/portfolio  <!-- replace with your link -->

## About the project

A responsive personal website that presents my background, skills, education, projects, achievements, career goals, and contact details. It is built with HTML5, CSS3, JavaScript, and the **Bootstrap 5** framework.

## Technologies used

| Technology | Use |
|---|---|
| HTML5 | Semantic structure (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`) |
| CSS3 | Layout with Grid and Flexbox, CSS variables for light/dark themes, media queries for responsiveness |
| JavaScript (ES6) | All interactions listed below |
| Bootstrap 5.3 (CDN) | Framework for the grid, navbar, cards, progress bars, forms, and modals. Loaded from jsDelivr, so an internet connection is needed. My own `css/style.css` customizes it. |
| Google Fonts | Bricolage Grotesque (headings) and Public Sans (text). If the fonts cannot load, the site falls back to system fonts. |

Bootstrap and Google Fonts are the only external resources.

## Features

- Sections: Home, About, Skills, Projects, Education, Achievements and goals, Contact
- Navigation bar with smooth scrolling and active-section highlighting
- Responsive Bootstrap navbar with a mobile menu and scrollspy
- Dark/light mode, remembered with `localStorage`
- Dynamic greeting based on the time of day
- Animated skill bars that fill when scrolled into view
- Project filter (All, Web, Database)
- Project details in Bootstrap modal windows
- Contact form with HTML input types and JavaScript validation (clear error messages, live character counter)
- Accessibility: skip link, labels on all inputs, `alt` text, visible keyboard focus, `aria` attributes, reduced-motion support

## Folder structure

```
Yordanos_Portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── images/yordanos.jpg
└── README.md
```

## How to run

1. Download or clone the repository.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox) while connected to the internet (Bootstrap loads from a CDN).
3. No installation or server is needed.

## Notes

- The contact form is a front-end demo. It validates the input but does not send email because there is no back end.
- Only the GitHub link above is still a placeholder.

## Testing

Checked on desktop and mobile widths using browser Developer Tools (F12). HTML validated with the W3C Markup Validator.
