// ===== Yahan apni details edit karo. Poora portfolio isi file se chalta hai. =====
export const site = {
  name: "Ameer Din",
  title: "Full-Stack Software Engineer",
  location: "Ghotki, Pakistan",
  email: "",
  github: "https://github.com/ameerdin11",
  linkedin: "",
  openToWork: true,
  intro:
    "I design and build useful digital products across web, mobile, and applied AI - from polished interfaces to dependable backends and computer-vision systems.",
  about: [
    "I am a Computer Science graduate from Sukkur IBA University with hands-on experience building web applications, Android products, and applied machine-learning projects.",
    "I enjoy taking ideas from early product thinking through implementation: shaping the user experience, building the application, and connecting it to reliable data and services. I also co-founded ROZA, a Pakistani fashion brand, and developed its Android shopping app.",
    "My earlier work as an independent photographer taught me to collaborate closely with clients, deliver reliably, and pay attention to the details that make a product feel complete.",
  ],
};

export const skills = [
  { group: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "JavaScript", "HTML and CSS"] },
  { group: "Backend", items: ["Node.js and Express", "FastAPI", "REST APIs", "PostgreSQL", "MongoDB", "Supabase"] },
  { group: "Mobile", items: ["Kotlin", "Jetpack Compose", "Android e-commerce"] },
  { group: "AI and automation", items: ["Computer vision", "Vision-language models", "n8n workflows", "Microsoft Foundry agents"] },
  { group: "Tooling", items: ["Docker", "Git and GitHub", "Alembic migrations", "Streamlit"] },
];

export const projects = [
  {
    title: "NearFix",
    kind: "Product in development",
    text: "A local-services marketplace helping people discover, compare, and book trusted professionals for home services across Sindh, Pakistan.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    link: "https://github.com/ameerdin11/nearfix",
    featured: true,
    status: "In development",
  },
  {
    title: "SafarGo Car Rental",
    kind: "Web application",
    text: "A car-rental platform for Pakistan with customer and driver portals, booking workflows, real-time driver tracking, and WhatsApp integration.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    link: "https://github.com/ameerdin11/SafarGo-Car-Rental-Platform",
    featured: true,
  },
  {
    title: "ROZA Store",
    kind: "Android application",
    text: "An Android shopping experience for a Pakistani fashion brand I co-founded, with curated collections, cart management, and WhatsApp support.",
    stack: ["Kotlin", "Jetpack Compose", "MVVM", "Retrofit"],
    link: "https://github.com/ameerdin11/RozaStoreApp",
    featured: true,
  },
  {
    title: "Medical Imaging VLM Benchmark",
    kind: "Research project",
    text: "A final-year project exploring and benchmarking vision-language models for medical-imaging use cases in Pakistan.",
    stack: ["Python", "Vision-language models", "Computer vision"],
  },
  {
    title: "Parking Spot Detection",
    kind: "AI & computer vision",
    text: "A real-time parking-space detection application that analyzes images and video and presents occupancy insights in an interactive dashboard.",
    stack: ["Python", "YOLOv8", "Streamlit", "Computer vision"],
    link: "https://github.com/ameerdin11/Parking-Spot-Detection-system-using-YOLOv8",
  },
  {
    title: "Pharmacy ERP",
    kind: "Full-stack application",
    text: "A pharmacy-management application with separate frontend and backend components for organizing everyday store operations.",
    stack: ["JavaScript", "Python", "REST APIs"],
    link: "https://github.com/ameerdin11/pharmacy-erp",
  },
  {
    title: "Inventory & Sales Tracker",
    kind: "Business application",
    text: "An inventory and sales-management system for products, stock, suppliers, and sales, backed by a versioned relational database.",
    stack: ["FastAPI", "Streamlit", "PostgreSQL", "Alembic"],
    link: "https://github.com/ameerdin11/inventory-sales-tracker",
  },
  {
    title: "HRMS with AI Assistants",
    kind: "Automation & AI",
    text: "An HR management system covering employees, leave, attendance, and payroll, with workflow-based natural-language assistants.",
    stack: ["Streamlit", "n8n", "PostgreSQL"],
    link: "https://github.com/ameerdin11/hrms-n8n-streamlit-database-project",
  },
  {
    title: "Restaurant Management System",
    kind: "Full-stack application",
    text: "A restaurant operations app for managing customers, menu items, and orders, built around a structured relational data model.",
    stack: ["FastAPI", "Streamlit", "PostgreSQL"],
    link: "https://github.com/ameerdin11/Restaurant_Management_System",
  },
  {
    title: "Pneumonia Detection from Chest X-rays",
    kind: "AI & healthcare",
    text: "A deep-learning application that classifies chest X-rays, combining a model-serving API with an interactive web interface.",
    stack: ["TensorFlow", "Keras", "FastAPI", "React"],
    link: "https://github.com/ameerdin11/Pneumonia-Detection-from-Chest-X-Rays-AI-Diagnostic-Sandbox-",
  },
  {
    title: "Face Recognition System",
    kind: "AI & computer vision",
    text: "A face-recognition application for registering profiles and matching faces in uploaded images, with both a web dashboard and batch-processing workflow.",
    stack: ["Python", "FastAPI", "OpenCV"],
    link: "https://github.com/ameerdin11/-Face-Recognition-System",
  },
  {
    title: "Real-time CCTV Surveillance",
    kind: "AI & computer vision",
    text: "A video-surveillance prototype that detects and tracks faces, logs activity, and presents alerts through a web dashboard.",
    stack: ["Python", "Flask", "OpenCV", "SQLite"],
    link: "https://github.com/ameerdin11/Real-time-CCTV-Surveillance-System",
  },
  {
    title: "J.A.R.V.I.S. Voice Assistant",
    kind: "AI & automation",
    text: "A voice assistant prototype for desktop and smart-home interactions, featuring speech recognition, Hinglish intent handling, and a web dashboard.",
    stack: ["Python", "Whisper", "Flask", "OpenAI", "Ollama"],
    link: "https://github.com/ameerdin11/J.A.R.V.I.S-AI-Voice-Assistant-Project-",
  },
  {
    title: "Appointment Booking System",
    kind: "Full-stack application",
    text: "A web application for booking and managing appointments, built with a React client and an Express and MongoDB backend.",
    stack: ["React", "Express", "MongoDB"],
    link: "https://github.com/ameerdin11/appointment-system",
  },
  {
    title: "Azure AI Agent Demo",
    kind: "AI integration",
    text: "A focused demonstration of Azure AI agents working with GitHub MCP tools.",
    stack: ["Azure AI", "AI agents", "GitHub MCP"],
    link: "https://github.com/ameerdin11/agent-testing-",
  },
];

export const experience = [
  {
    role: "Co-founder and Android developer",
    org: "ROZA",
    period: "Ongoing",
    text: "Co-founded a Pakistani women's fashion brand and built its Android e-commerce app from scratch.",
  },
  {
    role: "Python Programming Intern",
    org: "Wisdom Tech",
    period: "Jun 2025 to Jul 2025",
    text: "Two-month internship focused on Python programming.",
  },
  {
    role: "Full Stack Development Intern",
    org: "Borlo Labs",
    period: "Internship",
    text: "Worked on full-stack web development.",
  },
  {
    role: "Photographer",
    org: "Independent business",
    period: "2016 to 2022",
    text: "Covered events and client shoots, handling everything from booking to final delivery.",
  },
];

export const education = {
  degree: "BS Computer Science",
  school: "Sukkur IBA University",
  period: "2022 to 2026",
  note: "Final year project on vision-language models for medical imaging.",
};
