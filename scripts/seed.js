require("dotenv").config();
const mongoose = require("mongoose");
const Project = require("../models/Project");
const Experience = require("../models/Experience");

const experiencesData = [
  {
    title: "Co-Founder & Fullstack Engineer",
    company: "Strix Devs",
    location: "Remote",
    period: "2025 - Present",
    description: [
      "Co-founded Strix Devs and actively leading development of scalable SaaS and client-based web applications.",
      "Currently leading the development of 'Axion Electronics', a production-grade e-commerce platform focused on performance, security, and clean architecture.",
      "Designed and implemented a modular backend system using Node.js, Prisma, and PostgreSQL with strong focus on scalability and maintainability.",
      "Integrated Clerk authentication with secure role-based access control and protected API architecture.",
      "Optimized system performance through proper database structuring, query optimization, and backend design patterns.",
      "Planning and implementing Redis caching and queue-based background processing for orders, emails, and async workflows.",
      "Responsible for system design, deployment strategy, and end-to-end product engineering.",
    ],
    techStack: [
      "Next.js",
      "Node.js",
      "Express.js",
      "Prisma",
      "PostgreSQL",
      "Clerk",
      "Redis (In Progress)",
      "Queue System (BullMQ)",
      "Docker",
    ],
  },
  {
    title: "Backend Developer & Team Lead (R3A2)",
    company: "R3A2 Development Team",
    location: "Remote",
    period: "2025 - Present",
    description: [
      "Leading backend development efforts and defining API architecture standards across team projects.",
      "Designing and developing scalable REST APIs using Node.js, Express, Sequelize, and SQL databases.",
      "Responsible for database schema design, query optimization, and data modeling for production systems.",
      "Managing team workflows including task distribution, code reviews, and development planning.",
      "Ensuring code quality, clean architecture principles, and maintainable backend structure.",
      "Mentoring junior developers and guiding backend best practices within the team.",
    ],
    techStack: [
      "Node.js",
      "Express.js",
      "SQL",
      "Sequelize",
      "REST API Design",
      "System Design",
      "Git & GitHub",
    ],
  },
  {
    title: "Fullstack Engineer",
    company: "Perseverance Enterprise Private Limited",
    location: "Remote",
    period: "March, 2025 - June, 2025",
    description: [
      "Developed and maintained vendor-facing dashboards, authentication systems, and dynamic UI modules.",
      "Integrated Clerk authentication with secure webhook-based backend workflows.",
      "Worked with Supabase for real-time database operations and backend services.",
      "Collaborated in Agile development cycles with cross-functional engineering teams.",
      "Improved application performance, structure, and UI consistency across multiple modules.",
      "Participated in system discussions, feature planning, and production-level deployments.",
    ],
    techStack: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "Supabase",
      "Redis",
      "Clerk",
      "Docker",
    ],
  },
  {
    title: "Web Developer Intern",
    company: "Omega Soft BD",
    location: "Remote",
    period: "Nov, 2024 – Feb, 2025",
    description: [
      "Contributed to frontend improvements and UI bug fixes in production applications.",
      "Worked in a collaborative development environment using Git-based workflows.",
      "Built and maintained React components and assisted in feature development.",
      "Supported backend integration tasks using Node.js and MongoDB.",
      "Adapted quickly to modern development practices and team workflows.",
    ],
    techStack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "TailwindCSS",
    ],
  },
];

