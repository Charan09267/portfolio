export const profile = {
  name: "Charan Immati",
  role: "Software Engineer",
  intro:
    "I build reliable, scalable applications using modern technologies and thoughtful engineering practices.",
  email: "charanimmati5@gmail.com",
  github: "https://github.com/Charan09267",
  linkedin: "https://www.linkedin.com/in/charan-immati-8a69b5372/",
  // Add your exact profile URLs and place your photo at /images/profile.jpg.
};

export const skills = [
  {
    category: "Languages",
    items: ["Java", "JavaScript", "SQL", "C"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Redux", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Spring Boot", "Spring AI", "Spring Security", "REST APIs", "JWT", "OAuth"],
  },
  {
    category: "Distributed Systems",
    items: ["Microservices", "Apache Kafka", "RabbitMQ"],
  },
  {
    category: "Databases",
    items: ["MySQL", "MongoDB", "Redis"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS S3", "AWS IAM", "Docker"],
  },
  {
    category: "Tools & Testing",
    items: ["Git", "GitHub", "Maven", "JUnit", "Mockito"],
  },
];

export const projects = [
  {
    number: "01",
    name: "PrepArena",
    subtitle: "AI-Driven Assessment & Interview Platform",
    description:
      "A microservices-based platform for coding contests and AI-powered mock interviews. It evaluates contest submissions asynchronously and generates adaptive interview questions based on candidate responses.",
    stack: ["Java", "Spring Boot", "Spring Cloud", "Kafka", "Spring AI", "Redis", "MySQL", "Docker"],
    github: "https://github.com/Charan09267/PrepArena",
    visual: "preparena",
    highlights: [
      "Contest, Attempt, Evaluation, and Mock Interview services",
      "Kafka-based asynchronous submission evaluation",
      "Adaptive mock interviews with performance feedback",
    ],
  },
  {
    number: "02",
    name: "Lecture Management Platform",
    subtitle: "Full-Stack Academic Management System",
    description:
      "A platform supporting Admin, Teacher, and Student workflows, with lecture recording management and targeted announcements. Media files are stored in AWS S3, while metadata and delivery workflows use dedicated data services.",
    stack: ["React", "Redux", "Spring Boot", "MySQL", "MongoDB", "RabbitMQ", "AWS S3", "JWT"],
    github: "https://github.com/Charan09267/College-Management",
    liveDemo: "https://college-management-jade-three.vercel.app/login",
    visual: "lecture",
    highlights: [
      "Role-based workflows secured with JWT and Spring Security",
      "Lecture recording upload and access through AWS S3",
      "Targeted announcements using RabbitMQ and the Outbox Pattern",
    ],
  },
  {
    number: "03",
    name: "Smart Wallet",
    subtitle: "Digital Payments Backend",
    description:
      "A backend application for wallet operations, payments, transaction history, and scheduled transfers, designed with a focus on transaction consistency and reliable API behavior.",
    stack: ["Java", "Spring Boot", "MySQL", "OAuth2", "Actuator", "Prometheus", "Grafana"],
    github: "https://github.com/Charan09267/SmartWallet",
    visual: "wallet",
    highlights: [
      "10+ REST APIs for wallet and payment operations",
      "Idempotency keys and optimistic locking for consistency",
      "Application monitoring with Prometheus and Grafana",
    ],
  },
];

export const achievements = [
  { value: "1895", label: "LeetCode contest rating" },
  { value: "600+", label: "DSA problems solved" },
  { value: "94%", label: "NPTEL Java Programming" },
  { value: "Gold", label: "HackerRank Java badge" },
];
