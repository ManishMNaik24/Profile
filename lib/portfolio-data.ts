import {
  Bot,
  Boxes,
  BrainCircuit,
  Code2,
  Database,
  Github,
  Linkedin,
  Mail,
  Medal,
  Rocket,
  Trophy,
} from "lucide-react";

export const profile = {
  name: "Manish Meghashyam Naik",
  displayName: "Manish Naik",
  role: "Software Developer",
  location: "Bangalore, Karnataka",
  email: "mr.manishmnaik@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/manish-m-naik/",
    github: "https://github.com/ManishMNaik24",
    portfolio: "https://manishmnaik.dev",
    resume: "/assets/Manish_M_Naik_Resume.pdf",
  },
};

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { label: "Backend + APIs", value: "FastAPI" },
  { label: "Frontend", value: "React" },
  { label: "Databases", value: "SQL" },
];

export const principles = [
  {
    icon: BrainCircuit,
    title: "Context-Aware AI",
    body: "Builds RAG and MCP-powered systems that retrieve the right architectural context instead of wasting cycles on full codebase parsing.",
  },
  {
    icon: Bot,
    title: "Robotic Motion",
    body: "Explores path planning, OpenCV, and Niryo Ned 2 workflows to turn descriptions into optimized robotic sketch paths.",
  },
  {
    icon: Rocket,
    title: "Product Polish",
    body: "Ships responsive web experiences with React, FastAPI, databases, Firebase, and precise interaction design.",
  },
];

export const experience = [
  {
    role: "Summer Intern",
    company: "Mars Lab - PESU Center for IoT",
    summary:
      "Conducted comparative analysis of robotic path planning algorithms for autonomous sketching using the Niryo Ned 2 robotic arm, improving automation workflow efficiency.",
  },
  {
    role: "AI Intern",
    company: "NAGRAVISION India Limited",
    summary:
      "Designed and implemented an Agentic RAG-based system that enhances AI context quality, optimizes token usage, and improves response accuracy.",
  },
];

export const projects = [
  {
    type: "AI Infrastructure",
    title: "Agentic RAG Based AI Context Enhancer",
    summary:
      "Retrieval-Augmented Generation system that retrieves relevant architectural context from a vector database and exposes ingestion/retrieval through an MCP server for coding agents.",
    tags: ["RAG", "MCP", "Vector Database", "FastAPI"],
    featured: true,
    icon: BrainCircuit,
  },
  {
    type: "Robotics",
    title: "Automated Sketching Using Robotic Arm",
    summary:
      "Multimodal system converting textual or audio descriptions into visual sketches using OpenCV, path planning, and a robotic arm. Published at the 11th International Conference on Robotics.",
    tags: ["OpenCV", "Path Planning", "Niryo Ned 2"],
    featured: false,
    icon: Bot,
  },
  {
    type: "Immersive Web",
    title: "Augmented Reality Museum",
    summary:
      "React app for viewing, editing, and interacting with 3D models across desktop and AR environments, with Three.js rendering and Firebase services.",
    tags: ["React", "Three.js", "Firebase"],
    featured: false,
    icon: Boxes,
  },
];

export const skillGroups = [
  { icon: Code2, title: "Languages", skills: ["C++", "Python"] },
  {
    icon: Boxes,
    title: "Development",
    skills: ["React.js", "Tailwind CSS", "FastAPI", "REST APIs", "React Native"],
  },
  {
    icon: Database,
    title: "Data",
    skills: ["MySQL", "PostgreSQL", "Vector Databases", "DBMS"],
  },
  {
    icon: BrainCircuit,
    title: "AI",
    skills: ["RAG", "Model Context Protocol", "Agentic Systems"],
  },
];

export const recognitions = [
  {
    icon: Medal,
    title: "Project Publication",
    text: "Automated Sketching Using Robotic Arm at the 11th International Conference on Robotics.",
  },
  {
    icon: Trophy,
    title: "Top 10 Finalist",
    text: "PES-GoLane Hackathon organized by PES University in collaboration with GoLane.",
  },
  {
    icon: Code2,
    title: "HackerRank Certified",
    text: "Problem Solving Certificate for algorithmic and problem-solving skills.",
  },
];

export const contactLinks = [
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
  { label: "LinkedIn", href: profile.links.linkedin, icon: Linkedin },
  { label: "GitHub", href: profile.links.github, icon: Github },
];
