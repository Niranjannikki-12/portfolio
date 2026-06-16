export interface Skill {
  name: string;
  level: number; // percentage 0-100
  category: 'programming' | 'webDev' | 'database' | 'tools';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  features: string[];
  link: string;
  github: string;
  image: string;
  video?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  id: string;
  link?: string;
  status: 'Certified' | 'In Progress';
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  gpa: string;
  description: string;
}

export interface Achievement {
  title: string;
  description: string;
  icon: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Dhadi Niranjan",
    title: "B.Tech Computer Science Student",
    subtitles: [
      "AI/ML Enthusiast",
      "Full-Stack Developer",
      "ServiceNow Certified CAD & CSA"
    ],
    email: "23p61a6641@vbithyd.ac.in",
    github: "https://github.com", // Fallback, can be replaced by user
    linkedin: "https://linkedin.com", // Fallback, can be replaced by user
    resumeUrl: "#", // Direct download/viewer
    objective: "Vibrant and analytical B.Tech Computer Science and Engineering student at Vignana Bharathi Institute of Technology (VBIT). Deeply passionate about leveraging Artificial Intelligence, Machine Learning, Full-Stack Web Development, and ServiceNow enterprise cloud platforms to engineer innovative, highly scalable, and realworld solutions that solve complex challenges.",
    bio: "I am a futuristic developer bridging the gap between intelligent deep learning models and highly responsive, modern full-stack web architectures. With hands-on expertise in CNN-based medical image analysis, environmental AQI forecasting dashboards, and enterprise application modularity using ServiceNow, I build technology with precision, aesthetic sophistication, and reliable performance."
  },
  
  skills: [
    // Programming
    { name: "Java", level: 90, category: "programming" },
    { name: "Python", level: 88, category: "programming" },
    { name: "JavaScript", level: 85, category: "programming" },
    { name: "TypeScript", level: 80, category: "programming" },
    
    // Web Development
    { name: "React", level: 90, category: "webDev" },
    { name: "Node.js", level: 82, category: "webDev" },
    { name: "Express.js", level: 80, category: "webDev" },
    { name: "HTML5 & CSS3", level: 95, category: "webDev" },
    { name: "Tailwind CSS", level: 92, category: "webDev" },
    
    // Database
    { name: "MySQL", level: 85, category: "database" },
    { name: "MongoDB", level: 80, category: "database" },
    
    // Tools
    { name: "Git", level: 88, category: "tools" },
    { name: "GitHub", level: 90, category: "tools" },
    { name: "VS Code", level: 95, category: "tools" },
    { name: "ServiceNow", level: 85, category: "tools" }
  ] as Skill[],

  projects: [
    {
      id: "airsense-ai",
      title: "AirSense AI",
      description: "An AI-powered environmental analytics platform featuring a real-time air quality dashboard, spatial mapping integrations, actionable citizen health guidelines, and an interactive intelligent assistant.",
      tags: ["React", "TypeScript", "Tailwind CSS", "Gemini API", "Leaflet Maps", "Recharts"],
      features: [
        "Real-time monitoring of PM2.5, PM10, CO2, and ozone indices",
        "Geospatial heatmap visualization of AQI levels by region",
        "Generative health recommendations tailored to vulnerable demographics",
        "Conversational AI assistant answering environmental inquiries instantly"
      ],
      link: "#",
      github: "https://github.com",
      image: "https://images.unsplash.com/photo-1580137189272-c9379f8864fd?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "bone-fracture-dl",
      title: "Bone Fracture Classification in X-Ray Using DL",
      description: "Advanced deep learning system utilizing convolutional neural network (CNN) architectures to analyze radiography and classify skeletal bone fractures with high precision, assisting orthopedic triage.",
      tags: ["Python", "TensorFlow", "Keras", "OpenCV", "CNN", "Data Augmentation"],
      features: [
        "High-accuracy neural network classification of multi-class joint and limb radiographs",
        "Advanced preprocessing pipelines with contrast adjustment and noise filtration",
        "Interactive analytics presenting model accuracy, confusion matrix, and prediction confidence",
        "Scalable medical imaging inference API optimized for clinical workflow integration"
      ],
      link: "#",
      github: "https://github.com",
      image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "aqi-visualizer-forecast",
      title: "Air Quality Visualizer and Forecast App",
      description: "A data-driven web app providing interactive AQI environmental visualizer displays alongside historical records, current sensor telemetry, and predictive forecasting grids of upcoming environmental trends.",
      tags: ["React", "Node.js", "Express.js", "MySQL", "Chart.js", "Weather API"],
      features: [
        "Interactive dashboard displaying meteorological variables alongside AQI",
        "Time-series historical graphing of pollution levels spanning months",
        "Predictive modeling showing forecasts for regional air indexes",
        "Structured secure relational storage (MySQL) tracking sensor configurations"
      ],
      link: "#",
      github: "https://github.com",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600"
    }
  ] as Project[],

  certifications: [
    {
      name: "ServiceNow Certified System Administrator (CSA)",
      issuer: "ServiceNow",
      date: "2025",
      id: "NOW-CSA-847291",
      status: "Certified",
      link: "https://nowlearning.servicenow.com"
    },
    {
      name: "ServiceNow Certified Application Developer (CAD)",
      issuer: "ServiceNow",
      date: "2025",
      id: "NOW-CAD-918374",
      status: "Certified",
      link: "https://nowlearning.servicenow.com"
    },
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      date: "Upcoming",
      id: "PENDING",
      status: "In Progress"
    }
  ] as Certification[],

  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Vignana Bharathi Institute of Technology (VBIT), Hyderabad",
      period: "2023 - 2027",
      gpa: "8.5 CGPA (Current)",
      description: "Focused specialization in Artificial Intelligence, Deep Learning, Full-Stack Web Development, Database Management Systems, and System Analysis. Actively engaged in technical clubs, organizing hackathons, and developing environmental-centered AI apps."
    }
  ] as Education[],

  achievements: [
    {
      title: "Double ServiceNow Certified",
      description: "Achieved ServiceNow CSA and ServiceNow CAD credentials, establishing expert proficiency in cloud workflow creation, custom portal scripting, and IT service management.",
      icon: "Award"
    },
    {
      title: "Deep Learning Research",
      description: "Successfully coded and evaluated deep learning convolutional networks for medical x-ray image segmentations, collaborating on clinical model validation.",
      icon: "Brain"
    },
    {
      title: "Project Development Milestones",
      description: "Spearheaded the design and logic architecture of multi-platform AQI analytics tools, blending React frontend clients with secure web servers and analytics APIs.",
      icon: "Code"
    }
  ] as Achievement[]
};
