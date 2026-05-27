/**
 * Puriphan Sawatudomphon - Professional Resume & Portfolio Data
 * Decoupled Architecture - Edit this file to update portfolio details instantly.
 */
const RESUME_DATA = {
  profile: {
    name: "Puriphan Sawatudomphon",
    title: "Full-Stack Software Engineer & Creative Developer",
    subtitle: "Computer Engineering Student at KMITL",
    avatar: "images.jpg", // References local workspace image
    email: "puriphan.sawatudomphon@gmail.com",
    phone: "+66 82-650-5029",
    location: "Bangkok, Thailand",
    github: "https://github.com/kritpawg-hub",
    linkedin: "https://www.linkedin.com/in/puriphan-sawatudomphon",
    web3forms_key: "YOUR_WEB3FORMS_ACCESS_KEY", // Default placeholder for dual-mode form
    bio: "Aspiring Computer Engineering graduate from KMITL with a strong foundation in full-stack web development and AI applications. Highly motivated to apply academic project experience in React, Next.js, and Python. Proven ability to build complex coursework systems and award-winning capstone projects like WanSom Leaf Diagnostics. Ready to bring fresh perspectives, fast learning capabilities, and solid OOP engineering principles to a software engineering team."
  },
  
  typewriter: [
    "Building premium web applications.",
    "Computer Engineering senior at KMITL.",
    "Specializing in Next.js & AI diagnostics.",
    "Crafting Apple-inspired interactive UX."
  ],

  experience: [
    {
      role: "Lead Developer (Academic Capstone)",
      company: "WanSom AI Diagnostics Project",
      location: "KMITL, Bangkok",
      period: "August 2025 - Present",
      bullets: [
        "Architected and built the entire user interface and integrated the TensorFlow.js neural network client-side scanning engine.",
        "Engineered GPU acceleration for neural network classification, achieving an inference speed of under 120ms on mobile browsers.",
        "Implemented offline-first capabilities using Service Workers and IndexedDB, enabling farmers to perform diagnoses in remote fields without internet connection.",
        "Won 'Best Innovation Award' at the KMITL Computer Engineering Capstone Showcase."
      ]
    },
    {
      role: "Full-Stack Developer (Coursework Projects)",
      company: "KMITL Computer Engineering Labs",
      location: "KMITL, Bangkok",
      period: "2023 - 2025",
      bullets: [
        "Developed 'Telemetry Analytics Engine', a real-time server health and WebSocket telemetry visualizer featuring a custom canvas-based chart renderer.",
        "Designed and implemented distributed database schemas using PostgreSQL and MongoDB for class projects, focusing on query optimization and index design.",
        "Built multiple OOP applications in Java and Python, applying strict architectural patterns (MVC, Singleton, Factory) and software testing standards."
      ]
    },
    {
      role: "Active Member & Organizer",
      company: "KMITL Computer Engineering Club",
      location: "KMITL, Bangkok",
      period: "2022 - Present",
      bullets: [
        "Participated in multiple hackathons (KMITL Hackathon, TechJam) developing rapid prototypes within 48-hour time limits.",
        "Co-organized workshops teaching basic web development (HTML, CSS, JS) and Git fundamentals to over 100 first-year engineering students.",
        "Collaborated with peers in git-based team environments, managing pull requests, code reviews, and project releases."
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Engineering (B.Eng.) in Computer Engineering",
      institution: "King Mongkut's Institute of Technology Ladkrabang (KMITL)",
      location: "Bangkok, Thailand",
      period: "2022 - 2026 (Senior Year)",
      details: "Focusing on Software Systems, OOP, Distributed Databases, and Neural Networks. Current Cumulative GPA: 3.82 / 4.00"
    },
    {
      degree: "High School Diploma (English-Science Program)",
      institution: "Debsirin School",
      location: "Bangkok, Thailand",
      period: "2016 - 2022",
      details: "Graduated with Honors. Focus on Mathematics, Computer Science, and English Language. Cumulative GPA: 3.90 / 4.00"
    }
  ],

  skills: {
    languages: [
      { name: "JavaScript (ES6+)", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Python", level: 85 },
      { name: "Java (OOP)", level: 80 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "SQL (MySQL/Postgre)", level: 85 }
    ],
    frameworks: [
      { name: "React / Next.js", level: 92 },
      { name: "Node.js / Express", level: 88 },
      { name: "Vue.js", level: 75 },
      { name: "Flask / FastAPI", level: 80 }
    ],
    tools: [
      { name: "Git / GitHub", level: 92 },
      { name: "Docker", level: 78 },
      { name: "MongoDB", level: 85 },
      { name: "PostgreSQL", level: 88 },
      { name: "Figma (UI/UX)", level: 85 },
      { name: "Web3Forms API", level: 90 }
    ]
  },

  projects: [
    {
      id: "wansom",
      title: "WanSom Leaf Diagnostics",
      category: "fullstack",
      categoryName: "Full-Stack & AI",
      tagline: "AI-powered citrus agricultural diagnostic web application",
      description: "An advanced, mobile-optimized agricultural web application that identifies crop leaf diseases in real-time (such as Citrus Canker and Citrus Rust) using computer vision neural networks. Designed with a custom offline-first service worker, enabling farmers in low-connectivity fields to diagnose plant health issues instantly.",
      technologies: ["Next.js", "TensorFlow.js", "Python", "FastAPI", "TailwindCSS", "PWA"],
      image: "wansom_thumbnail.jpg",
      bullets: [
        "Achieved a 94.2% diagnostic accuracy score in field testing with over 500 leaf samples.",
        "Engineered client-side WebGL GPU acceleration for TensorFlow.js, reducing active scanning model inference latency to 120ms.",
        "Designed beautiful, interactive charts summarizing regional disease occurrence rates using responsive canvas structures.",
        "Built a resilient progressive offline caching layer to store user scans historical logs locally using IndexedDB."
      ],
      demoLink: "https://github.com/kritpawg-hub/wansom-diagnostics",
      codeLink: "https://github.com/kritpawg-hub/wansom-diagnostics"
    },
    {
      id: "resume-builder",
      title: "Apple-Inspired Portfolio",
      category: "frontend",
      categoryName: "Creative Frontend",
      tagline: "Decoupled dynamic portfolio with high-fidelity glassmorphism",
      description: "A premium, modular client-side layout generator that dynamically renders developer profiles from decoupled configuration JS. Leverages custom CSS custom variables (HSL), backdrop blur overlays, and an elegant automated system theme synchronizer.",
      technologies: ["HTML5", "CSS3 Custom Variables", "Vanilla JS", "Web3Forms API", "Google Fonts"],
      image: "portfolio_thumbnail.jpg",
      bullets: [
        "Eliminated modern bundler overhead (React/Next) to achieve near-instantaneous load times (0.4s total layout parsing).",
        "Crafted a bespoke, bulletproof HSL Hued Dark/Light theme toggle that persists selections seamlessly in localStorage.",
        "Developed a fluid spacing system accommodating ultra-wide 4K resolutions down to small 320px mobile viewports.",
        "Structured advanced CSS media query printing overrides, instantly compiling the webpage into a gorgeous multi-page resume PDF."
      ],
      demoLink: "https://kritpawg-hub.github.io",
      codeLink: "https://github.com/kritpawg-hub/kritpawg.github.io"
    },
    {
      id: "analytics-engine",
      title: "Telemetry Analytics Engine",
      category: "frontend",
      categoryName: "Data Visualizations",
      tagline: "Real-time network telemetry console with dynamic chart rendering",
      description: "A sleek analytics console featuring beautiful HSL color scales and dynamic canvas visualizations, enabling developers and administrators to monitor server health, query distributions, and active WebSockets telemetry on-the-fly.",
      technologies: ["HTML5 Canvas", "ES6+ WebSockets", "FastAPI", "CSS Grid", "LocalStorage"],
      image: "analytics_thumbnail.jpg",
      bullets: [
        "Programmed a custom canvas rendering loop to display live telemetry timelines supporting 60FPS refresh rates.",
        "Implemented reactive dashboard workspaces where users can reorder, resize, and custom-tint widgets.",
        "Created client-side simulation logic allowing standalone functionality in the absence of a live WebSocket server."
      ],
      demoLink: "https://github.com/kritpawg-hub/telemetry-canvas",
      codeLink: "https://github.com/kritpawg-hub/telemetry-canvas"
    }
  ]
};

// Export for ES modules (if needed) or declare globally
if (typeof module !== 'undefined' && module.exports) {
  module.exports = RESUME_DATA;
}
