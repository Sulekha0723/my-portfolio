import proflangeImg from "../assets/images/proflange.jpg";
import vpsFundingImg from "../assets/images/vpsfunding.jpg";
import balanceFmsImg from "../assets/images/balancefms.jpg";
import driveShopsImg from "../assets/images/driveshops.jpg";
import hcamcImg from "../assets/images/hcamc.jpg";
import amcSolutionsImg from "../assets/images/amcsolutions.jpg";

export const profile = {
  name: "Sulekha Kumari",
  role: "Front-End Developer",
  roles: [
    "Front-End Developer",
    "Web Designer",
    "WordPress Specialist",
    "UI Developer",
  ],
  experience: "4 Years",
  experienceYears: "4",
  company: "Agilsys Software Labs Pvt Ltd",
  location: "Mohali, Punjab, India",
  email: "er.sulekha1995@gmail.com",
  phone: "+91 8102701965",
  phoneRaw: "+918102701965",
  cvUrl: `${import.meta.env.BASE_URL}Sulekha_Kumari_Resume.pdf`,
  intro:
    "Front-End Developer with 4 years of experience building responsive, user-friendly interfaces for enterprise web applications using jQuery, Bootstrap, JavaScript, CSS, Figma, and WordPress.",
  bioPrimary:
    "I am a Front-End Developer with 4 years of experience building responsive, user-friendly interfaces for enterprise web applications. Currently at Agilsys Software Labs Pvt Ltd in Mohali, Punjab, I build and maintain enterprise application UIs using jQuery, Bootstrap 4/5, JavaScript, and CSS, including complex dashboards, chat interfaces, and Chart.js visualizations.",
  bioSecondary:
    "I specialize in converting Figma designs and screenshots into clean, cross-browser, accessible interfaces and collaborating closely with designers and back-end developers. I also have working knowledge of WordPress theme customisation across 12+ client websites, along with basic knowledge of React.js.",
  socials: [], // Displayed only when verified URLs are supplied
};

// Free EmailJS configuration (https://www.emailjs.com/)
// Fill these in (or set VITE_EMAILJS_* in .env) to send emails via @emailjs/browser
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "",
};

export const stats = [
  { value: "4", label: "Years Experience" },
  { value: "Agilsys", label: "Current Company" },
  { value: "Front-End", label: "Core Specialization" },
  { value: "WordPress", label: "CMS & Themes" },
];

export const whatIdo = [
  {
    title: "Responsive Web Development",
    desc: "Developing and maintaining responsive, mobile-first web interfaces across smartphones, tablets, and desktops using HTML5, CSS3, Flexbox, CSS Grid, and Bootstrap 4/5.",
  },
  {
    title: "Design-to-Code Conversion",
    desc: "Converting Figma design mockups, wireframes, and screenshots into clean, cross-browser, WCAG-accessible web pages and enterprise UI components.",
  },
  {
    title: "WordPress Customization",
    desc: "Building and customizing WordPress themes and templates to match client branding, create gallery layouts, and ensure mobile-friendly, SEO-optimized site structures.",
  },
  {
    title: "Interactive UI Behavior",
    desc: "Implementing interactive enterprise features—discussion feeds, chat sidebars, modals, file uploads, dynamic form controls, and Chart.js visualizations—using JavaScript (ES6+) and jQuery.",
  },
  {
    title: "UI Maintenance & Component Consistency",
    desc: "Maintaining consistent styling, sidebar collapse, overflow handling, and responsive breakpoints across navigation, data tables, forms, and admin dashboards.",
  },
  {
    title: "Cross-Browser & Team Collaboration",
    desc: "Ensuring cross-browser compatibility across modern browsers while iterating closely with UI/UX designers and back-end engineers to ship updates on schedule.",
  },
];

