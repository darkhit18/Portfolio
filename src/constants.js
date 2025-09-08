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
import Airbnb from './assets/work_logo/Airbnb.png';
import adminpanel from './assets/work_logo/adminpanel.png';
import Todolist from './assets/work_logo/Todo-list.png';
import { list } from 'postcss';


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
      title: "Airbnb",
      description:
        "This Airbnb homes project is a comprehensive web application that allows users to browse, see, and book accommodations. It features user authentication, property listings with detailed information, and a responsive design for optimal viewing on various devices.",
      image: Airbnb,
      tags: ["React JS", "Node.js", "MongoDB", "mongoose" , "Express js", "Rest API"],
      github: "https://github.com/darkhit18/StayHome-Mern-Stack.git",
      webapp: "https://stayhome-mern-stack.onrender.com/",
    },
    {
      id: 1,
      title: "Admin-Panel",
      description:
        "An admin panel project that provides a user-friendly interface for managing and monitoring various aspects of a system or application. It includes features such as user management, data visualization, and reporting tools to facilitate efficient administration and decision-making.",
      image: adminpanel,
      tags: [ "React JS", "API", "Express js", "mongoose", "Tailwind css", "Javascript"],
      github: "https://github.com/darkhit18/Admin-Panel.git",
      webapp: "https://admin-panel-hzic.vercel.app/",
    },
    {
      id: 2,
      title: "TODO-APP",
      description:
        " A simple and user-friendly TODO application that allows users to add, edit, and delete tasks, helping them stay organized and manage their daily activities efficiently.",
      image: Todolist,
      tags: ["React JS", "API", "Express js", "mongoose", "Tailwind css", "Javascript"],
      github: "https://github.com/darkhit18/TODO-APP.git",
      webapp: "https://todo-app-five-jet-11.vercel.app/",
    },
  ];  