const projectsData = [
  {
    title: "Axion Electronics",
    description:
      "Production-grade e-commerce platform built with scalable architecture, secure authentication, optimized backend, and modular system design. Focused on performance, security, and real-world deployment readiness.",
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Prisma",
      "PostgreSQL",
      "Clerk",
      "Stripe",
      "Redis (In Progress)",
      "Queue System",
    ],
    image: "https://i.ibb.co.com/Z68CCtn/AKARSKIHOME.png",
    liveURL: "https://axion-electronics.vercel.app/",
  },
  {
    title: "CallBell",
    description:
      "QR-based real-time voice and video calling platform enabling instant, secure communication with enterprise-grade encryption, global connectivity, and usage-based pricing plans.",
    tech: [
      "React.js",
      "TypeScript",
      "Redux",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "LiveKit",
      "PayGic",
      "Razorpay",
    ],
    image: "https://i.ibb.co.com/Z68CCtn/AKARSKIHOME.png",
    liveURL: "#",
  },
  {
    title: "Sewamahe",
    description:
      "Real-time expert consultation platform enabling users to connect with verified professionals through secure HD video calls, instant matching system, and transparent usage-based pricing.",
    tech: [
      "React.js",
      "TypeScript",
      "Redux",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "LiveKit",
      "PayGic",
      "Razorpay",
    ],
    image: "https://i.ibb.co.com/Z68CCtn/AKARSKIHOME.png",
    liveURL: "#",
  },
  {
    title: "AKATSUKI",
    description:
      "Anime streaming and e-commerce platform with secure payment integration including Stripe, PayPal, and SSLCommerz. Built for high-performance content delivery and smooth user experience.",
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe",
      "PayPal",
      "SSLCommerz",
    ],
    image: "https://i.ibb.co.com/Z68CCtn/AKARSKIHOME.png",
    liveURL: "https://akatsuki-ivory.vercel.app/",
    githubLink: "https://github.com/OHshajim/Akatsuki",
  },
  {
    title: "Prime Pix",
    description:
      "Modern full-featured eCommerce application with authentication, product management, shopping cart, and secure payment integration.",
    tech: ["Next.js", "TypeScript", "Sanity.io", "Stripe", "ShadCN UI"],
    image: "https://i.ibb.co/rfHzjDQm/Prime-Pix.png",
    liveURL: "https://prime-pix-omega.vercel.app/",
    githubLink: null,
  },
  {
    title: "LifeCare",
    description:
      "Medical camp management system allowing users to register, participate, and securely complete payments for healthcare events.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe",
      "Material Tailwind",
    ],
    image: "https://i.ibb.co/54xZ3JD/1718206699859.jpg",
    liveURL: "https://lifecare-529a0.web.app/",
    githubLink: "https://github.com/OHshajim/LifeCare-Client",
  },
  {
    title: "FusionDine",
    description:
      "Restaurant management system with full order handling, menu management, and admin control features.",
    tech: ["React.js", "Express.js", "Node.js", "MongoDB", "DaisyUI"],
    image: "https://i.ibb.co/KGrY1bS/1716484112116.jpg",
    liveURL: "https://a11-b9.web.app/",
    githubLink: "https://github.com/OHshajim/FusionDine-Client",
  },
  {
    title: "SAFAR",
    description:
      "Tourism platform enabling users to explore packages, book trips, and manage travel-related services efficiently.",
    tech: ["React.js", "Express.js", "Node.js", "MongoDB", "DaisyUI"],
    image: "https://i.ibb.co/BPXCvGm/1714716187117.jpg",
    liveURL: "https://b9-a10-tourism.web.app",
    githubLink: "https://github.com/OHshajim/SAFAR-Client",
  },
  {
    title: "Crestiq Vibe",
    description:
      "Real estate management platform for listing properties, browsing listings, and managing property-related workflows.",
    tech: ["React.js", "Express.js", "Node.js", "MongoDB", "DaisyUI"],
    image: "https://i.ibb.co/cvKHJSG/Screenshot-2024-09-01-182555.png",
    liveURL: "https://b9-a9-real-state-538e0.web.app/",
    githubLink: "https://github.com/OHshajim/Crestiq-Vibe",
  },
];

function withOrder(items) {
  return items.map((doc, order) => ({ ...doc, order }));
}

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("Missing MONGODB_URI");
    process.exit(1);
  }

  await mongoose.connect(uri);

  await Promise.all([Project.deleteMany({}), Experience.deleteMany({})]);

  await Project.insertMany(withOrder(projectsData));
  await Experience.insertMany(withOrder(experiencesData));

  console.log(
    `Seeded ${projectsData.length} projects and ${experiencesData.length} experiences (collections replaced).`
  );

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