export const skillGroups = [
  {
    category: "Languages",
    description: "Semantic markup, styling standards, and modern layout systems",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "CSS Grid",
      "Flexbox",
    ],
  },
  {
    category: "Frameworks & UI Plugins",
    description: "Responsive frameworks, DOM utilities, and UI plugins",
    skills: ["jQuery", "Bootstrap 4", "Bootstrap 5", "Chart.js", "Select2"],
  },
  {
    category: "CMS & Platforms",
    description: "WordPress development and theme/template customisation",
    skills: ["WordPress", "Theme Customisation", "Template Customisation"],
  },
  {
    category: "Design & Prototyping",
    description: "Prototyping, wireframing, and design-to-interface translation",
    skills: ["Figma", "Responsive UI", "Wireframing"],
  },
  {
    category: "Tools & Workflow",
    description: "Version control, repositories, and daily development tools",
    skills: ["Git", "GitHub", "GitLab", "VS Code"],
  },
  {
    category: "Additional Knowledge",
    description: "Supporting frontend library and accessibility standards",
    skills: ["React.js — Basic knowledge", "WCAG 2.1 AA Accessibility"],
  },
];

export const experience = [
  {
    title: "Front-End Developer",
    org: "Agilsys Software Labs Pvt Ltd",
    period: "19 Feb 2024 – Present",
    location: "Mohali, Punjab, India",
    points: [
      "Build and maintain the front-end of enterprise web applications using jQuery, Bootstrap 4, and JavaScript/CSS.",
      "AMC Cloud Solutions (HOA management platform): developed a community discussion feed with nested comments, likes, and an emoji picker; a Messenger-style chat sidebar with multiple open conversations; a violations page with severity badges and stats cards; a file upload component with dynamic file-type icons; an AI Assistant chat modal; and a QR scanning page.",
      "VPS – Vista Point Services (financial/MCA platform): built merchant dashboard and admin pages including payment history, signed contracts, contract information sidebar, syndicate roster, and monthly distribution runs.",
      "Delivered a fintech-style redesign and made dashboard pages fully responsive across breakpoints, including sidebar collapse, overflow handling, and Chart.js layout fixes.",
      "Convert Figma mockups into responsive, cross-browser UIs and iterate on feedback with designers and back-end developers.",
    ],
  },
  {
    title: "Web Designer",
    org: "Himtreasures Infotech LLP",
    period: "Jan 2023 – 15 Feb 2024",
    location: "Mohali, Punjab, India",
    points: [
      "Built and maintained responsive front-end features using HTML5, CSS3, and JavaScript across multiple client projects.",
      "Converted UI/UX designs into pixel-perfect, cross-browser-compatible web pages.",
      "Worked closely with backend and design teams to deliver features on schedule.",
      "Customized WordPress themes and templates to match client branding and design requirements.",
    ],
  },
  {
    title: "Junior Front-End Developer",
    org: "Eweb Ai Professional Pvt Ltd",
    period: "Jan 2022 – Aug 2022",
    location: "Mohali, Punjab, India",
    points: [
      "Developed and maintained 12+ WordPress websites for SMB clients, improving average SEO scores from 62 to 84 through performance best practices.",
      "Migrated Bootstrap 3 codebases to Bootstrap 5, improving WCAG 2.1 AA accessibility compliance across 4 client projects.",
      "Implemented mobile-first responsive layouts using CSS Grid and Flexbox, reducing mobile bounce rates by an average of 18%.",
      "Prototyped UI components in Figma before development, reducing revision cycles by 25% and speeding up stakeholder approvals.",
    ],
  },
];

export const education = [
  {
    title: "Bachelor of Arts (BA)",
    org: "Tarar College, Tilka Manjhi Bhagalpur University, Bihar",
    desc: "Undergraduate degree focusing on analytical research, structured documentation, critical thinking, and humanities studies.",
  },
  {
    title: "Diploma in Computer Science & Engineering",
    org: "Shivalik Group of Institutions, HSBTE",
    desc: "Technical diploma under Haryana State Board of Technical Education covering computer engineering principles, software development fundamentals, and web technologies.",
  },
  {
    title: "Intermediate (12th)",
    org: "SSV College, Kahalgaon, BSEB",
    desc: "Senior secondary education under Bihar School Examination Board.",
  },
  {
    title: "Matriculation (10th)",
    org: "Sharda Path Shala, Kahalgaon, BSEB",
    desc: "Secondary school education under Bihar School Examination Board.",
  },
];

