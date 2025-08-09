// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import javaLogo from './assets/tech_logo/java.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import cLogo from './assets/tech_logo/c.png';
 

// Experience Section Logo's
import phonixlogo from './assets/company_logo/phonixlogo.png';
import ibmLogo from './assets/company_logo/ibmlogo.png';

// Education Section Logo's
import gecdahod from './assets/education_logo/gecdahod.png';
import schoollogo from './assets/education_logo/schoollogo.png';
 

// Project Section Logo's
import AdminPanel from './assets/work_logo/Admin Panel.png';
import jwellary from './assets/work_logo/jwellary.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: phonixlogo,
      role: "Frontend Intern",
      company: "Phonix Digital Solutions",
      date: "jan 2025 - April 2025",
      desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes and prototypes from Figma into interactive, user-friendly web pages.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "Tailwind CSS",
        "Bootstrap",
        "Figma",
      ],
    },
    {
      id: 1,
      img: ibmLogo,
      role: "Data Science and Generative AI Intern",
      company: "IBM SKILL BUILD",
      date: "Feb 2024 - March 2024",
      desc: "Completed an online internship focused on Data Science and Generative AI, gaining hands-on experience with data analysis, machine learning models, and AI content generation tools.",
      skills: [
        "Data Cleaning & Preprocessing",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: gecdahod,
      school: "Government College, Dahod",
      date: "Sept 2021 - Aug 2025",
      grade: "8.06 CGPA",
      desc: "I completed my Bachelor's degree in Computer Engineering (B.E) from Government College, Dahod. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time at Government College allowed me to work on projects that applied theoretical concepts to real-world problems.",
      degree: "Bachelor of Engineering - BE (Computer Engineering)",
    },
    {
      id: 1,
      img: schoollogo,
      school: "Imperial Science School, Dhoraji",
      date: "Apr 2019 - March 2021",
      grade: "76%",
      desc: "I completed my class 12 education from Imperial Science School, Dhoraji, under the HSC board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
      degree: "HSC(XII) - PCM with Computer Science",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Admin Panel",
      description:
        "This Admin Panel was developed as part of a group project, specifically designed for eCommerce platform. It includes features like product category management, social profile setup, and image uploads — all built with a clean, modern, and responsive UI.",
      image: AdminPanel,
      tags: ["React JS", "Node.js", "MongoDB", "Express js", "Rest API"],
      github: "https://github.com/darkhit18/Admin-Panel.git",
      webapp: "https://admin-panel-v.netlify.app/",
    },
    {
      id: 1,
      title: "Jwellary",
      description:
        "A beautifully crafted jewelry website designed using Figma, featuring a modern and elegant UI/UX to showcase premium collections, product details, and a seamless shopping experience.",
      image: jwellary,
      tags: [ "HTML", "CSS", "JavaScript", "Figma"],
      github: "https://github.com/darkhit18/TASK-2-NOVANECTAR.git",
      webapp: "https://jwellaary.netlify.app/",
    },
    {
      id: 2,
      title: "Image Background Remover",
      description:
        "An efficient background removal app built with React.js and API integration. Users can upload any image, remove the background, and download the transparent version for further use.",
      image: removebgLogo,
      tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
      github: "https://github.com/darkhit18/Image-Background-Remover.git",
      webapp: "https://background-removr.netlify.app/",
    },
  ];  