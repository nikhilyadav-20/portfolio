import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  Wisely,
  Infomaticae,
  carrent,
  jobit,
  tripguide,
  Finance,
  weather,  
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
   {  id: "education",
      title: "Education",
   },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const education = [
  {
    title: "B.Tech in Computer Science Engineering",
    company_name: "Supreme Knowledge Foundation Group of Institutions",
    icon: reactjs, // you can use any icon or add custom logo
    iconBg: "#383E56",
    date: "2022 - 2025",
    points: [
      "Studied core subjects like Data Structures, DBMS, OS, and CN.",
      "Built multiple projects including portfolio and AI applications.",
      "Focused on MERN stack and machine learning development.",
    ],
  },
  {
    title: "Diploma in Mechanical Engineering",
    company_name: "Supreme Knowledge Foundation Group of Institutions",
    icon: html,
    iconBg: "#E6DEDD",
    date: "2019 - 2022",
    points: [
      "Completed the diploma with a focus on mechanical principles.",
      "Gained hands-on experience with CAD software and manufacturing processes.",
    ],
  },
];

const experiences = [
  {
    title: "JavaScript Developer",
    company_name: "Wisely Online services pvt ltd",
    icon: Wisely,
    iconBg: "#383E56",
    date: "August 2024 - December 2024",
    points: [
      "Developing and maintaining web applications using JavaScript and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive functionality.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  
  {
    title: "Software Engineer Intern",
    company_name: "Infomaticae",
    icon: Infomaticae,
    iconBg: "#E6DEDD",
    date: "April 2025 - October 2025",
    points: [
      "Developing and maintaining web applications using React.js, Next.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Car Rent",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
      {
        name: "Responsive Design",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/nikhilyadav-20/CarFleXi-Project",
  },
  {
    name: "ExamNotes-AI",
    description:
      "Web application that enables users to create important Notes ,shows question importance based on past papers, able to download in pdf format for offline use.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/nikhilyadav-20/1.-ExamNotesAI",
  },
  {
    name: "Code Reviewer",
    description:
      "A comprehensive code review platform that allows users to submit code for review, receive feedback from peers, and improve their coding practices.",
    tags: [
      {
        name: "reactjs",
        color: "blue-text-gradient",
      },
      {
        name: "OpenAI API",
        color: "green-text-gradient",
      },
      {
        name: "express",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/nikhilyadav-20/CodeSight_AI",
  },
  {
    name: "Finance Tracker",
    description:
      "Web-based platform that allows users to track their expenses, set budgets, and gain insights into their financial habits, helping them make informed decisions about their money.",
    tags: [
      {
        name: "ReactJS",
        color: "blue-text-gradient",
      },
      {
        name: "API",
        color: "green-text-gradient",
      },
      {
        name: "Chart.js",
        color: "pink-text-gradient",
      },
    ],
    image: Finance,
    source_code_link: "https://github.com/nikhilyadav-20/finco-overview",
  },
  {
    name: "Weather App",
    description:
      "Web-based platform that allows users to view current weather conditions and forecasts for their location, helping them plan their day accordingly.",
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "FastAPI",
        color: "green-text-gradient",
      },
      {
        name: "OpenWeatherMap API",
        color: "pink-text-gradient",
      },
    ],
    image: weather,
    source_code_link: "https://github.com/nikhilyadav-20/weather-app",
  },
];

export { services, technologies, education, experiences, testimonials, projects };
