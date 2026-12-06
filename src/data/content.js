// All the text on the site lives here. Edit this file to change content.

export const profile = {
  name: "Vishal Khimsuriya",
  first: "Vishal",
  role: "Full Stack Developer",
  stack: "MERN · Gujarat",
  year: 2026,
  location: "Gujarat, India",
  intro: "I build fast, clean web apps that people actually use.",
  about:
    "I’m a B.Tech student who loves turning ideas into working products. I build complete MERN applications, from secure authentication and payments to maps and dashboards, and deploy them for real users. Right now I’m interning as a full stack developer and exploring AI and ML integrations.",
};

export const links = {
  email: "vishal.j.khim@gmail.com",
  github: "https://github.com/Vish00005",
  linkedin: "https://www.linkedin.com/in/vishal-khimsuriya-06075239b/",
};

export const nav = [
  { label: "About", id: "about" },
  { label: "Work", id: "work" },
  { label: "Experience", id: "exp" },
  { label: "Contact", id: "contact" },
];

export const marquee = [
  "React",
  "Node.js",
  "MongoDB",
  "Express",
  "Python",
  "Java",
  "MySQL",
  "JWT",
  "Razorpay",
];

export const stats = [
  { n: 8.52, d: 2, label: "CGPA" },
  { n: 1, d: 0, label: "Internships" },
  { n: 6, d: 0, label: "Deployed MERN apps" },
  { n: 2, d: 0, label: "Hackathon finals" },
];

export const services = [
  {
    title: "Full-stack web apps",
    text: "React frontends with Node and Express backends, built responsive and ready to deploy.",
  },
  {
    title: "APIs & authentication",
    text: "REST APIs, JWT auth, role-based access control and payment gateway integration.",
  },
  {
    title: "AI & ML features",
    text: "Python-based models and smart features, like interview analysis and NLP, wired into web products.",
  },
];

// `slug` is also the screenshot file name: src/assets/projects/<slug>.png (or .jpg/.webp)
export const projects = [
  {
    slug: "pos-cafe",
    image:
      "https://res.cloudinary.com/ddglanrrg/image/upload/v1776086272/Screenshot_2026-04-13_at_6.47.00_PM_ttn1vb.png",
    tag: "01 — MERN + PAYMENTS",
    title: "POS Cafe",
    summary:
      "A point-of-sale system for cafes with fast billing and staff permissions.",
    points: [
      "Razorpay payment integration",
      "Role-based access control",
      "Deployed on Vercel and Render",
    ],
    stack: ["React", "Node", "MongoDB", "Razorpay"],
    live: "https://pos-cafe-mocha.vercel.app",
    repo: "https://github.com/Vish00005/POS-Cafe.git",
  },
  {
    slug: "https://res.cloudinary.com/ddglanrrg/image/upload/v1793271474/logoparlor_phz69p.png",
    image:
      "https://res.cloudinary.com/ddglanrrg/image/upload/v1774801292/project3_x4etrd.png",
    tag: "02 furniture — MERN",
    title: "Delta Institute",
    summary:
      "A tuition management system that replaces paperwork with one dashboard.",
    points: [
      "Student, batch and fee management",
      "Secure JWT authentication",
      "Deployed on Vercel and Render",
    ],
    stack: ["MongoDB", "Express", "React", "Node"],
    live: "https://tution-management-chi.vercel.app",
    repo: "https://github.com/Vish00005/Tution-Management.git",
  },
  {
    slug: "core-inventory",
    image:
      "https://res.cloudinary.com/ddglanrrg/image/upload/v1775137350/Screenshot_2026-04-02_at_7.11.29_PM_agy9wp.png",
    tag: "03 — MERN + ANALYTICS",
    title: "Core Inventory",
    summary:
      "A full-stack MERN inventory management system with role-based access and interactive analytics.",
    points: [
      "Role-based access for admins and managers",
      "Interactive inventory trend charts with Chart.js",
      "Scalable stock operations and tracking",
    ],
    stack: ["MongoDB", "Express", "React", "Node", "Chart.js"],
    live: "https://core-inventory-six.vercel.app/login",
    repo: "https://github.com/Vish00005/core-Inventory",
  },
];

export const moreProjects = [
  {
    title: "AI Mock Interview Analyzer",
    text: "Adaptive mock interviews with performance analysis and feedback.",
    stack: ["AI", "Python"],
  },
];

export const experience = [
  {
    title: "AI & ML Intern",
    sub: "CodTech IT Solutions",
    meta: "May – Jun 2026",
  },
  { title: "CodeFest 2026", sub: "Finalist, Top 10", meta: "Hackathon" },
  {
    title: "Odoo x Indus University Hackathon",
    sub: "Finalist, Top 100",
    meta: "Hackathon",
  },
  {
    title: "Full Stack Web Development",
    sub: "Apna College · Certification",
    meta: "Certificate",
  },
  {
    title: "B.Tech Computer Engineering",
    sub: "G H Patel College of Engineering & Technology, CVM University",
    meta: "2023 – 2027",
  },
];

export const skills = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "JavaScript",
  "Python",
  "Java",
  "C",
  "JWT",
  "Bootstrap",
  "Material UI",
  "Tailwind",
  "REST APIs",
  "Razorpay",
  "Google Maps API",
  "Git",
  "Github",
];

export const topics = [
  { value: "Job opportunity", label: "Job" },
  { value: "Freelance project", label: "Freelance" },
  { value: "Collaboration", label: "Collaboration" },
  { value: "Just saying hi", label: "Say hi" },
];
