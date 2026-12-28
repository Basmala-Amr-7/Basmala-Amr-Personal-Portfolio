<div align="center">

# Basmala Amr | Personal Portfolio

**Turning Ideas into Responsive Web Experiences.**

A modern, responsive personal portfolio showcasing my front-end projects, technical skills, training experiences, and learning journey.

[![Live Website](https://img.shields.io/badge/Live%20Website-Visit%20Portfolio-FF7A30?style=for-the-badge)](https://basmala-amr-personal-portfolio.vercel.app/)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-173B73?style=for-the-badge&logo=github)](https://github.com/Basmala-Amr-7/Basmala-Amr-Personal-Portfolio)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=222222)
![Font Awesome](https://img.shields.io/badge/Font%20Awesome-Icons-528DD7?style=flat-square&logo=fontawesome&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## About the Project

This is my personal portfolio website, created to introduce me as a Computer Science student at **Mansoura University** and an aspiring **Front-End Developer**. It brings my background, skills, selected projects, training experiences, community activities, and certificates together in one place.

The website is built with **HTML5, CSS3, and Vanilla JavaScript (ES6+)**. Its visual identity combines blue, orange, purple, and pink accents with a light background, readable typography, and responsive layouts.

## Live Links

- **Live Portfolio:** [basmala-amr-personal-portfolio.vercel.app](https://basmala-amr-personal-portfolio.vercel.app/)
- **Source Code:** [Basmala-Amr-Personal-Portfolio](https://github.com/Basmala-Amr-7/Basmala-Amr-Personal-Portfolio)
- **GitHub Profile:** [Basmala-Amr-7](https://github.com/Basmala-Amr-7)
- **LinkedIn:** [Basmala Amr](https://www.linkedin.com/in/basmala-amr-76aa8a37a/)

## Features

- **Responsive layout** designed for desktop, tablet, and mobile screens.
- **Hero section** with an animated professional role and clear calls to action.
- **About section** presenting my background, education, and current focus.
- **Skills section** grouping front-end technologies, web concepts, React topics, and development tools.
- **Experience timeline** highlighting my Creativa Front-End training and ITIDA Gigs participation.
- **Project gallery** with ten curated projects, technology tags, repository links, and available live demos.
- **Project filters** for All Projects, HTML & CSS, JavaScript, Training Projects, and University Projects.
- **Beyond Coding section** featuring my NASA Space Apps Mansoura volunteering experience and 7D Summit participation.
- **Learning Journey** showing my progress through front-end technologies.
- **Certificates section** displaying available certificates.
- **Contact section** with social links and a validated contact form.
- **Interactive navigation** with a mobile menu, active-section highlighting, and smooth scrolling.
- **Visual interactions** including scroll progress, back-to-top control, reveal effects, floating shapes, and hover transitions.
- **Accessibility considerations** such as semantic HTML, keyboard focus styles, descriptive labels, and reduced-motion support.

## Technologies Used

| Technology | Usage |
|---|---|
| HTML5 | Semantic page structure and content |
| CSS3 | Styling, gradients, layouts, and visual effects |
| CSS Grid & Flexbox | Responsive page and card layouts |
| Vanilla JavaScript (ES6+) | Project rendering, filtering, navigation, and interactions |
| JavaScript ES Modules | Separating project data and interaction logic |
| Font Awesome | Interface icons |
| Google Fonts | Inter and Plus Jakarta Sans typography |
| Formspree | Contact form submission endpoint |
| Vercel | Website deployment |

## Website Sections

1. **Home** – Introduction, professional headline, profile photo, and main links.
2. **About Me** – Education, background, and career direction.
3. **Technical Skills** – Skills grouped by category and learning status.
4. **Experience & Training** – Creativa Innovation Hub and ITIDA Gigs.
5. **Projects** – Curated front-end and university projects with category filters.
6. **Beyond Coding** – Volunteering and event participation.
7. **My Learning Journey** – Front-end learning path.
8. **Certificates** – Available certificates and course details.
9. **Contact** – Social profiles and contact form.

## Project Structure

```text
basmala-portfolio/
│
├── index.html
│
├── assets/
│   ├── files/
│   │   └── Basmala-Amr-CV.pdf
│   ├── icons/
│   │   └── favicon.png
│   └── images/
│       ├── profile.png
│       ├── certificates/
│       ├── community/
│       └── projects/
│
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
│
└── js/
    ├── main.js
    ├── projects.js
    └── interactions.js
```

## Run Locally

This project is a static website and does not require a build process or package installation. Because it uses JavaScript ES modules, run it through a local development server instead of opening `index.html` directly with `file://`.

### Option 1: Visual Studio Code

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Start the project using the **Live Server** extension.
4. Open the local URL provided by Live Server.

### Option 2: Python

Open a terminal in the project root and run:

```bash
python -m http.server 5500
```

Then visit:

```text
http://localhost:5500
```

## Customization

### Update Project Details

Edit the `projects` array in `js/projects.js` to update project names, descriptions, categories, technologies, screenshots, repository names, and live demo links.

Project screenshots are stored in:

```text
assets/images/projects/
```

Keep each image filename in `js/projects.js` aligned with its corresponding file in this folder.

### Update Profile and Community Images

- Profile photo: `assets/images/profile.png`
- Community images: `assets/images/community/`
- Certificates: `assets/images/certificates/`
- CV: `assets/files/Basmala-Amr-CV.pdf`

Replace an asset while keeping its filename, or update the matching path in `index.html`.

### Update Social Links and Contact Settings

The social profile URLs and contact settings are centralized in the `config` object at the top of `js/projects.js`.

Update the relevant values there when changing your GitHub, LinkedIn, Facebook, email, WhatsApp, Telegram, or CV link.

### Contact Form

The contact form uses the `formEndpoint` value in `js/projects.js` to submit messages through Formspree. To use another Formspree form, replace that value with the endpoint provided by your Formspree account and verify the form configuration before publishing.

## Deployment

The website is deployed on **Vercel** and can be redeployed from the connected GitHub repository.

To deploy your own copy:

1. Import the repository into [Vercel](https://vercel.com/).
2. Select the project repository.
3. Use the **Other** framework preset for this static HTML/CSS/JavaScript project.
4. No build command or package installation is required.
5. Deploy the project and open the generated website URL.

## Notes

- Project cards and their metadata are maintained in `js/projects.js`; they are not generated from a live GitHub API request.
- The contact form requires a valid and active Formspree endpoint to receive submissions.
- Keep the `assets` folder and its relative paths intact when deploying, otherwise images, the CV, and the favicon may not load correctly.

## Author

**Basmala Amr**  
Computer Science Student at Mansoura University | Front-End Developer

- [GitHub](https://github.com/Basmala-Amr-7)
- [LinkedIn](https://www.linkedin.com/in/basmala-amr-76aa8a37a/)
- [Portfolio](https://basmala-amr-personal-portfolio.vercel.app/)

---

<div align="center">

**Learning by Building. Improving Through Practice.**

</div>
