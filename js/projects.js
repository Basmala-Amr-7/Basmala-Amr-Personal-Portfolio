export const config = {
  github: 'https://github.com/Basmala-Amr-7',
  linkedin: 'https://www.linkedin.com/in/basmala-amr-76aa8a37a/',
  facebook: 'https://www.facebook.com/profile.php?id=61572581675253',
  email: 'basmala.amr20212021@gmail.com',    
  whatsapp: '201093086850',
  formEndpoint: 'https://formspree.io/f/xkjbkdkv',
  telegram: 'b_25_7_2007', 
  cv: 'assets/files/Basmala-Amr-CV.pdf'
};
export const username = 'Basmala-Amr-7';

const p = (title, image, category, tags, tech, description, features = [], demo = '') =>
  ({ title, image, category, tags, tech: tech.split(', '), description, features, demo, repo: '' });
// repo: set the exact repository name, e.g. projects[0].repo = 'my-repo'
const T = 'Creativa Training Project', H = 'HTML & CSS Project', J = 'JavaScript Project';

export const projects = [
  p('Gaussian | Gauss-Jordan', 'gaussian', 'University Project', ['university','js'], 'HTML5, CSS3, JavaScript', 'An interactive solver for linear systems of equations, built as a university assignment for the Linear Algebra course.'),
  p('Sweet, Savory & Beverages', 'sweet-savory', J, ['js'], 'HTML5, CSS3, Vanilla JavaScript, Font Awesome, Google Fonts', 'An interactive recipe website featuring Arabic desserts, savory dishes and beverages.', ['Responsive multi-page site','Dedicated food categories','Login/logout interaction','Animated login panel','Navigation that changes with login status','Hover effects and transitions'], 'https://lnkd.in/e43jTHxq'),
  p('Share Your Travels', 'share-travels', H, ['html'], 'HTML5, CSS3, CSS Grid, Flexbox', 'A responsive travel website focused on structured layouts, galleries, sidebars and visual organization.', ['Multi-column layout','Travel photo gallery','Related photos section','Organized sidebars','Footer with social links and contact form interface'], 'https://lnkd.in/ecE9fTc5'),
  p('About Me – Personal Profile Page', 'about-me', H, ['html'], 'HTML5, CSS3, Flexbox', 'A simple profile page introducing my background, interests and journey as a Front-End Developer.', [], 'https://lnkd.in/esDdbZtr'),
  p('Task Session 18 – Personal Portfolio', 'session-18', T, ['training'], 'HTML5, CSS3, Bootstrap, Font Awesome, MDBootstrap', 'A portfolio showcasing my background, skills, projects and journey.'),
  p('Task Session 20 – Madrasty School Clinic', 'madrasty', T, ['training'], 'HTML5, CSS3, Tailwind CSS, Flowbite', 'A responsive school clinic website showcasing school healthcare services.', ['First Aid','Health Education','Dental Health','Student Insurance','Doctors']),
  p('Currency Converter', 'currency', J, ['js'], 'HTML5, CSS3, JavaScript', 'A responsive converter that calculates currency conversions using predefined exchange rates.', ['Currency selection','User input handling','Conversion calculations','Responsive interface','Animated background'], 'https://lnkd.in/emN2vk4r'),
  p('Clipboard Landing Page', 'clipboard', H, ['html'], 'HTML5, CSS3, Flexbox, Media Queries', 'A responsive landing page recreated from a design challenge, focused on layout and typography.', [], 'https://lnkd.in/ehvXK-Gq'),
  p('Task Session 8 – Landing Page', 'session-8', T, ['training','html'], 'HTML5, CSS3', 'A landing page built during the Creativa program.', ['Navigation bar','Hero section','Call-to-action links','Image gallery']),
  p('Task Session 10 – 57357 Hospital', '57357', T, ['training','html'], 'HTML5, CSS3', 'A hospital landing page inspired by 57357 Children’s Cancer Hospital.', ['Navigation bar','Hero section','Treatment section','Image cards','Contact form','Newsletter section'])
];

const links = [
  ['Gaussian-Gauss-Jordan', 'https://basmala-amr-7.github.io/Gaussian-Gauss-Jordan/'],
  ['Sweet-Savory-Beverages', 'https://sweet-savory-beverages.vercel.app'],
  ['Share-Your-Travels', 'https://share-your-travels.vercel.app'],
  ['About-Me', 'https://bamala-amr-elsayed.vercel.app'],
  ['Personal-Portfolio', 'https://personal-portfolio-three-psi-81.vercel.app/'],
  ['Madrasty-School-Clinic-', 'https://madrasty-school-clinic-weld.vercel.app'],
  ['Currency-Converter', 'https://currency-converter-eosin-eight-24.vercel.app'],
  ['Clipboard-Landing-Page', 'https://clipboard-landing-page-nine-ebon.vercel.app'],
  ['task_session_8', 'https://tasksession8.vercel.app'],
  ['57357-Hospital-Landing-Page', 'https://57357-hospital-landing-page.vercel.app']
];
links.forEach(([repo, demo], i) => Object.assign(projects[i], { repo, demo }));
