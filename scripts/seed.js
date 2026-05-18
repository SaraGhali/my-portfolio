const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// 1. Manually parse .env to populate process.env without external dependency
const envPath = path.resolve(__dirname, "../.env");
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf8");
  envContent.split("\n").forEach((line) => {
    const match = line.match(/^\s*([\w.\-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let value = match[2] || "";
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.substring(1, value.length - 1);
      }
      process.env[key] = value.trim();
    }
  });
}

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("❌ ERROR: MONGODB_URI is not defined in the environment or .env file.");
  process.exit(1);
}

// 2. Define Schemas inline to prevent ESM/CommonJS import compilation issues
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  website: { type: String, default: "" },
  city: { type: String, default: "" },
  companyName: { type: String, default: "" },
  bio: { type: String, default: "" },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  skills: { type: [String], default: [] },
  experiences: [{ role: String, company: String, period: String }],
});

const ProjectSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
  category: { type: String, required: true, enum: ["react", "angular"] },
  tags: { type: [String], default: [] },
  strategy: { type: String, required: true },
  color: { type: String, default: "#61dafb" },
  userId: { type: Number, default: 1 },
});

const ReviewSchema = new mongoose.Schema({
  projectId: { type: Number, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  body: { type: String, required: true },
  rating: { type: Number, required: true },
});

const User = mongoose.models.User || mongoose.model("User", UserSchema);
const Project = mongoose.models.Project || mongoose.model("Project", ProjectSchema);
const Review = mongoose.models.Review || mongoose.model("Review", ReviewSchema);

// 3. Mock Data
const skills = [
  "JavaScript", "TypeScript", "React", "Angular", "Next.js",
  "Node.js", "Express", "MongoDB", "PostgreSQL", "MUI",
  "Tailwind CSS", "Docker", "Git", "Figma",
];

const experiences = [
  { role: "Senior Frontend Developer", company: "Tech Corp", period: "2022 – Present" },
  { role: "Full Stack Developer", company: "StartupXYZ", period: "2020 – 2022" },
  { role: "Junior Developer", company: "WebAgency", period: "2018 – 2020" },
];

async function seed() {
  try {
    console.log("Connecting to MongoDB Atlas...");
    await mongoose.connect(MONGODB_URI);
    console.log("Connected successfully! Starting database reset & seed...");

    // Clear existing data
    await User.deleteMany({});
    await Project.deleteMany({});
    await Review.deleteMany({});
    console.log("🗑 Cleared existing users, projects, and reviews.");

    // Hash passwords
    const adminPassword = await bcrypt.hash("admin123", 10);
    const testPassword = await bcrypt.hash("password123", 10);

    // Create Main Profile (Admin User ID 1)
    const adminUser = await User.create({
      name: "Sara Mearn",
      email: "sara@mearn.dev",
      password: adminPassword,
      website: "sara-mearn.dev",
      city: "Cairo",
      companyName: "Freelance",
      bio: "I am a passionate Full Stack Developer with experience in building modern, scalable web applications using Next.js, React, Node.js, and MongoDB Atlas. I love creating beautiful, performant user interfaces and solving complex backend challenges.",
      role: "admin",
      skills,
      experiences,
    });
    console.log("👤 Created Admin/Developer Profile (Sara Mearn).");

    // Create a generic test user
    const testUser = await User.create({
      name: "Test User",
      email: "testuser@example.com",
      password: testPassword,
      website: "testuser.dev",
      city: "Cairo",
      companyName: "Freelance",
      bio: "Standard test account for submitting reviews.",
      role: "user",
      skills: ["React", "CSS"],
      experiences: [],
    });
    console.log("👤 Created Standard Test User (testuser@example.com / password123).");

    // Create React Projects (IDs 1-5)
    const reactProjects = [
      {
        id: 1,
        title: "E-Commerce Dashboard",
        body: "A robust real-time analytics dashboard for e-commerce store owners. Built with React, Redux, and ChartJS, it offers comprehensive insight into sale conversion rates, product inventory, and customer lifetime value.",
        category: "react",
        tags: ["React", "Redux", "Hooks", "ChartJS"],
        strategy: "SSR",
        color: "#61dafb",
        userId: 1,
      },
      {
        id: 2,
        title: "Task Management Web App",
        body: "A collaborative Kanban-style task manager designed for remote teams. Implements drag-and-drop animations, persistent state saving, and live websockets collaboration to keep everyone in sync.",
        category: "react",
        tags: ["React", "Framer Motion", "Context API"],
        strategy: "SSR",
        color: "#61dafb",
        userId: 1,
      },
      {
        id: 3,
        title: "Vibrant Music Player",
        body: "A high-fidelity HTML5 audio streaming client featuring smooth playlists transitions, custom audio equalizer controls, and automatic synchronization of lyrics during play.",
        category: "react",
        tags: ["React", "HTML5 Audio", "CSS Modules"],
        strategy: "SSR",
        color: "#61dafb",
        userId: 1,
      },
      {
        id: 4,
        title: "Real-time Chat Portal",
        body: "An encrypted messaging platform featuring public rooms and private direct messages. Designed using standard React hooks and Socket.io for immediate package delivery.",
        category: "react",
        tags: ["React", "Socket.io", "Express"],
        strategy: "SSR",
        color: "#61dafb",
        userId: 1,
      },
      {
        id: 5,
        title: "Weather & Forecast Widget",
        body: "A geo-located weather widget pulling detailed forecast variables from open meteorology APIs. Fully responsive and styled using Material Design tokens.",
        category: "react",
        tags: ["React", "MUI", "Rest API"],
        strategy: "SSR",
        color: "#61dafb",
        userId: 1,
      },
    ];

    // Create Angular Projects (IDs 11-15)
    const angularProjects = [
      {
        id: 11,
        title: "Enterprise Inventory Manager",
        body: "A heavy-duty corporate tool for tracking warehouse inventory levels, issuing purchase requests, and managing supply chains. Fully optimized using RxJS state trees.",
        category: "angular",
        tags: ["Angular", "RxJS", "NgRx", "TypeScript"],
        strategy: "ISR",
        color: "#dd0031",
        userId: 1,
      },
      {
        id: 12,
        title: "Fitness Tracker Application",
        body: "A complete routine tracker for athletes. Connects directly to external API sources to chart calorie burns, target muscle splits, and historical progress lines.",
        category: "angular",
        tags: ["Angular", "RxJS", "Material", "TypeScript"],
        strategy: "ISR",
        color: "#dd0031",
        userId: 1,
      },
      {
        id: 13,
        title: "Crypto Market Monitor",
        body: "An Angular single page application pulling immediate cryptocurrency exchange rates. Uses reactive architecture (RxJS streams) to feed real-time charts.",
        category: "angular",
        tags: ["Angular", "RxJS", "Highcharts", "TypeScript"],
        strategy: "ISR",
        color: "#dd0031",
        userId: 1,
      },
      {
        id: 14,
        title: "Document Verification API Client",
        body: "A secure, robust administrative portal designed to allow compliance officers to upload, inspect, and approve corporate identification documentation.",
        category: "angular",
        tags: ["Angular", "NgRx", "Forms", "TypeScript"],
        strategy: "ISR",
        color: "#dd0031",
        userId: 1,
      },
      {
        id: 15,
        title: "Dynamic Smart-Home Hub",
        body: "A dashboard displaying smart lighting levels, indoor temperatures, and motion cameras. Fully customizable layout utilizing modular UI structures.",
        category: "angular",
        tags: ["Angular", "RxJS", "Sass", "TypeScript"],
        strategy: "ISR",
        color: "#dd0031",
        userId: 1,
      },
    ];

    await Project.insertMany([...reactProjects, ...angularProjects]);
    console.log("📁 Inserted 10 Portfolio Projects (5 React, 5 Angular).");

    // Create Sample Reviews (Post ID 11 corresponds to Angular Project #11)
    const sampleReviews = [
      {
        projectId: 11,
        name: "Eliseo",
        email: "Eliseo@gardner.biz",
        body: "This enterprise inventory manager is absolutely top notch! The RxJS state management makes it feel incredibly snappy and the user interface design is clean and intuitive.",
        rating: 5,
      },
      {
        projectId: 11,
        name: "Jayne Kuhic",
        email: "Jayne_Kuhic@sydney.com",
        body: "Great job on the warehouse module, but I think the loading animations could be slightly smoother when changing categories.",
        rating: 4,
      },
      {
        projectId: 12,
        name: "Nikita",
        email: "Nikita@garfield.biz",
        body: "The fitness planner is amazing! The muscle split charts are exactly what I needed. Highly recommend using this layout.",
        rating: 5,
      },
      {
        projectId: 13,
        name: "Lew",
        email: "Lew@alberta.tv",
        body: "Solid reactive integration. The price updates are immediate. It would be great to add a dark-mode toggle soon though.",
        rating: 4,
      },
    ];

    await Review.insertMany(sampleReviews);
    console.log("📝 Inserted sample reviews/comments.");

    console.log("\n🎉 DATABASE SEEDING COMPLETED SUCCESSFULLY!");
    console.log("--------------------------------------------------");
    console.log("Standard Test Account:");
    console.log("  Email:    testuser@example.com");
    console.log("  Password: password123");
    console.log("Developer/Admin Profile:");
    console.log("  Email:    sara@mearn.dev");
    console.log("  Password: admin123");
    console.log("--------------------------------------------------");
  } catch (err) {
    console.error("❌ ERROR SEEDING DATABASE:", err);
  } finally {
    mongoose.connection.close();
    console.log("Database connection closed.");
    process.exit(0);
  }
}

seed();
