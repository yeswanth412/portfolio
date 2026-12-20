import chinnuHeroImg from '../assets/projects/chinnu-hero.jpg';
import chinnuContactSheetImg from '../assets/projects/chinnu-contact-sheet.jpg';
import chinnuLogoImg from '../assets/projects/chinnu-logo.png';

export const portfolioData = {
  personal: {
    name: "Yeswanth Uggina",
    fullName: "UGGINA YESWANTH NARASAYYA NAIDU",
    title: "Python Developer",
    subtitle: "Python Developer building practical applications, backend systems, REST APIs, database-driven platforms, and AI-powered products.",
    bio: "Python Developer building practical applications, backend systems, REST APIs, database-driven platforms, and AI-powered products.",
    email: "ugginayeswanthnarasayyanaidu@gmail.com",
    phone: "+91-6304397552",
    github: "https://github.com/yeswanth412",
    linkedin: "https://www.linkedin.com/in/yeswanth-uggina/",
    location: "Visakhapatnam, Andhra Pradesh, India",
    availability: "Available for opportunities",
    resumeUrl: "#contact",
  },

  about: {
    heading: "Python Developer building practical applications, backend systems, REST APIs, database-driven platforms, and AI-powered products.",
    fullName: "UGGINA YESWANTH NARASAYYA NAIDU",
    educationBrief: "Bachelor of Technology (Computer Science & Engineering) — Gayatri Vidya Parishad College for Degree & PG Courses (A), Visakhapatnam",
    paragraphs: [
      "I am a Python Developer with a Bachelor of Technology in Computer Science and Engineering from Gayatri Vidya Parishad College for Degree & PG Courses (A), Visakhapatnam, along with Python Full Stack with AI training at Student Tribe.",
      "My core engineering work focuses on building RESTful APIs, authentication systems, and relational database architectures using Python, FastAPI, SQLAlchemy, Alembic, and PostgreSQL—evidenced across full-stack and backend systems including GoCars, Flash Wear, and FastAPI Authentication Service.",
      "Alongside backend systems, I develop React and TypeScript interfaces and AI-assisted production workflows such as Chinni Toons, integrating Blender 3D animation, English and Telugu voice generation, and FFmpeg video rendering.",
    ],
  },

  skills: [
    {
      category: "PYTHON & BACKEND",
      skills: ["Python", "Java", "FastAPI", "REST APIs", "SQLAlchemy", "Pydantic", "Authentication", "CRUD", "OOP", "Data Structures & Algorithms"],
    },
    {
      category: "DATABASES",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "SQL"],
    },
    {
      category: "FRONTEND",
      skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Vite"],
    },
    {
      category: "AI & MEDIA",
      skills: ["AI-Assisted Development", "Blender 3D", "FFmpeg", "Voice Generation", "Storyboard & Video Pipelines"],
    },
    {
      category: "TOOLS",
      skills: ["Git", "GitHub", "Postman", "Swagger", "VS Code"],
    },
  ],

  capabilities: [
    {
      id: "01",
      title: "PYTHON & FASTAPI BACKEND",
      description: "Designing modular REST APIs, Pydantic validation schemas, authentication flows, and SQLAlchemy data layers.",
    },
    {
      id: "02",
      title: "DATABASE ARCHITECTURE",
      description: "Modeling normalized schemas, Alembic migrations, joins, and persistence across PostgreSQL, MySQL, and MongoDB.",
    },
    {
      id: "03",
      title: "FULL-STACK INTERFACES",
      description: "Building responsive React and TypeScript web applications integrated cleanly with backend REST APIs.",
    },
    {
      id: "04",
      title: "AI & MEDIA PIPELINES",
      description: "Orchestrating script and storyboard generation, Blender 3D animation, voice synthesis, and FFmpeg rendering.",
    },
  ],

  quote: "I build practical software systems that solve real-world problems with clean code, reliable APIs, and modern technologies.",

  // VERIFIED PORTFOLIO PROJECTS (01 - 06)
  projects: [
    {
      id: "go-cars",
      number: "01",
      title: "GoCars",
      category: "Full-Stack Car Rental Platform",
      status: "FULL-STACK · BACKEND PUBLIC",
      repoNote: "Public GitHub repository currently hosts the backend source; React & TypeScript frontend portals are built in the local full-stack project.",
      description: "Full-stack car rental platform supporting Customer, Owner, Driver, and Admin roles, self-drive and driver-assisted bookings, OTP authentication, vehicle image management, and pricing workflows.",
      architecture: "Modular FastAPI, SQLAlchemy 2.0, Alembic, and PostgreSQL backend paired with a React + TypeScript + Vite frontend. Implements multi-role access control, Email OTP login, vehicle image uploads/reviews, and dynamic booking pricing and payment workflows.",
      highlights: [
        "Customer, Owner, Driver, and Admin role-based workflows",
        "Self-drive, driver-only, and driver-assisted booking lifecycles",
        "Vehicle management, fleet image uploads, and catalog filtering",
        "OTP & JWT authentication alongside pricing and payment workflows",
      ],
      technologies: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "SQLAlchemy", "Alembic", "Authentication", "REST APIs"],
      githubUrl: "https://github.com/yeswanth412/go_cars",
      liveUrl: null,
      image: null,
    },
    {
      id: "chinni-toons",
      number: "02",
      title: "Chinni Toons",
      category: "AI Children's Animation Studio",
      status: "ACTIVE DEVELOPMENT",
      repoNote: "Private / local studio project (no public repository). Official YouTube demo and rendered production visuals verified below.",
      description: "AI-powered children's animation and video production studio integrating FastAPI, React, Blender 3D character animation (Chinnu), English/Telugu voice generation, and FFmpeg video rendering.",
      architecture: "Python + FastAPI backend orchestrating a React + TypeScript studio dashboard, AI-assisted script and scene-based storyboard pipeline, Blender 3D Chinnu character rig and animation actions, English and Telugu voice generation, and FFmpeg video rendering.",
      highlights: [
        "AI-assisted script and scene-based storyboard production pipeline",
        "Blender 3D Chinnu character rig and reusable animation actions",
        "English and Telugu bilingual voice generation and subtitle alignment",
        "Automated FFmpeg video rendering driven by a React & FastAPI studio UI",
      ],
      technologies: ["Python", "FastAPI", "React", "Blender 3D", "FFmpeg", "Voice Generation", "AI Pipelines"],
      githubUrl: null,
      liveUrl: "https://youtu.be/FjgwiN3pf4w",
      liveLabel: "WATCH VIDEO DEMO",
      image: chinnuHeroImg,
      imageAlt: "Chinnu 3D baby blue elephant character rendered in Blender for Chinni Toons AI Studio",
      gallery: [
        {
          src: chinnuHeroImg,
          alt: "Official Chinnu 3D character portrait rendered in Blender",
          caption: "Official Chinnu 3D Character Portrait (Blender Render)",
        },
        {
          src: chinnuContactSheetImg,
          alt: "Chinni Toons V6 scene-based animation and action contact sheet frames",
          caption: "Scene-Based Production & Chinnu Action Frames",
        },
        {
          src: chinnuLogoImg,
          alt: "Official Chinni Toons Chinnu character mascot",
          caption: "Chinnu Studio Character Mascot",
        },
      ],
    },
    {
      id: "flashwear",
      number: "03",
      title: "Flash Wear",
      category: "E-Commerce Backend Platform",
      status: "BACKEND COMPLETE · FRONTEND PENDING",
      repoNote: "Backend APIs implemented on GitHub; frontend integration still requires completion.",
      description: "E-commerce backend platform supporting product catalog, shopping cart state, checkout, and distributed background tasks. Frontend integration still requires completion.",
      architecture: "Engineered with FastAPI, SQLAlchemy 2.0 (asyncpg), PostgreSQL, and Redis. Integrates Celery background workers, RabbitMQ message brokering, and JWT authentication. Backend APIs are implemented while frontend UI completion remains pending.",
      highlights: [
        "Asynchronous FastAPI service architecture with PostgreSQL & asyncpg",
        "Distributed task queues and messaging using Celery & RabbitMQ",
        "Redis caching layer for high-speed cart and session management",
        "Backend API domain complete; frontend integration remains pending",
      ],
      technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Redis", "Celery", "RabbitMQ"],
      githubUrl: "https://github.com/Kiran388-code/FLASHWEAR_E-COMMERCE",
      liveUrl: null,
      image: null,
    },
    {
      id: "fastapi-auth",
      number: "04",
      title: "FastAPI Authentication Service",
      category: "Security & Microservices",
      status: "VERIFIED",
      repoNote: null,
      description: "A production-ready authentication backend implementing user registration, secure login, password reset, and protected API routes.",
      architecture: "Engineered with FastAPI, MongoDB, JWT (access and refresh tokens), and SMTP email verification for robust user identity management.",
      highlights: [
        "User registration and credential hashing workflows",
        "JWT generation with access and refresh token rotation",
        "SMTP email verification and password reset integration",
        "Protected endpoint dependencies with Bearer token authentication",
      ],
      technologies: ["Python", "FastAPI", "MongoDB", "JWT", "SMTP"],
      githubUrl: "https://github.com/yeswanth412/fastapi_authentication-service",
      liveUrl: null,
      image: null,
    },
    {
      id: "ecommerce-db",
      number: "05",
      title: "E-Commerce Database System",
      category: "Relational Database Engineering",
      status: "VERIFIED",
      repoNote: null,
      description: "A relational database schema for an e-commerce platform with normalized entities for customers, products, orders, suppliers, and inventory.",
      architecture: "Implemented in PostgreSQL with comprehensive DDL and DML scripts. Features normalized entity relations and optimized SQL queries.",
      highlights: [
        "Normalized 3NF relational schemas for high data integrity",
        "Advanced queries utilizing INNER, LEFT, RIGHT, and FULL joins",
        "Aggregation logic and GROUP BY analytics for order reporting",
        "Entity-Relationship (ER) diagram architecture",
      ],
      technologies: ["SQL", "PostgreSQL", "Relational Modeling", "Joins", "Data Integrity"],
      githubUrl: "https://github.com/yeswanth412/e_commerce",
      liveUrl: null,
      image: null,
    },
    {
      id: "hospital-management",
      number: "06",
      title: "Hospital Management System",
      category: "Database & Backend Systems",
      status: "VERIFIED",
      repoNote: null,
      description: "An object-oriented patient and doctor management application integrating relational SQL queries with document data storage.",
      architecture: "Built with Python, SQL, and MongoDB. Features menu-driven OOP controllers, patient record persistence, and multi-database querying.",
      highlights: [
        "Object-oriented Python service architecture for healthcare entities",
        "SQL table creation, sample insertion, and clinical record queries",
        "MongoDB document-based storage for flexible patient records",
        "Modular data persistence layer",
      ],
      technologies: ["Python", "SQL", "MongoDB", "OOP", "DBMS"],
      githubUrl: "https://github.com/yeswanth412/hospital_management",
      liveUrl: null,
      image: null,
    },
  ],

  whatIveBuilt: [
    {
      id: "01",
      title: "PYTHON & FASTAPI SYSTEMS",
      description: "Developing modular REST APIs, multi-role workflows, OTP/JWT authentication, and backend business logic.",
    },
    {
      id: "02",
      title: "FULL-STACK & DATABASES",
      description: "Designing normalized schemas across PostgreSQL, MySQL, and MongoDB paired with React and TypeScript interfaces.",
    },
    {
      id: "03",
      title: "AI & MEDIA PIPELINES",
      description: "Building AI-assisted content pipelines uniting Python orchestration, Blender 3D animation, voice synthesis, and FFmpeg.",
    },
  ],

  training: [
    {
      program: "Python Full Stack with AI",
      organization: "Student Tribe",
      description: "Hands-on training covering Python, FastAPI, full-stack web development, SQL databases, and AI-assisted application development.",
      technologies: ["Python", "FastAPI", "React", "SQL", "AI Workflows"],
    },
  ],

  experience: [
    {
      role: "Java Development Intern",
      organization: "Cognifyz Technologies",
      period: "Jan 2026 – Feb 2026",
      description: "Developed Java applications, implemented CRUD operations, and worked with MySQL and Object-Oriented Programming.",
      technologies: ["Java", "MySQL", "OOP", "CRUD"],
    },
  ],

  education: [
    {
      degree: "Bachelor of Technology (Computer Science and Engineering)",
      institution: "Gayatri Vidya Parishad College for Degree & PG Courses (A)",
      location: "Visakhapatnam, Andhra Pradesh",
      period: "2022 – 2026",
      score: "CGPA: 7.0/10",
    },
    {
      degree: "Intermediate (MPC)",
      institution: "Sasi Junior College, Vellivenu",
      location: "Board of Intermediate Education, Andhra Pradesh",
      period: "2020 – 2022",
      score: "Score: 9.3/10",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Sri Chaitanya Em School, Narsipatnam",
      location: "Board of Secondary Education, Andhra Pradesh",
      period: "2020",
      score: "Score: 10/10",
    },
  ],

  certifications: [
    {
      name: "CS50’s Introduction to Artificial Intelligence with Python",
      issuer: "HarvardX / CS50",
    },
    {
      name: "Java Development Internship",
      issuer: "Cognifyz Technologies",
    },
  ],
};