export const projects = [
  // OFFICE PROJECTS
  {
    id: "proflange",
    title: "Proflange",
    category: "Office Projects",
    shortDesc: "Industrial manufacturing and engineering web platform showcasing precision flange and pipe fitting product catalogs.",
    contribution: "Front-end development and UI maintenance at Agilsys Software Labs Pvt Ltd. Developed responsive product catalog layouts and technical specifications tables.",
    image: proflangeImg,
    liveUrl: "https://proflange.azurewebsites.net/",
    tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
  },
  {
    id: "vps-funding",
    title: "VPS – Vista Point Services",
    category: "Office Projects",
    shortDesc: "Financial and MCA platform featuring merchant dashboards, admin pages, payment history, signed contracts, syndicate rosters, and monthly distribution runs.",
    contribution: "Delivered a fintech-style redesign at Agilsys Software Labs Pvt Ltd with responsive dashboard breakpoints, sidebar collapse, overflow handling, and Chart.js layout fixes.",
    image: vpsFundingImg,
    liveUrl: "https://vpsfunding.com/",
    tags: ["jQuery", "Bootstrap 4", "Chart.js", "JavaScript"],
  },
  {
    id: "balance-fms",
    title: "Balance FMS",
    category: "Office Projects",
    shortDesc: "Commercial facilities management system platform detailing building maintenance, work order operations, and asset management.",
    contribution: "Front-end development and UI maintenance at Agilsys Software Labs Pvt Ltd. Built facilities management dashboard screens, service hierarchies, and responsive interfaces.",
    image: balanceFmsImg,
    liveUrl: "https://balancefms.com/",
    tags: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
  },
  {
    id: "drive-shops",
    title: "DRIVE Software Apps",
    category: "Office Projects",
    shortDesc: "Automotive repair shop management software and application solutions platform detailing tools for repair centers.",
    contribution: "Front-end development and UI maintenance at Agilsys Software Labs Pvt Ltd. Created automotive shop application landing pages and feature breakdown sections.",
    image: driveShopsImg,
    liveUrl: "https://driveshops.com/repair-shop-software-apps/",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
  },
  {
    id: "hc-amc-cloud",
    title: "AMC Cloud Solutions",
    category: "Office Projects",
    shortDesc: "HOA management platform featuring community discussion feeds, Messenger-style multi-conversation chat, violations tracking, file uploads, AI Assistant modal, and QR scanning.",
    contribution: "Built nested comments, likes, emoji picker, chat sidebar, severity badges & stats cards, dynamic file-type upload UI, AI Assistant chat modal, and QR scanning page at Agilsys Software Labs.",
    image: hcamcImg,
    liveUrl: "https://hc.amccloudsolutions.com/",
    tags: ["jQuery", "Bootstrap 4", "JavaScript", "CSS3"],
  },
  {
    id: "amc-solutions",
    title: "AMC Solutions",
    category: "Office Projects",
    shortDesc: "Enterprise IT consultation and cloud transformation services platform featuring infrastructure architectures.",
    contribution: "Front-end development and UI maintenance at Agilsys Software Labs Pvt Ltd. Developed enterprise cloud transformation layouts and responsive service cards.",
    image: amcSolutionsImg,
    liveUrl: "https://amcsolutions-ftate7fbahhnbub8.eastus2-01.azurewebsites.net/",
    tags: ["HTML5", "CSS3", "JavaScript", "Enterprise UI"],
  },

  // WORDPRESS PROJECTS
  {
    id: "webistor-detox",
    title: "Webistor Detox",
    category: "WordPress",
    shortDesc: "Designed and customized a detox/rehabilitation-services website with a clean, trust-building layout and mobile-friendly structure.",
    contribution: "Designed and customized the WordPress site structure, focusing on a clean, trust-building layout and mobile-friendly page structure.",
    image: null,
    liveUrl: "https://webistormagency.com/detox",
    tags: ["WordPress", "Theme Customization", "HTML5", "CSS3"],
  },
  {
    id: "mpi-serves",
    title: "MPI Serves",
    category: "WordPress",
    shortDesc: "Created responsive WordPress layouts and customized theme styling to match brand guidelines.",
    contribution: "Designed and customized the WordPress website for MPI Serves, building responsive page layouts and custom theme styling to match brand guidelines.",
    image: null,
    liveUrl: "https://mpiserves.com/",
    tags: ["WordPress", "Theme Customization", "CSS3", "Responsive Design"],
  },
  {
    id: "canyon-creek-art",
    title: "Canyon Creek Art",
    category: "WordPress",
    shortDesc: "Designed a responsive, gallery-style WordPress website to showcase artwork.",
    contribution: "Designed a WordPress site for an art business, creating a gallery-style layout to showcase artwork with a responsive, visually engaging design.",
    image: null,
    liveUrl: "https://canyoncreekart.com/",
    tags: ["WordPress", "Gallery Layout", "CSS3", "HTML5"],
  },
  {
    id: "ilovupdates",
    title: "iLovUpdates",
    category: "WordPress",
    shortDesc: "Designed and customized a WordPress page with clear typography and responsive layouts.",
    contribution: "Designed and customized a WordPress page, focusing on clean layout, typography, and responsive design.",
    image: null,
    liveUrl: "https://ilovupdates.com/adam",
    tags: ["WordPress", "Page Customization", "CSS3", "Typography"],
  },
  {
    id: "franchise-filming",
    title: "Franchise Filming",
    category: "WordPress",
    shortDesc: "Designed a responsive WordPress website with a media-focused layout showcasing video-production services and portfolio content.",
    contribution: "Designed the WordPress website for a franchise video-production company, building a responsive, media-forward layout to showcase services and portfolio content.",
    image: null,
    liveUrl: "https://franchisefilming.com/",
    tags: ["WordPress", "Media Layout", "Responsive Design", "CSS3"],
  },
  {
    id: "greerwalker",
    title: "GreerWalker",
    category: "WordPress",
    shortDesc: "Designed and customized a professional WordPress website for an accounting and business advisory firm.",
    contribution: "Designed and customized the WordPress website for GreerWalker, an accounting and business advisory firm, with a professional, responsive layout and brand-consistent styling.",
    image: null,
    liveUrl: "https://greerwalker.com/",
    tags: ["WordPress", "Theme Customization", "Responsive Layout", "CSS3"],
  },
  {
    id: "guhroo",
    title: "Guhroo",
    category: "WordPress",
    shortDesc: "Designed and customized a modern WordPress website with responsive layouts and consistent brand styling.",
    contribution: "Designed and customized the WordPress website for Guhroo, focusing on a modern, responsive layout and consistent brand styling.",
    image: null,
    liveUrl: "https://guhroo.co/",
    tags: ["WordPress", "Responsive Design", "CSS3", "Branding"],
  },
  {
    id: "spectrum-employee-services",
    title: "Spectrum Employee Services",
    category: "WordPress",
    shortDesc: "Designed a clean, responsive WordPress website for an employee-services/staffing company.",
    contribution: "Designed the WordPress website for Spectrum Employee Services, an employee-services/staffing company, with a clean, responsive, and accessible layout.",
    image: null,
    liveUrl: "https://spectrumemployeeservices.com/",
    tags: ["WordPress", "Responsive Layout", "Accessibility", "CSS3"],
  },
];
