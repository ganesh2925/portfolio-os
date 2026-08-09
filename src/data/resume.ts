export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  skills: string[];
}

export interface Project {
  id: string;
  image?: string;
  title: string;
  date: string;
  overview: string;
  techStack: string[];
  features: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  date: string;
  grade: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
}

export interface Achievement {
  id: string;
  title: string;
  organizer: string;
  description: string;
  certificateId?: string;
}

export const RESUME_DATA = {
  personal: {
    name: "Kumili Ganesh",
    role: "Frontend Engineer",
    email: "Contact Me",
    linkedin: "linkedin.com/in/kumiliganesh",
    github: "github.com/ganesh2925",
    portfolio: "portfolio-os-iota-nine.vercel.app/",
    location: "Vizianagaram, India",
    summary:
      "Performance-driven Frontend Engineer with professional experience building high-fidelity, scalable, and responsive web applications. Proven track record within the modern React ecosystem, delivering clean architectural implementations and performance optimizations. Adept at bridging the gap between user interface engineering and backend services, including the integration of Generative AI systems and location APIs.",
  },
  skills: {
    languages: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "SQL"],
    frameworks: [
      "React.js",
      "Tailwind CSS",
      "Bootstrap",
      "jQuery",
      "Vite",
      "Next.js",
    ],
    tools: [
      "Git",
      "RESTful APIs",
      "Component-Driven Development",
      "Cross-Browser Testing",
      "Responsive Design",
    ],
  },
  experience: [
    {
      id: "exp_1",
      role: "Frontend Engineer",
      company: "Random Trees Data & AI Innovation",
      location: "Chennai, India",
      startDate: "July 2025",
      endDate: "Present",
      description: [
        "Architect and deploy production-grade, responsive user interfaces using React.js and TypeScript, ensuring cross-browser compatibility and pixel-perfect execution.",
        "Optimize frontend component rendering cycles and state management, directly contributing to accelerated page performance and enhanced application responsiveness.",
        "Collaborate with cross-functional engineering teams to integrate complex RESTful APIs and real-time data streams into scalable frontend architectures.",
        "Implement strict component-driven development workflows using Tailwind CSS, maximizing code reusability and accelerating feature deployment timelines.",
      ],
      skills: ["React.js", "TypeScript", "Tailwind CSS", "RESTful APIs"],
    },
    {
      id: "exp_2",
      role: "Web Developer Intern",
      company: "NullClass",
      location: "Vadodara, India",
      startDate: "November 2024",
      endDate: "April 2025",
      description: [
        "Engineered and optimized client-facing web components utilizing Bootstrap and jQuery to meet rigorous technical layout specifications.",
        "Maintained systematic version control workflows using Git to synchronize parallel feature updates inside an agile development team.",
        "Developed reusable UI code structures, reducing production refactoring time for critical sprint deliveries.",
      ],
      skills: ["Bootstrap", "jQuery", "Git"],
    },
    {
      id: "exp_3",
      role: "Frontend Web Developer Intern",
      company: "The Next Move Automation",
      location: "Vadodara, India",
      startDate: "March 2024",
      endDate: "August 2024",
      description: [
        "Executed a comprehensive architectural revamp of the primary corporate web platform, directly driving a 20% increase in user traffic.",
        "Translated static Figma designs and wireframes into highly functional, cross-browser compliant HTML5, CSS3, and JavaScript interfaces.",
        "Conducted comprehensive platform diagnostics and debugging to standardize user experience across desktop, tablet, and mobile devices.",
      ],
      skills: ["HTML5", "CSS3", "JavaScript", "Figma"],
    },
  ],
  projects: [
    {
      id: "proj_1",
      image: "/project_images/ai-trip-planner.png",
      title: "EVAGUY — Personalized AI Trip Planner (Research Publication)",
      date: "June 2025",
      overview:
        "Designed and deployed an intelligent travel planning application utilizing a highly responsive frontend and Generative AI Models.",
      techStack: [
        "React.js",
        "Vite",
        "Tailwind CSS",
        "Generative AI",
        "Location APIs",
      ],
      features: [
        "Highly responsive frontend built with React.js and Vite.",
        "Integration of Generative AI Models with production Location APIs to compute optimized itineraries.",
        "Authored and published a formal research paper detailing the integration.",
      ],
    },
    {
      id: "proj_2",
      image: "/project_images/phishing-url-detector.png",
      title: "Phishing URL Detector",
      date: "March 2025",
      overview:
        "Architected a secure, interactive web interface to deliver instantaneous domain security telemetry and risk assessment visuals.",
      techStack: [
        "React.js",
        "Python",
        "Flask",
        "REST API",
        "Machine Learning",
      ],
      features: [
        "Secure, interactive web interface built with React.js.",
        "Asynchronous state management to coordinate secure REST API payload cycles against a Python/Flask backend machine learning environment.",
      ],
    },
    {
      id: "proj_3",
      image: "/project_images/cheating-surveillance.svg",
      title: "Cheating Surveillance System",
      date: "March 2025",
      overview:
        "Designed to detect cheating during Online Interviews/Exams by monitoring head and pupil movements and identifying unauthorized mobile phone usage.",
      techStack: ["Python", "OpenCV", "dlib", "YOLOv12", "Roboflow"],
      features: [
        "Uses dlib's Shape Predictor 68 to track facial landmarks and detect suspicious gaze patterns.",
        "Utilizes a YOLOv12 model trained on the Roboflow Cellphone Detection Dataset to detect mobile phones in real-time.",
        "Processes live video feeds for instant analysis and detection.",
        "Detects and flags potential cheating behavior, such as excessive head or pupil movement.",
      ],
    },
    {
      id: "proj_4",
      image: "/project_images/maps-website.png",
      title: "Maps Website",
      date: "October 2024",
      overview:
        "A comprehensive map-based application that fetches real-time data from Mapbox to display a world map with features similar to Google Maps, utilizing browser Geolocation APIs and Mapbox plugins.",
      techStack: ["Mapbox API", "JavaScript", "Geolocation API"],
      features: [
        "Navigation throughout the Real-Time World Map.",
        "Displays the shortest path between two destinations.",
        "Displays the time taken by different modes of transport (Traffic, Driving, Cycling, Walking).",
      ],
    },
    {
      id: "proj_5",
      image: "/project_images/iPhone-16-pro-clone-website.png",
      title: "iPhone 16 Pro Clone Website",
      date: "January 2025",
      overview:
        "An immersive 3D web experience clone of the iPhone 16 Pro website, featuring sleek design, interactive 3D elements, and smooth animations.",
      techStack: ["React.js", "Three.js", "GSAP", "Tailwind CSS"],
      features: [
        "Dynamic UI components built with ReactJS.",
        "Stunning 3D graphics rendered using Three.js.",
        "Smooth animations and transitions powered by GSAP.",
        "Modern styling using Tailwind CSS.",
      ],
    },
  ],
  education: [
    {
      id: "edu_1",
      institution: "Parul University",
      degree:
        "B.Tech in Computer Science Engineering (Artificial Intelligence)",
      date: "June 2021 – April 2025",
      grade: "CGPA: 6.77/10",
    },
    {
      id: "edu_2",
      institution: "Narayana College",
      degree: "Intermediate Education (MPC)",
      date: "May 2019 – April 2021",
      grade: "Aggregate: 760/1000",
    },
    {
      id: "edu_3",
      institution: "Zilla Parishad High School",
      degree: "Board of Secondary Education, Andhra Pradesh",
      date: "June 2014 – April 2019",
      grade: "CGPA: 6.70/10",
    },
  ],
  certifications: [
    {
      id: "cert_1",
      name: "Full-Stack JavaScript Development Certification",
      issuer: "Simplilearn",
    },
    {
      id: "cert_2",
      name: "Advanced Frontend Development Methodologies",
      issuer: "NullClass",
    },
  ],
  achievements: [
    {
      id: "ach_1",
      title:
        "Ranked 199 out of 2000+ teams in WebBuzz: Web Development Challenge",
      organizer: "CypherSage",
      description:
        "Successfully participated in a competitive hackathon, applying skills in React, Express.js, and MongoDB to solve complex real-world problems under tight deadlines. Improved problem-solving, debugging, and collaboration skills while optimizing web applications for performance.",
      certificateId: "CSCFWB3293",
    },
    {
      id: "ach_2",
      title: "Selected Presenter at Tech Expo (Top Projects out of 10,000)",
      organizer: "Parul University",
      description:
        "Selected from over 10,000 projects to showcase 'Identifying Phishing Domain Using AI/ML' at the university Tech Expo. Presented innovative cybersecurity solutions and engaged with professors, tech industry professionals, and software engineers to discuss the impact of AI/ML on online security.",
    },
  ],
};
