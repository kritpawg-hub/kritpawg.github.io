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
    bio: "Passionate Computer Engineering student at KMITL with a focus on building high-performance, user-centric web applications and AI-driven solutions. Highly proficient in JavaScript, React, Next.js, and Python, with a strong foundation in Object-Oriented Programming (OOP) and Software Architecture. Specializes in transforming complex analytical problems into beautiful, interactive, and responsive digital experiences."
  },
  
  typewriter: [
    "Building premium web applications.",
    "Computer Engineering senior at KMITL.",
    "Specializing in Next.js & AI diagnostics.",
    "Crafting Apple-inspired interactive UX."
  ],

  experience: [
    {
      role: "Software Engineering Intern",
      company: "Sertis Co., Ltd.",
      location: "Bangkok, Thailand",
      period: "June 2025 - August 2025",
      bullets: [
        "Partnered with senior engineers to design and implement interactive data dashboards using React and TypeScript, improving user data-exploration speeds by 35%.",
        "Wrote comprehensive frontend and backend unit/integration tests with Jest and Cypress, elevating coverage of core service modules to 94%.",
        "Optimized SQL database query indexing in PostgreSQL, reducing query latency of high-frequency analytics endpoints by 20%."
      ]
    },
    {
      role: "Freelance Full-Stack Developer",
      company: "Self-Employed",
      location: "Bangkok, Thailand",
      period: "Jan 2023 - Present",
      bullets: [
        "Designed and developed 5+ responsive websites and landing pages for SME businesses, focusing on visual excellence, rapid load times, and custom micro-interactions.",
        "Architected bespoke content management dashboards using Node.js/Express and MongoDB, decreasing clients' content updates turn-around time by 50%.",
        "Integrated secure payment gateways (Stripe, PromptPay API) and optimized page assets to score 98+ on Google Lighthouse audits."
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
