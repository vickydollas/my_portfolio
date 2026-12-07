const TEKADEMY_CHAT_URL =
  "https://don.doncodesautomation.online/webhook/15bdfdd6-ea9f-429b-abfa-c3a18d17dc44/chat";

export const projects = [
  {
    uid: 10,
    image: "/tekademy-ai-assistant.png",
    alt: "Tekademy AI assistant answering a question about courses",
    category: "TEKADEMY AI ASSISTANT (AI AUTOMATION)",
    description:
      "Built an AI assistant for the Tekademy e-learning platform as an automation workflow in n8n. Powered by Claude, it answers visitors' questions about courses, durations, learning format and enrolment, using a Google Doc as its knowledge base, so the team can update what it knows just by editing a document, with no code changes. Conversation history is stored in MongoDB, giving the assistant memory across messages so follow-up questions keep their context. Exposed through a secure chat webhook that only accepts requests from approved websites, and embedded right here as a live demo — click “Try it live” to chat with it.",
    tag: ["n8n", "Claude", "AI Agent", "Google Docs", "MongoDB"],
    latest: true,
    link: TEKADEMY_CHAT_URL,
    demo: {
      webhookUrl: TEKADEMY_CHAT_URL,
      fallbackUrl: TEKADEMY_CHAT_URL,
      title: "Tekademy Assistant",
      subtitle: "Live demo · built with n8n and Claude",
      placeholder: "Ask me about Tekademy…",
      initialMessages: [
        "Hi! Welcome to Tekademy. I'm your personal assistant, here to give you clarity and updates about Tekademy. What would you like to know?",
      ],
    },
  },
  {
    uid: 8,
    image: "/veejay-school-frontend.png",
    alt: "VeeJay School admin app login page",
    category: "VEEJAY SCHOOL — ADMIN APP (FRONTEND)",
    description:
      "Engineered the admin web app for VeeJay School, a school management system that gives administrators one place to manage students, parents, staff, classes, results and fees. Built a complete authentication flow against my own Flask API — sign-up with 6-digit email confirmation, login, logout and password reset — using Next.js Server Actions, with JWTs kept in httpOnly cookies and a proxy route guard that silently refreshes expired sessions before the page renders. Designed a responsive admin dashboard and a Roles & Permissions page with Radix UI dialogs, backed by a data-access layer so pages can move from sample data to the live API without touching components. In progress: authentication works end to end against the live API, while the dashboard pages are being connected.",
    tag: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI"],
    latest: true,
    link: null,
  },
  {
    uid: 9,
    image: "/veejay-school-backend.png",
    alt: "VeeJay School REST API: live health check, passing tests and auth routes",
    category: "VEEJAY SCHOOL — REST API (BACKEND)",
    description:
      "Engineered and deployed the Flask REST API behind VeeJay School, handling authentication and role-based access control for the whole system. Implemented short-lived JWT access tokens with single-use, rotating refresh tokens, hashed 6-digit email confirmation codes, signed password-reset links, rate-limited login and protection against timing attacks. Designed a permission-based RBAC layer (4 roles, 29 permissions) enforced by a custom @permission_required decorator, so every future school feature can be protected in one line. Covered by 81 automated pytest tests and deployed to Render with PostgreSQL using infrastructure-as-code, with transactional email sent through Resend.",
    tag: ["Python", "Flask", "PostgreSQL", "SQLAlchemy", "JWT", "pytest"],
    latest: true,
    link: "https://veejay-school-api.onrender.com/api/health",
  },
  {
    uid: 1,
    image: "/hr-management.jpg",
    alt: "HR Management App dashboard",
    category: "HR MANAGEMENT APP",
    description:
      "Streamline your workforce management with an all-in-one HR solution. Easily manage employee profiles, track attendance, handle salary and payroll details, monitor employment status, and oversee holiday schedules—all from a single, intuitive platform designed to simplify daily business operations.",
    tag: ["Vue.js", "TypeScript", "Tailwind CSS"],
    latest: true,
    link: "https://vic-management-app.vercel.app",
  },

  {
    uid: 2,
    image: "/tekademy-pic.png",
    alt: "TEKADEMY",
    category: "TEKADEMY",
    description:
      "Engineered the core user interface and public-facing landing page for Tekademy, an e-learning platform featuring cross-device compatibility, student authentication, course browsing, and video streaming built with React.js. Leveraged Zustand for seamless state management across video playback and sessions, alongside TanStack Query and Axios for efficient API data fetching and server-side caching. Architected a Resource Library module allowing instructors to upload, categorize, and track learning materials with advanced filter functionality. Designed the UI for a dedicated Interview Prep section to guide students through curated job preparation content. Currently expanding the platform by actively developing an AI-powered Resume Check feature and an aggregated multi-API Job Board module",
    tag: ["React", "TypeScript", "Tanstack Query", "Zustand", "Recharts", "Axios"],
    latest: false,
    link: "https://tekademy-user-app.vercel.app",
  },
  {
    uid: 3,
    image: "/personalized-pic.png",
    alt: "Personalized Development Plan dashboard with goal progress charts",
    category: "PERSONALIZED DEVELOPMENT APP",
    description:
      "Engineered a Personalized Development Plan platform that helps employees and managers track career growth in one place. Staff set short-, mid- and long-term goals (3 to 24 months) across career aspirations, areas of interest, and mentorship and skill building, with ApexCharts donut charts showing what is completed, ongoing or not started. The app also covers skill assessments, training schedules and a task and deliverables tracker, with filters by level, department, quarter and year. Designed with a clean, responsive interface that works smoothly across devices.",
    tag: ["Vue.js", "Tailwind CSS", "JavaScript", "Apexcharts"],
    latest: false,
    link: "https://personalized-development-app.vercel.app/",
  },
  {
    uid: 4,
    image: "/e-commerce-pic.png",
    alt: "e-commerce",
    category: "E-COMMERCE WEBSITE",
    description:
      "Engineered a feature-rich e-commerce web application featuring secure Google authentication for a streamlined user sign-in experience. Built an interactive shopping cart system that allows users to effortlessly add, adjust, and remove items before proceeding through a seamless checkout and payment process. Designed with a clean, modern UI/UX to deliver an intuitive and visually engaging shopping experience optimized across all devices.",
    tag: ["Nuxt.js", "Tailwind CSS", "TypeScript"],
    latest: false,
    link: "https://e-commerce-nuxt-js.vercel.app"
  },
  {
    uid: 5,
    image: "/wild-oasis.png",
    alt: "Cabins",
    category: "LUXURY CABIN HOME",
    description:
      "Engineered a full-stack luxury cabin booking platform that enables users to explore detailed cabin listings, filter by locations, and reserve stays seamlessly. Integrated Google OAuth authentication for secure, frictionless user sign-in and account management. Architected a robust database layer using Turso and Drizzle ORM to efficiently store and manage user profiles, cabin availability, and reservation records with high performance and reliability.",
    tag: ["Next.js", "Tailwind CSS", "TypeScript", "Turso", "Drizzle ORM"],
    latest: false,
    link: "https://github.com/vickydollas/next-js-app",
  },
  {
    uid: 6,
    image: "/studydesk-1.png",
    alt: "StudyDesk Personal Semester Dashboard",
    category: "PRODUCTIVITY APP",
    description:
      "Built a personal semester dashboard to track courses, tasks, and academic progress. A real tool I use myself — born out of a need to stay organized during my postgraduate studies.",
    tag: ["React", "Vite", "CSS Modules"],
    latest: false,
    link: "https://studydesk-rose.vercel.app/dashboard",
  },
  // {
  //   uid: 7,
  //   image: "/pugzverse-1.png",
  //   alt: "Pugsverse Memecoin Website",
  //   category: "MEMECOIN LANDING PAGE",
  //   description:
  //     "Built a landing page for a memecoin project, designed to capture the fun, hype-driven energy of the crypto community while driving token awareness and community growth.",
  //   tag: ["HTML", "CSS", "JavaScript"],
  //   latest: false,
  //   link: "https://pugzverse.netlify.app/",
  // },
];
