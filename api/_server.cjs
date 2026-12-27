"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// server/src/index.ts
var index_exports = {};
__export(index_exports, {
  app: () => app,
  createApp: () => createApp,
  default: () => index_default
});
module.exports = __toCommonJS(index_exports);
var import_express15 = __toESM(require("express"), 1);
var import_cors = __toESM(require("cors"), 1);

// server/src/errors.ts
var HttpError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = "HttpError";
  }
  status;
};
function badRequest(message) {
  return new HttpError(400, message);
}
function notFound(message = "Not found.") {
  return new HttpError(404, message);
}
function unauthorized(message = "Authentication required.") {
  return new HttpError(401, message);
}
function forbidden(message = "You do not have permission to do that.") {
  return new HttpError(403, message);
}

// server/src/routes/auth.ts
var import_express = require("express");
var import_zod = require("zod");

// server/src/db.ts
var import_client = require("@libsql/client");

// server/src/auth.ts
var import_bcryptjs = __toESM(require("bcryptjs"), 1);
var import_jsonwebtoken = __toESM(require("jsonwebtoken"), 1);
var BCRYPT_ROUNDS = 10;
function jwtSecret() {
  const secret = process.env["JWT_SECRET"] ?? "";
  if (!secret) {
    if (process.env["NODE_ENV"] === "production") {
      console.warn("[learnhub] JWT_SECRET is not set \u2014 falling back to the insecure dev secret. Set JWT_SECRET before deploying.");
    }
    return "dev-only-insecure-secret";
  }
  return secret;
}
function hashPassword(plain) {
  return import_bcryptjs.default.hash(plain, BCRYPT_ROUNDS);
}
function verifyPassword(plain, hash) {
  return import_bcryptjs.default.compare(plain, hash);
}
function signToken(payload) {
  return import_jsonwebtoken.default.sign(payload, jwtSecret(), { expiresIn: "7d" });
}
function verifyToken(token) {
  try {
    const decoded = import_jsonwebtoken.default.verify(token, jwtSecret());
    if (typeof decoded === "object" && decoded !== null && typeof decoded.sub === "string") {
      return { sub: decoded.sub, role: decoded.role };
    }
    return null;
  } catch {
    return null;
  }
}
function readToken(req) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) return null;
  return header.slice("Bearer ".length).trim() || null;
}
async function requireAuth(req, _res, next) {
  try {
    const token = readToken(req);
    if (!token) throw unauthorized("Sign in to continue.");
    const payload = verifyToken(token);
    if (!payload) throw unauthorized("Your session is invalid or expired. Sign in again.");
    const row = await db().then((client2) => findUserById(client2, payload.sub));
    if (!row) throw unauthorized("Your session is invalid or expired. Sign in again.");
    req.user = {
      id: row.id,
      name: row.name,
      email: row.email,
      role: row.role,
      active: Number(row.active) === 1
    };
    next();
  } catch (error) {
    next(error);
  }
}
function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user) {
      next(unauthorized("Sign in to continue."));
      return;
    }
    if (!roles.includes(req.user.role)) {
      next(forbidden("You do not have permission to do that."));
      return;
    }
    next();
  };
}
function requireActive(req, _res, next) {
  if (!req.user) {
    next(unauthorized("Sign in to continue."));
    return;
  }
  if (!req.user.active) {
    next(forbidden("This account has been deactivated."));
    return;
  }
  next();
}
var requireStudent = [requireAuth, requireRole("student"), requireActive];
async function optionalAuth(req, _res, next) {
  try {
    const token = readToken(req);
    if (token) {
      const payload = verifyToken(token);
      if (payload) {
        const row = await db().then((client2) => findUserById(client2, payload.sub));
        if (row) {
          req.user = {
            id: row.id,
            name: row.name,
            email: row.email,
            role: row.role,
            active: Number(row.active) === 1
          };
        }
      }
    }
    next();
  } catch (error) {
    next(error);
  }
}

// server/src/port-seed.ts
var portCategories = [
  "Web Development",
  "UI/UX Design",
  "Data Science",
  "Business",
  "Marketing",
  "Photography",
  "Personal Development",
  "Mobile Development",
  "Cybersecurity",
  "Cloud Computing"
];
var categoryImages = {
  "Web Development": "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80",
  "UI/UX Design": "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
  "Data Science": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  "Business": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
  "Marketing": "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800&q=80",
  "Photography": "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80",
  "Personal Development": "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80",
  "Mobile Development": "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
  "Cybersecurity": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
  "Cloud Computing": "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80"
};
var quizBank = {
  "Web Development": [
    { prompt: "Which HTML element is the correct container for JavaScript?", options: ["<script>", "<javascript>", "<js>", "<code>"], correct: 0 },
    { prompt: "Which CSS property controls text size?", options: ["font-weight", "text-size", "font-size", "text-style"], correct: 2 },
    { prompt: "What does the React useEffect hook do?", options: ["Renders a component", "Manages side effects", "Creates state", "Routes pages"], correct: 1 },
    { prompt: "What is the correct way to declare a JavaScript variable?", options: ["variable x = 5", "v x = 5", "let x = 5", "declare x = 5"], correct: 2 },
    { prompt: "Which HTTP method is used to submit form data?", options: ["GET", "PUT", "POST", "DELETE"], correct: 2 }
  ],
  "UI/UX Design": [
    { prompt: "What is a wireframe?", options: ["A finished design", "A low-fidelity layout sketch", "A colour palette", "A font specimen"], correct: 1 },
    { prompt: "What does UX stand for?", options: ["User Extension", "Universal Experience", "User Experience", "Unified Exchange"], correct: 2 },
    { prompt: "Which principle involves grouping related items visually?", options: ["Proximity", "Contrast", "Alignment", "Repetition"], correct: 0 },
    { prompt: "What is a design system?", options: ["A project management tool", "A set of reusable components and guidelines", "A type of wireframe", "An animation library"], correct: 1 },
    { prompt: "What is the primary purpose of user research?", options: ["Pick colours", "Understand user needs and behaviours", "Write code", "Create logos"], correct: 1 }
  ],
  "Data Science": [
    { prompt: "Which Python library is used for data manipulation?", options: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn"], correct: 1 },
    { prompt: "What is a data frame?", options: ["A chart type", "A database table", "A 2D tabular data structure", "A Python loop"], correct: 2 },
    { prompt: "What does CSV stand for?", options: ["Comma Separated Values", "Column Stored Values", "Computed Summary Values", "Central Statistics View"], correct: 0 },
    { prompt: "Which chart type is best for showing distribution?", options: ["Pie chart", "Bar chart", "Histogram", "Line chart"], correct: 2 },
    { prompt: "What is the purpose of data cleaning?", options: ["Adding more data", "Removing errors and inconsistencies", "Visualising data", "Building models"], correct: 1 }
  ],
  default: [
    { prompt: "What is the best first step when starting a project?", options: ["Write all the code", "Understand the requirements", "Publish the project", "Skip planning"], correct: 1 },
    { prompt: "Why do we break a project into smaller parts?", options: ["To make it harder", "To avoid testing", "To make it easier to manage and reuse", "To remove requirements"], correct: 2 },
    { prompt: "What is a useful way to validate your work?", options: ["Test it against requirements", "Assume it works", "Ignore feedback", "Only change colours"], correct: 0 },
    { prompt: "What makes an effective learning practice?", options: ["Memorising without practice", "Avoiding questions", "Skipping fundamentals", "Applying concepts in small projects"], correct: 3 },
    { prompt: "How should you respond to constructive feedback?", options: ["Ignore it", "Review it and improve your work", "Delete your work", "Stop learning"], correct: 1 }
  ]
};
function getQuiz(category) {
  return (quizBank[category] ?? quizBank["default"]).map((q) => ({ ...q, options: [...q.options] }));
}
function lessonContent(title) {
  return `In this lesson, we explore ${title.toLowerCase()}. Start with the core principles, follow the demonstration, and apply what you have learned to your own project.

Practice: write down three key takeaways. Build a small example, compare the result with your learning objectives, and reflect on what you would improve.`;
}
function makeLessons(id, titles) {
  return titles.map((title, i) => ({
    id: `${id}-${i}`,
    title,
    content: lessonContent(title),
    video: "https://www.youtube-nocookie.com/embed/Ke90Tje7VS0",
    image: "",
    duration: 12 + i * 4
  }));
}
var seeds = [
  ["react", "React: From Zero to Hero", "Web Development", "inst-sarah", "Sarah Johnson", "Intermediate", ["Welcome to your React journey", "Components and JSX", "Props and state", "Working with React hooks", "Building your first application", "Putting it all together"]],
  ["javascript", "Modern JavaScript Masterclass", "Web Development", "inst-sarah", "Sarah Johnson", "Intermediate", ["JavaScript essentials", "Functions and scope", "Arrays and objects", "Asynchronous JavaScript", "Building a project"]],
  ["typescript", "TypeScript in Practice", "Web Development", "inst-david", "David Chen", "Intermediate", ["TypeScript basics", "Types and interfaces", "Generics", "Decorators", "Real-world TypeScript"]],
  ["nextjs", "Next.js Full-Stack Development", "Web Development", "inst-sarah", "Sarah Johnson", "Advanced", ["Next.js fundamentals", "Server components", "Data fetching", "Deployment", "Performance"]],
  ["css", "CSS Mastery: Layouts and Animation", "Web Development", "inst-alex", "Alex Morgan", "Beginner", ["Box model and selectors", "Flexbox and Grid", "Transitions and animations", "Responsive design", "CSS architecture"]],
  ["nodejs", "Node.js Backend Development", "Web Development", "inst-david", "David Chen", "Intermediate", ["Node.js basics", "Express.js", "REST APIs", "Authentication", "Database integration"]],
  ["graphql", "GraphQL APIs", "Web Development", "inst-david", "David Chen", "Advanced", ["GraphQL fundamentals", "Schemas and resolvers", "Mutations", "Subscriptions", "GraphQL at scale"]],
  ["webperf", "Web Performance Optimisation", "Web Development", "inst-sarah", "Sarah Johnson", "Advanced", ["Core web vitals", "Lazy loading", "Caching strategies", "Bundle analysis", "Performance budgets"]],
  ["ux", "UI/UX Design Fundamentals", "UI/UX Design", "inst-alex", "Alex Morgan", "Beginner", ["Thinking like a designer", "Understanding your users", "Wireframes and flows", "Visual design principles", "Prototyping and testing"]],
  ["figma", "Design Systems in Figma", "UI/UX Design", "inst-alex", "Alex Morgan", "Intermediate", ["Design system foundations", "Colours and typography", "Building components", "Variables and variants", "Sharing your system"]],
  ["motion", "Motion Design for the Web", "UI/UX Design", "inst-alex", "Alex Morgan", "Intermediate", ["Animation principles", "Micro-interactions", "Transitions", "Lottie and SVG", "Motion in design systems"]],
  ["uxresearch", "User Research Methods", "UI/UX Design", "inst-rachel", "Rachel Adams", "Beginner", ["Why research matters", "Interview techniques", "Usability testing", "Surveys and analytics", "Synthesising findings"]],
  ["accessibility", "Accessible Design", "UI/UX Design", "inst-alex", "Alex Morgan", "Beginner", ["Why accessibility matters", "WCAG guidelines", "Colour and contrast", "Keyboard navigation", "Screen reader testing"]],
  ["prototype", "Advanced Prototyping", "UI/UX Design", "inst-alex", "Alex Morgan", "Advanced", ["High-fidelity prototyping", "Interactive states", "Handoff to development", "User testing prototypes", "Iterating on feedback"]],
  ["python", "Python for Data Science", "Data Science", "inst-david", "David Chen", "Beginner", ["Getting started with Python", "Working with data", "Exploring with pandas", "Data visualisation", "Your first data project"]],
  ["ml", "Machine Learning Foundations", "Data Science", "inst-david", "David Chen", "Intermediate", ["What is machine learning?", "Supervised learning", "Unsupervised learning", "Model evaluation", "Building a classifier"]],
  ["sql", "SQL for Data Analysis", "Data Science", "inst-david", "David Chen", "Beginner", ["Database basics", "SELECT fundamentals", "Joins and aggregations", "Subqueries", "Real-world analysis"]],
  ["datavis", "Data Visualisation with Python", "Data Science", "inst-david", "David Chen", "Intermediate", ["Matplotlib basics", "Seaborn", "Interactive charts", "Dashboards", "Storytelling with data"]],
  ["stats", "Statistics for Data Science", "Data Science", "inst-rachel", "Rachel Adams", "Beginner", ["Descriptive statistics", "Probability", "Hypothesis testing", "Regression", "Practical statistics"]],
  ["nlp", "Natural Language Processing", "Data Science", "inst-david", "David Chen", "Advanced", ["Text preprocessing", "Bag of words", "Sentiment analysis", "Transformers", "Building an NLP pipeline"]],
  ["business", "Business Strategy Essentials", "Business", "inst-rachel", "Rachel Adams", "Beginner", ["Finding your opportunity", "Understanding your market", "Business models", "Measuring success"]],
  ["finance", "Finance for Non-Finance Managers", "Business", "inst-rachel", "Rachel Adams", "Beginner", ["Reading financial statements", "Budgeting basics", "Cash flow", "Pricing strategy", "Financial decisions"]],
  ["leadership", "Leadership and Management", "Business", "inst-rachel", "Rachel Adams", "Intermediate", ["Leadership styles", "Building teams", "Giving feedback", "Managing conflict", "Strategic thinking"]],
  ["startup", "The Lean Startup", "Business", "inst-rachel", "Rachel Adams", "Intermediate", ["Minimum viable product", "Build-measure-learn", "Pivoting", "Growth metrics", "Fundraising basics"]],
  ["negotiation", "Negotiation Skills", "Business", "inst-rachel", "Rachel Adams", "Beginner", ["Principles of negotiation", "Preparation", "BATNA", "Active listening", "Closing deals"]],
  ["marketing", "Digital Marketing Foundations", "Marketing", "inst-rachel", "Rachel Adams", "Beginner", ["Knowing your audience", "Content that connects", "Search fundamentals", "Measuring campaigns"]],
  ["seo", "SEO: Rank Higher on Google", "Marketing", "inst-rachel", "Rachel Adams", "Beginner", ["How search engines work", "Keyword research", "On-page SEO", "Link building", "Technical SEO"]],
  ["social", "Social Media Marketing", "Marketing", "inst-rachel", "Rachel Adams", "Beginner", ["Platform strategy", "Content creation", "Community management", "Paid social", "Analytics"]],
  ["email", "Email Marketing That Works", "Marketing", "inst-james", "James Wilson", "Beginner", ["List building", "Writing subject lines", "Segmentation", "Automation", "Measuring performance"]],
  ["photo", "Photography: Tell Your Story", "Photography", "inst-james", "James Wilson", "Beginner", ["Understanding light", "Composition essentials", "Working with your camera", "Editing your story"]],
  ["portrait", "Portrait Photography", "Photography", "inst-james", "James Wilson", "Intermediate", ["Portrait lighting", "Posing techniques", "Working with natural light", "Studio photography", "Post-processing portraits"]],
  ["street", "Street Photography", "Photography", "inst-james", "James Wilson", "Beginner", ["The street mindset", "Camera settings for the street", "Finding your subjects", "Ethics", "Building a street portfolio"]],
  ["editing", "Photo Editing with Lightroom", "Photography", "inst-james", "James Wilson", "Beginner", ["Lightroom interface", "Colour grading", "Exposure and contrast", "Presets", "Export and sharing"]],
  ["growth", "Build Better Learning Habits", "Personal Development", "inst-rachel", "Rachel Adams", "Beginner", ["Setting meaningful goals", "Designing your routine", "Focus and deep work", "Reflecting and improving"]],
  ["productivity", "Deep Work and Productivity", "Personal Development", "inst-rachel", "Rachel Adams", "Beginner", ["The case for deep work", "Eliminating distractions", "Time blocking", "Energy management", "Saying no strategically"]],
  ["communication", "Communication Skills", "Personal Development", "inst-rachel", "Rachel Adams", "Beginner", ["Listening actively", "Speaking with clarity", "Written communication", "Presenting your ideas", "Difficult conversations"]],
  ["mindset", "Growth Mindset in Practice", "Personal Development", "inst-rachel", "Rachel Adams", "Beginner", ["Fixed vs growth mindset", "Embracing challenges", "Learning from failure", "Seeking feedback", "Building resilience"]],
  ["mobile", "Build Your First Mobile App", "Mobile Development", "inst-sarah", "Sarah Johnson", "Intermediate", ["Mobile fundamentals", "Building screens", "Navigation and state", "Testing your app"]],
  ["reactnative", "React Native Essentials", "Mobile Development", "inst-sarah", "Sarah Johnson", "Intermediate", ["React Native setup", "Core components", "Navigation", "Device APIs", "Publishing your app"]],
  ["flutter", "Flutter & Dart Foundations", "Mobile Development", "inst-sarah", "Sarah Johnson", "Beginner", ["Dart basics", "Flutter widgets", "Layouts", "State management", "App deployment"]],
  ["pwa", "Progressive Web Apps", "Mobile Development", "inst-sarah", "Sarah Johnson", "Intermediate", ["Service workers", "Caching strategies", "Offline support", "Push notifications", "PWA performance"]],
  ["security", "Cybersecurity Essentials", "Cybersecurity", "inst-david", "David Chen", "Beginner", ["Security fundamentals", "Understanding threats", "Protecting accounts", "Security in practice"]],
  ["ethical", "Ethical Hacking Basics", "Cybersecurity", "inst-david", "David Chen", "Intermediate", ["Penetration testing concepts", "Reconnaissance", "Vulnerability scanning", "Exploitation basics", "Responsible disclosure"]],
  ["network", "Network Security", "Cybersecurity", "inst-david", "David Chen", "Intermediate", ["Network protocols", "Firewalls and IDS", "VPNs", "Packet analysis", "Securing your network"]],
  ["appsec", "Application Security", "Cybersecurity", "inst-david", "David Chen", "Advanced", ["OWASP Top 10", "Injection attacks", "Authentication flaws", "Secure coding", "Security testing"]],
  ["cryptography", "Cryptography Fundamentals", "Cybersecurity", "inst-david", "David Chen", "Intermediate", ["Symmetric encryption", "Public key cryptography", "Hashing", "TLS/SSL", "Cryptography in practice"]],
  ["cloud", "Cloud Computing Foundations", "Cloud Computing", "inst-david", "David Chen", "Beginner", ["What is cloud computing?", "Core cloud services", "Architecture essentials", "Deploying responsibly"]],
  ["aws", "AWS for Developers", "Cloud Computing", "inst-david", "David Chen", "Intermediate", ["AWS core services", "EC2 and S3", "Lambda and serverless", "RDS and databases", "IAM and security"]],
  ["devops", "DevOps and CI/CD", "Cloud Computing", "inst-sarah", "Sarah Johnson", "Intermediate", ["DevOps principles", "Git workflows", "CI/CD pipelines", "Docker basics", "Kubernetes intro"]],
  ["terraform", "Infrastructure as Code", "Cloud Computing", "inst-david", "David Chen", "Advanced", ["IaC concepts", "Terraform basics", "Modules and state", "Multi-cloud with Terraform", "IaC best practices"]]
];
var photoUrl = (id) => `https://images.unsplash.com/photo-${id}?w=800&q=80`;
var verifiedPool = [
  "1461749280684-dccba630e2f6",
  "1498050108023-c5249f4df085",
  "1517180102446-f3ece451e9d8",
  "1542831371-29b0f74f9713",
  "1487058792275-0ad4aaf24ca7",
  "1587620962725-abab7fe55159",
  "1618477388954-7852f32655ec",
  "1547658719-da2b51169166",
  "1581291518857-4e27b48ff24e",
  "1558655146-d09347e92766",
  "1561070791-2526d30994b5",
  "1524578271613-d550eacf6090",
  "1551288049-bebda4e38f71",
  "1543286386-713bdd548da4",
  "1454165804606-c3d57bc86b40",
  "1486406146926-c627a92ad1ab",
  "1556761175-b413da4baf72",
  "1521791136064-7986c2920216",
  "1600880292203-757bb62b4baf",
  "1460925895917-afdab827c52f",
  "1542744094-24638eff58bb",
  "1516035069371-29a1b244cc32",
  "1526170375885-4d8ecf77b99f",
  "1506126613408-eca07ce68773",
  "1499209974431-9dddcece7f88",
  "1523240795612-9a054b0db644",
  "1517245386807-bb43f82c33c4",
  "1531482615713-2afd69097998",
  "1556656793-08538906a9f8",
  "1451187580459-43490279c0fa",
  "1560472354-b33ff0c44a43",
  "1553877522-43269d4ea984",
  "1627398242454-45a1465c2479",
  "1507003211169-0a1dd7228f2d",
  "1533750349088-cd871a92f312",
  "1502920917128-1aa500764cbd",
  "1517048676732-d65bc937f952",
  "1512941937669-90a1b58e7e9c",
  "1550751827-4bd374c3f58b",
  "1544197150-b99a580bb7a8",
  "1471341971476-ae15ff5dd4ea",
  "1504639725590-34d0984388bd",
  "1550439062-609e1531270e",
  "1555066931-4365d14bab8c",
  "1522202176988-66273c2fd55f",
  "1519389950473-47ba0277781c",
  "1509062522246-3755977927d7",
  "1591696205602-2f950c417cb9"
];
var topicalCovers = {
  react: "1498050108023-c5249f4df085",
  javascript: "1461749280684-dccba630e2f6",
  typescript: "1542831371-29b0f74f9713",
  nextjs: "1587620962725-abab7fe55159",
  css: "1517180102446-f3ece451e9d8",
  nodejs: "1550439062-609e1531270e",
  graphql: "1618477388954-7852f32655ec",
  webperf: "1504639725590-34d0984388bd",
  ux: "1581291518857-4e27b48ff24e",
  figma: "1547658719-da2b51169166",
  motion: "1531482615713-2afd69097998",
  uxresearch: "1517245386807-bb43f82c33c4",
  accessibility: "1523240795612-9a054b0db644",
  prototype: "1524578271613-d550eacf6090",
  python: "1551288049-bebda4e38f71",
  ml: "1543286386-713bdd548da4",
  sql: "1555066931-4365d14bab8c",
  datavis: "1553877522-43269d4ea984",
  stats: "1454165804606-c3d57bc86b40",
  nlp: "1487058792275-0ad4aaf24ca7",
  business: "1507003211169-0a1dd7228f2d",
  finance: "1556761175-b413da4baf72",
  leadership: "1600880292203-757bb62b4baf",
  startup: "1486406146926-c627a92ad1ab",
  negotiation: "1521791136064-7986c2920216",
  marketing: "1533750349088-cd871a92f312",
  seo: "1460925895917-afdab827c52f",
  social: "1542744094-24638eff58bb",
  email: "1499209974431-9dddcece7f88",
  photo: "1502920917128-1aa500764cbd",
  portrait: "1471341971476-ae15ff5dd4ea",
  street: "1516035069371-29a1b244cc32",
  editing: "1526170375885-4d8ecf77b99f",
  growth: "1517048676732-d65bc937f952",
  productivity: "1506126613408-eca07ce68773",
  communication: "1519389950473-47ba0277781c",
  mindset: "1499209974431-9dddcece7f88",
  mobile: "1512941937669-90a1b58e7e9c",
  reactnative: "1556656793-08538906a9f8",
  flutter: "1519389950473-47ba0277781c",
  pwa: "1517180102446-f3ece451e9d8",
  security: "1550751827-4bd374c3f58b",
  network: "1560472354-b33ff0c44a43",
  cloud: "1544197150-b99a580bb7a8",
  aws: "1451187580459-43490279c0fa",
  devops: "1591696205602-2f950c417cb9"
};
var courseImages = (() => {
  const ids = seeds.map((s) => s[0]);
  const categoryOf = Object.fromEntries(seeds.map((s) => [s[0], s[2]]));
  const poolUrls = verifiedPool.map(photoUrl);
  const used = /* @__PURE__ */ new Set();
  const out = {};
  function coverFor(id) {
    const category = categoryOf[id] ?? "";
    const usedInCategory = () => new Set(ids.filter((x) => categoryOf[x] === category && out[x]).map((x) => out[x]));
    const topical = topicalCovers[id];
    if (topical) {
      const url = photoUrl(topical);
      if (!used.has(url) && !usedInCategory().has(url)) return url;
    }
    const fresh = poolUrls.find((u) => !used.has(u) && !usedInCategory().has(u));
    if (fresh) return fresh;
    return poolUrls.find((u) => !usedInCategory().has(u));
  }
  ids.forEach((id) => {
    const url = coverFor(id);
    out[id] = url;
    used.add(url);
  });
  return out;
})();
var ratings = [4.9, 4.8, 4.9, 4.8, 4.7, 4.6, 4.8, 4.9, 4.7, 4.8];
var studentCt = [
  4823,
  3241,
  5612,
  2198,
  1876,
  3410,
  2763,
  1540,
  4201,
  3987,
  2345,
  1678,
  2910,
  1432,
  3056,
  4120,
  2789,
  1934,
  2601,
  1812,
  3345,
  2456,
  1789,
  2234,
  1567,
  3890,
  2134,
  1678,
  2901,
  1456,
  3210,
  2567,
  1890,
  2345,
  1678,
  2910,
  2134,
  1456,
  2678,
  1890,
  3456,
  2789,
  2101,
  1567,
  2345,
  3678,
  2890,
  2123,
  1789,
  2456
];
var portCourses = seeds.map((s, i) => ({
  id: s[0],
  title: s[1],
  category: s[2],
  instructorId: s[3],
  instructor: s[4],
  difficulty: s[5],
  description: `Master ${s[1]}. This practical, hands-on course covers everything you need to know \u2014 from first principles through real-world applications.`,
  tags: [s[2], s[0], s[5]],
  image: courseImages[s[0]] ?? categoryImages[s[2]] ?? "",
  rating: ratings[i % ratings.length] ?? 4.8,
  students: studentCt[i] ?? 1200,
  duration: 6 + i % 8,
  status: "approved",
  rejection: "",
  lessons: makeLessons(s[0], [...s[6]]),
  questions: getQuiz(s[2]),
  passing: 80
}));
var studentNames = [
  "Alex Johnson",
  "Emma Wilson",
  "Daniel Kim",
  "Olivia Brown",
  "Noah Davis",
  "Ava Patel",
  "Liam Chen",
  "Mia Lopez",
  "Ethan Park",
  "Isabella Moore",
  "Mason Taylor",
  "Sophia Anderson",
  "Logan Thomas",
  "Amelia Jackson",
  "Lucas White",
  "Harper Harris",
  "Oliver Martin",
  "Evelyn Thompson",
  "Benjamin Garcia",
  "Abigail Martinez",
  "James Robinson",
  "Emily Clark",
  "Henry Lewis",
  "Elizabeth Lee",
  "Alexander Walker",
  "Charlotte Hall",
  "Michael Allen",
  "Mila Young",
  "Elijah Hernandez",
  "Ella King",
  "William Wright",
  "Scarlett Scott",
  "Owen Green",
  "Victoria Adams",
  "Sebastian Baker"
];
var interestPool = [
  ["Web Development", "UI/UX Design", "Data Science"],
  ["Mobile Development", "Web Development", "Cloud Computing"],
  ["Data Science", "Business", "Personal Development"],
  ["UI/UX Design", "Photography", "Marketing"],
  ["Cybersecurity", "Cloud Computing", "Web Development"],
  ["Business", "Marketing", "Personal Development"],
  ["Data Science", "Machine Learning", "Web Development"],
  ["Photography", "Personal Development", "Business"]
];
var portUsers = [
  { id: "admin", name: "Jordan Lee", email: "jordan@learnhub.demo", role: "administrator", active: true, interests: [], passwordKey: "admin123" },
  { id: "inst-sarah", name: "Sarah Johnson", email: "sarah@learnhub.demo", role: "instructor", active: true, interests: ["Web Development", "Mobile Development"], passwordKey: "instructor123" },
  { id: "inst-alex", name: "Alex Morgan", email: "alex.m@learnhub.demo", role: "instructor", active: true, interests: ["UI/UX Design", "Photography"], passwordKey: "instructor123" },
  { id: "inst-david", name: "David Chen", email: "david@learnhub.demo", role: "instructor", active: true, interests: ["Data Science", "Cybersecurity", "Cloud Computing"], passwordKey: "instructor123" },
  { id: "inst-rachel", name: "Rachel Adams", email: "rachel@learnhub.demo", role: "instructor", active: true, interests: ["Business", "Marketing", "Personal Development"], passwordKey: "instructor123" },
  { id: "inst-james", name: "James Wilson", email: "james@learnhub.demo", role: "instructor", active: true, interests: ["Photography", "Marketing"], passwordKey: "instructor123" },
  { id: "student", name: "Alex Johnson", email: "alex@learnhub.demo", role: "student", active: true, interests: ["Web Development", "UI/UX Design", "Data Science"], passwordKey: "student123" },
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `peer-${i}`,
    name: studentNames[i + 1] ?? `Student ${i + 2}`,
    email: `learner${i + 1}@learnhub.demo`,
    role: "student",
    active: i !== 12 && i !== 19,
    interests: interestPool[i % interestPool.length] ?? ["Web Development"],
    passwordKey: "password123"
  })),
  { id: "cold-1", name: "Tyler Brooks", email: "tyler@learnhub.demo", role: "student", active: true, interests: ["Cybersecurity"], passwordKey: "password123" },
  { id: "cold-2", name: "Chloe Evans", email: "chloe@learnhub.demo", role: "student", active: true, interests: ["Photography", "Marketing"], passwordKey: "password123" },
  { id: "cold-3", name: "Ryan Foster", email: "ryan@learnhub.demo", role: "student", active: true, interests: ["Data Science"], passwordKey: "password123" },
  { id: "cold-4", name: "Zoe Mitchell", email: "zoe@learnhub.demo", role: "student", active: true, interests: ["UI/UX Design", "Personal Development"], passwordKey: "password123" }
];
var baseInteractions = [
  { userId: "student", courseId: "react", weight: 5 },
  { userId: "student", courseId: "ux", weight: 4 },
  { userId: "student", courseId: "python", weight: 3 }
];
var coldInteractions = [
  { userId: "cold-1", courseId: "security", weight: 4 },
  { userId: "cold-2", courseId: "photo", weight: 3 },
  { userId: "cold-3", courseId: "python", weight: 2 }
];
var peerCourseMatrix = [];
var popularCourses = ["react", "javascript", "ux", "figma", "python", "ml", "sql", "business", "cloud", "aws", "security", "mobile", "nodejs", "marketing", "growth"];
for (let p = 0; p < 30; p++) {
  const userId = `peer-${p}`;
  const pool = [...popularCourses];
  const count = 4 + p % 5;
  const chosen = pool.sort(() => Math.sin(p * 7 + pool.indexOf(pool[0] ?? "")) - 0.5).slice(0, count);
  chosen.forEach((courseId, j) => {
    peerCourseMatrix.push([userId, courseId, j === 0 ? 5 : 2 + (p + j) % 4]);
  });
}
var portInteractions = [
  ...baseInteractions,
  ...coldInteractions,
  ...peerCourseMatrix.map(([userId, courseId, weight]) => ({ userId, courseId, weight }))
];
var portEnrolled = ["react", "ux", "python"];
var portCompleted = ["react-0", "react-1", "react-2", "react-3", "ux-0", "ux-1", "python-0"];
var portFavorites = ["figma"];

// server/src/db.ts
var SCHEMA_SQL = `
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE COLLATE NOCASE, password_hash TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('student','instructor','administrator')), active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS categories (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL UNIQUE);
CREATE TABLE IF NOT EXISTS courses (id TEXT PRIMARY KEY, title TEXT NOT NULL, description TEXT NOT NULL, category_id INTEGER NOT NULL REFERENCES categories(id), difficulty TEXT NOT NULL, instructor_id TEXT NOT NULL REFERENCES users(id), image TEXT NOT NULL DEFAULT '', rating REAL NOT NULL DEFAULT 0, rating_count INTEGER NOT NULL DEFAULT 0, students INTEGER NOT NULL DEFAULT 0, duration INTEGER NOT NULL, status TEXT NOT NULL CHECK(status IN ('draft','pending','approved','rejected')) DEFAULT 'draft', rejection TEXT NOT NULL DEFAULT '', passing INTEGER NOT NULL DEFAULT 80, tags TEXT NOT NULL DEFAULT '', created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS lessons (id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE, position INTEGER NOT NULL, title TEXT NOT NULL, content TEXT NOT NULL DEFAULT '', video TEXT NOT NULL DEFAULT '', image TEXT NOT NULL DEFAULT '', duration INTEGER NOT NULL DEFAULT 10, UNIQUE(course_id, position));
CREATE TABLE IF NOT EXISTS lesson_completions (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE, completed_at TEXT DEFAULT CURRENT_TIMESTAMP, UNIQUE(user_id, lesson_id));
CREATE TABLE IF NOT EXISTS enrollments (user_id TEXT REFERENCES users(id) ON DELETE CASCADE, course_id TEXT REFERENCES courses(id) ON DELETE CASCADE, enrolled_at TEXT DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id, course_id));
CREATE TABLE IF NOT EXISTS ratings (user_id TEXT REFERENCES users(id) ON DELETE CASCADE, course_id TEXT REFERENCES courses(id) ON DELETE CASCADE, rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5), PRIMARY KEY(user_id, course_id));
CREATE TABLE IF NOT EXISTS favorites (user_id TEXT REFERENCES users(id) ON DELETE CASCADE, course_id TEXT REFERENCES courses(id) ON DELETE CASCADE, PRIMARY KEY(user_id, course_id));
CREATE TABLE IF NOT EXISTS interactions (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE, weight REAL NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS student_interests (user_id TEXT REFERENCES users(id) ON DELETE CASCADE, category_id INTEGER REFERENCES categories(id), PRIMARY KEY(user_id, category_id));
CREATE TABLE IF NOT EXISTS quizzes (id INTEGER PRIMARY KEY AUTOINCREMENT, course_id TEXT NOT NULL UNIQUE REFERENCES courses(id) ON DELETE CASCADE, passing INTEGER NOT NULL DEFAULT 80);
CREATE TABLE IF NOT EXISTS quiz_questions (id INTEGER PRIMARY KEY AUTOINCREMENT, quiz_id INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE, position INTEGER NOT NULL, prompt TEXT NOT NULL, options TEXT NOT NULL, correct INTEGER NOT NULL, UNIQUE(quiz_id, position));
CREATE TABLE IF NOT EXISTS quiz_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, quiz_id INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE, answers TEXT NOT NULL, score INTEGER NOT NULL, passed INTEGER NOT NULL, attempted_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS student_notes (user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE, note TEXT NOT NULL DEFAULT '', updated_at TEXT DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id, lesson_id));
CREATE TABLE IF NOT EXISTS certificates (id TEXT UNIQUE NOT NULL, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE, score INTEGER NOT NULL, issued_at TEXT DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id, course_id));
CREATE TABLE IF NOT EXISTS recommendation_logs (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE, score REAL NOT NULL, method TEXT NOT NULL, reason TEXT NOT NULL, cf_score REAL NOT NULL, cbf_score REAL NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS algorithm_settings (id INTEGER PRIMARY KEY CHECK(id=1), cf_weight REAL NOT NULL DEFAULT 0.6, cbf_weight REAL NOT NULL DEFAULT 0.4, updated_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS ab_test_logs (id INTEGER PRIMARY KEY AUTOINCREMENT, variant TEXT NOT NULL, precision_at_k REAL NOT NULL, recall_at_k REAL NOT NULL, f1 REAL NOT NULL, samples INTEGER NOT NULL, run_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_interactions_user   ON interactions(user_id);
CREATE INDEX IF NOT EXISTS idx_interactions_course ON interactions(course_id);
CREATE INDEX IF NOT EXISTS idx_completions_user    ON lesson_completions(user_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_user    ON enrollments(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_user      ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_ratings_user        ON ratings(user_id);
`.trim();
var client = null;
var initPromise = null;
function defaultClient() {
  const url = process.env["TURSO_DATABASE_URL"] ?? "file:./learnhub.db";
  const authToken = process.env["TURSO_AUTH_TOKEN"];
  return authToken ? (0, import_client.createClient)({ url, authToken }) : (0, import_client.createClient)({ url });
}
function sqlString(value) {
  if (value === null) return "NULL";
  return `'${String(value).replace(/'/g, "''")}'`;
}
async function initSchema(cl) {
  const statements = SCHEMA_SQL.split(/;\s*\n/).map((chunk) => chunk.replace(/\/\*[^]*?\*\//g, "").trim()).filter((chunk) => chunk.length > 0).map((chunk) => `${chunk};`);
  await cl.batch(statements, "write");
  try {
    await cl.execute("PRAGMA foreign_keys = ON;");
  } catch {
  }
}
async function categoryIdMap(cl) {
  const result = await cl.execute("SELECT id, name FROM categories;");
  const map = /* @__PURE__ */ new Map();
  for (const row of result.rows) map.set(String(row.name), Number(row.id));
  return map;
}
async function runSeed(cl) {
  const existing = await cl.execute("SELECT COUNT(*) AS n FROM users;");
  if (Number(existing.rows[0]?.n ?? 0) > 0) return;
  const passwordCache = /* @__PURE__ */ new Map();
  async function hashFor(plain) {
    const cached = passwordCache.get(plain);
    if (cached) return cached;
    const hashed = await hashPassword(plain);
    passwordCache.set(plain, hashed);
    return hashed;
  }
  const stmts = [];
  portCategories.forEach((name, index) => {
    stmts.push(`INSERT INTO categories (id, name) VALUES (${index + 1}, ${sqlString(name)});`);
  });
  const categoryIds = new Map(portCategories.map((name, i) => [name, i + 1]));
  for (const u of portUsers) {
    const hash = await hashFor(u.passwordKey);
    stmts.push(
      `INSERT INTO users (id, name, email, password_hash, role, active) VALUES (${sqlString(u.id)}, ${sqlString(u.name)}, ${sqlString(u.email)}, ${sqlString(hash)}, ${sqlString(u.role)}, ${u.active ? 1 : 0});`
    );
    u.interests.forEach((interest) => {
      const categoryId = categoryIds.get(interest);
      if (categoryId) {
        stmts.push(
          `INSERT OR IGNORE INTO student_interests (user_id, category_id) VALUES (${sqlString(u.id)}, ${categoryId});`
        );
      }
    });
  }
  portCourses.forEach((c) => {
    const categoryId = categoryIds.get(c.category) ?? 1;
    stmts.push(
      `INSERT INTO courses (id, title, description, category_id, difficulty, instructor_id, image, rating, rating_count, students, duration, status, rejection, passing, tags) VALUES (${sqlString(c.id)}, ${sqlString(c.title)}, ${sqlString(c.description)}, ${categoryId}, ${sqlString(c.difficulty)}, ${sqlString(c.instructorId)}, ${sqlString(c.image)}, ${c.rating}, 0, ${c.students}, ${c.duration}, 'approved', '', ${c.passing}, ${sqlString(c.tags.join(","))});`
    );
    c.lessons.forEach((lesson, position) => {
      stmts.push(
        `INSERT INTO lessons (id, course_id, position, title, content, video, image, duration) VALUES (${sqlString(lesson.id)}, ${sqlString(c.id)}, ${position}, ${sqlString(lesson.title)}, ${sqlString(lesson.content)}, ${sqlString(lesson.video)}, ${sqlString(lesson.image)}, ${lesson.duration});`
      );
    });
    stmts.push(`INSERT INTO quizzes (course_id, passing) VALUES (${sqlString(c.id)}, ${c.passing});`);
    c.questions.forEach((question, position) => {
      stmts.push(
        `INSERT INTO quiz_questions (quiz_id, position, prompt, options, correct) VALUES ((SELECT id FROM quizzes WHERE course_id = ${sqlString(c.id)}), ${position}, ${sqlString(question.prompt)}, ${sqlString(JSON.stringify(question.options))}, ${question.correct});`
      );
    });
    stmts.push(`UPDATE courses SET created_at = CURRENT_TIMESTAMP WHERE id = ${sqlString(c.id)};`);
  });
  portInteractions.forEach((x) => {
    stmts.push(
      `INSERT INTO interactions (user_id, course_id, weight) VALUES (${sqlString(x.userId)}, ${sqlString(x.courseId)}, ${x.weight});`
    );
  });
  portEnrolled.forEach((courseId) => {
    stmts.push(`INSERT OR IGNORE INTO enrollments (user_id, course_id) VALUES ('student', ${sqlString(courseId)});`);
  });
  portCompleted.forEach((lessonId) => {
    stmts.push(`INSERT OR IGNORE INTO lesson_completions (user_id, lesson_id) VALUES ('student', ${sqlString(lessonId)});`);
  });
  portFavorites.forEach((courseId) => {
    stmts.push(`INSERT OR IGNORE INTO favorites (user_id, course_id) VALUES ('student', ${sqlString(courseId)});`);
  });
  stmts.push("INSERT OR IGNORE INTO algorithm_settings (id, cf_weight, cbf_weight) VALUES (1, 0.6, 0.4);");
  for (let i = 0; i < stmts.length; i += 200) {
    await cl.batch(stmts.slice(i, i + 200), "write");
  }
}
async function db() {
  if (!client) client = defaultClient();
  if (!initPromise) initPromise = initSchema(client).then(() => runSeed(client));
  await initPromise;
  return client;
}
async function findUserById(cl, id) {
  const result = await cl.execute({ sql: "SELECT id, name, email, password_hash, role, active FROM users WHERE id = ?", args: [id] });
  return result.rows[0] ?? null;
}
async function findUserByEmail(cl, email) {
  const result = await cl.execute({ sql: "SELECT id, name, email, password_hash, role, active FROM users WHERE email = ? COLLATE NOCASE", args: [email.trim()] });
  return result.rows[0] ?? null;
}
async function userInterests(cl, userId) {
  const result = await cl.execute({
    sql: "SELECT c.name AS name FROM student_interests si JOIN categories c ON c.id = si.category_id WHERE si.user_id = ? ORDER BY c.id",
    args: [userId]
  });
  return result.rows.map((row) => String(row.name));
}
async function categoryIdByName(cl) {
  return categoryIdMap(cl);
}
async function recordInteraction(cl, userId, courseId, weight) {
  await cl.execute({ sql: "INSERT INTO interactions (user_id, course_id, weight) VALUES (?, ?, ?)", args: [userId, courseId, weight] });
}

// server/src/routes/auth.ts
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var registerSchema = import_zod.z.object({
  name: import_zod.z.string().trim().min(1).max(80),
  email: import_zod.z.string().trim().regex(EMAIL_RE, "Enter a valid email address."),
  password: import_zod.z.string().min(8, "Password must be at least 8 characters."),
  role: import_zod.z.enum(["student", "instructor"]),
  interests: import_zod.z.array(import_zod.z.string()).default([])
});
var loginSchema = import_zod.z.object({
  email: import_zod.z.string().trim().min(1),
  password: import_zod.z.string().min(1)
});
var profileSchema = import_zod.z.object({
  name: import_zod.z.string().trim().min(1).max(80),
  email: import_zod.z.string().trim().regex(EMAIL_RE, "Enter a valid email address.")
});
var passwordSchema = import_zod.z.object({
  currentPassword: import_zod.z.string().min(1),
  newPassword: import_zod.z.string().min(8, "Password must be at least 8 characters.")
});
async function sanitizeUser(cl, row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    active: Number(row.active) === 1,
    interests: await userInterests(cl, row.id)
  };
}
function newUserId() {
  return `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}
var authRouter = (0, import_express.Router)();
authRouter.post("/register", async (req, res, next) => {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? "Invalid registration data.");
    const { name, email, password, role, interests } = parsed.data;
    const cl = await db();
    const categoryIds = await categoryIdByName(cl);
    const validInterests = interests.filter((i) => categoryIds.has(i));
    if (role === "student" && validInterests.length === 0) {
      throw badRequest("Select at least one interest.");
    }
    if (await findUserByEmail(cl, email)) throw new HttpError(409, "An account with this email already exists.");
    const id = newUserId();
    const hash = await hashPassword(password);
    const stmts = [
      `INSERT INTO users (id, name, email, password_hash, role, active) VALUES (${sqlString(id)}, ${sqlString(name)}, ${sqlString(email.toLowerCase())}, ${sqlString(hash)}, ${sqlString(role)}, 1);`,
      ...validInterests.map((interest) => `INSERT OR IGNORE INTO student_interests (user_id, category_id) VALUES (${sqlString(id)}, ${categoryIds.get(interest)});`)
    ];
    await cl.batch(stmts, "write");
    const row = await findUserById(cl, id);
    if (!row) throw new Error("Registration failed.");
    res.status(201).json({ token: signToken({ sub: id, role }), user: await sanitizeUser(cl, row) });
  } catch (error) {
    next(error);
  }
});
authRouter.post("/login", async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) throw badRequest("Email and password are required.");
    const cl = await db();
    const row = await findUserByEmail(cl, parsed.data.email);
    if (!row) throw unauthorized("No account found with this email address.");
    if (Number(row.active) !== 1) throw forbidden("This account has been deactivated.");
    const ok = await verifyPassword(parsed.data.password, row.password_hash);
    if (!ok) throw unauthorized("Incorrect password.");
    res.json({ token: signToken({ sub: row.id, role: row.role }), user: await sanitizeUser(cl, row) });
  } catch (error) {
    next(error);
  }
});
authRouter.get("/me", requireAuth, async (req, res, next) => {
  try {
    const cl = await db();
    const row = await findUserById(cl, req.user.id);
    if (!row) throw unauthorized("Your session is invalid or expired. Sign in again.");
    res.json({ user: await sanitizeUser(cl, row) });
  } catch (error) {
    next(error);
  }
});
authRouter.patch("/profile", requireAuth, async (req, res, next) => {
  try {
    const parsed = profileSchema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? "Invalid profile data.");
    const cl = await db();
    const me = req.user;
    const existing = await findUserById(cl, me.id);
    if (!existing) throw notFound("User not found.");
    const clash = await findUserByEmail(cl, parsed.data.email);
    if (clash && clash.id !== me.id) throw badRequest("An account with this email already exists.");
    await cl.execute({
      sql: "UPDATE users SET name = ?, email = ? WHERE id = ?",
      args: [parsed.data.name, parsed.data.email.toLowerCase(), me.id]
    });
    const row = await findUserById(cl, me.id);
    res.json({ user: await sanitizeUser(cl, row) });
  } catch (error) {
    next(error);
  }
});
authRouter.patch("/password", requireAuth, async (req, res, next) => {
  try {
    const parsed = passwordSchema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? "Invalid password change.");
    const cl = await db();
    const me = req.user;
    const row = await findUserById(cl, me.id);
    if (!row) throw notFound("User not found.");
    const ok = await verifyPassword(parsed.data.currentPassword, row.password_hash);
    if (!ok) throw unauthorized("Incorrect password.");
    const hash = await hashPassword(parsed.data.newPassword);
    await cl.execute({ sql: "UPDATE users SET password_hash = ? WHERE id = ?", args: [hash, me.id] });
    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});
authRouter.delete("/account", requireAuth, async (req, res, next) => {
  try {
    const cl = await db();
    const me = req.user;
    await cl.execute({ sql: "DELETE FROM users WHERE id = ?", args: [me.id] });
    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

// server/src/routes/courses.ts
var import_express2 = require("express");

// server/src/param.ts
function param(value) {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

// server/src/routes/courses.ts
var import_zod2 = require("zod");

// server/src/repo.ts
var COURSE_SELECT = `
  SELECT c.id, c.title, c.description, cat.name AS category, c.difficulty, c.instructor_id,
         u.name AS instructor, c.image, c.rating, c.rating_count, c.students, c.duration,
         c.status, c.rejection, c.passing, c.tags
  FROM courses c
  JOIN categories cat ON cat.id = c.category_id
  JOIN users u ON u.id = c.instructor_id
`;
function toCourse(row) {
  return {
    id: String(row.id),
    title: String(row.title),
    description: String(row.description),
    category: String(row.category),
    tags: String(row.tags ?? "").split(",").map((t) => t.trim()).filter((t) => t.length > 0),
    difficulty: String(row.difficulty),
    instructor: String(row.instructor),
    instructorId: String(row.instructor_id),
    image: String(row.image ?? ""),
    rating: Number(row.rating),
    ratingCount: Number(row.rating_count ?? 0),
    students: Number(row.students ?? 0),
    duration: Number(row.duration ?? 0),
    status: String(row.status),
    rejection: String(row.rejection ?? ""),
    passing: Number(row.passing ?? 80),
    lessons: [],
    questions: []
  };
}
async function attachContent(cl, courses) {
  if (courses.length === 0) return courses;
  const ids = courses.map((c) => c.id);
  const placeholders = ids.map(() => "?").join(",");
  const lessons = await cl.execute({
    sql: `SELECT id, course_id, position, title, content, video, image, duration FROM lessons WHERE course_id IN (${placeholders}) ORDER BY course_id, position`,
    args: ids
  });
  const questions = await cl.execute({
    sql: `SELECT qq.prompt, qq.options, qq.correct, q.course_id AS course_id, qq.position
          FROM quiz_questions qq JOIN quizzes q ON q.id = qq.quiz_id
          WHERE q.course_id IN (${placeholders}) ORDER BY q.course_id, qq.position`,
    args: ids
  });
  const lessonsByCourse = /* @__PURE__ */ new Map();
  for (const row of lessons.rows) {
    const list = lessonsByCourse.get(String(row.course_id)) ?? [];
    list.push({
      id: String(row.id),
      title: String(row.title),
      content: String(row.content ?? ""),
      video: String(row.video ?? ""),
      image: String(row.image ?? ""),
      duration: Number(row.duration ?? 10)
    });
    lessonsByCourse.set(String(row.course_id), list);
  }
  const questionsByCourse = /* @__PURE__ */ new Map();
  for (const row of questions.rows) {
    const list = questionsByCourse.get(String(row.course_id)) ?? [];
    let options = [];
    try {
      options = JSON.parse(String(row.options ?? "[]"));
    } catch {
      options = [];
    }
    list.push({ prompt: String(row.prompt), options, correct: Number(row.correct ?? 0) });
    questionsByCourse.set(String(row.course_id), list);
  }
  return courses.map((c) => ({
    ...c,
    lessons: lessonsByCourse.get(c.id) ?? [],
    questions: questionsByCourse.get(c.id) ?? []
  }));
}
async function loadApprovedCourses(cl) {
  const result = await cl.execute(`${COURSE_SELECT} WHERE c.status = 'approved' ORDER BY c.rowid`);
  return attachContent(cl, result.rows.map((row) => toCourse(row)));
}
async function loadAllCourses(cl) {
  const result = await cl.execute(`${COURSE_SELECT} ORDER BY c.rowid`);
  return attachContent(cl, result.rows.map((row) => toCourse(row)));
}
async function loadCoursesByInstructor(cl, instructorId) {
  const result = await cl.execute({ sql: `${COURSE_SELECT} WHERE c.instructor_id = ? ORDER BY c.rowid`, args: [instructorId] });
  return attachContent(cl, result.rows.map((row) => toCourse(row)));
}
async function loadCourseById(cl, id) {
  const result = await cl.execute({ sql: `${COURSE_SELECT} WHERE c.id = ?`, args: [id] });
  const row = result.rows[0];
  if (!row) return null;
  const [course] = await attachContent(cl, [toCourse(row)]);
  return course ?? null;
}
function publicCourse(course, revealCorrect2) {
  return {
    ...course,
    questions: course.questions.map((q) => ({ ...q, correct: revealCorrect2 ? q.correct : 0 }))
  };
}
async function writeCourseTree(cl, course, instructorId, categoryId) {
  const stmts = [
    `INSERT INTO courses (id, title, description, category_id, difficulty, instructor_id, image, rating, rating_count, students, duration, status, rejection, passing, tags) VALUES (${sqlString(course.id)}, ${sqlString(course.title)}, ${sqlString(course.description)}, ${categoryId}, ${sqlString(course.difficulty)}, ${sqlString(instructorId)}, ${sqlString(course.image)}, ${course.rating}, ${course.ratingCount}, ${course.students}, ${course.duration}, ${sqlString(course.status)}, ${sqlString(course.rejection)}, ${course.passing}, ${sqlString(course.tags.join(","))}) ON CONFLICT(id) DO UPDATE SET title = excluded.title, description = excluded.description, category_id = excluded.category_id, difficulty = excluded.difficulty, instructor_id = excluded.instructor_id, image = excluded.image, rating = excluded.rating, rating_count = excluded.rating_count, students = excluded.students, duration = excluded.duration, status = excluded.status, rejection = excluded.rejection, passing = excluded.passing, tags = excluded.tags;`,
    // Delete lessons and quizzes first to avoid UNIQUE(course_id, position) conflicts during reinsert.
    `DELETE FROM quiz_questions WHERE quiz_id IN (SELECT id FROM quizzes WHERE course_id = ${sqlString(course.id)});`,
    `DELETE FROM quizzes WHERE course_id = ${sqlString(course.id)};`,
    `DELETE FROM lessons WHERE course_id = ${sqlString(course.id)};`
  ];
  course.lessons.forEach((lesson, position) => {
    stmts.push(
      `INSERT INTO lessons (id, course_id, position, title, content, video, image, duration) VALUES (${sqlString(lesson.id)}, ${sqlString(course.id)}, ${position}, ${sqlString(lesson.title)}, ${sqlString(lesson.content)}, ${sqlString(lesson.video)}, ${sqlString(lesson.image)}, ${lesson.duration});`
    );
  });
  stmts.push(`INSERT INTO quizzes (course_id, passing) VALUES (${sqlString(course.id)}, ${course.passing});`);
  course.questions.forEach((question, position) => {
    stmts.push(
      `INSERT INTO quiz_questions (quiz_id, position, prompt, options, correct) VALUES ((SELECT id FROM quizzes WHERE course_id = ${sqlString(course.id)}), ${position}, ${sqlString(question.prompt)}, ${sqlString(JSON.stringify(question.options))}, ${question.correct});`
    );
  });
  await cl.batch(stmts, "write");
}
async function deleteCourseTree(cl, courseId) {
  await cl.batch([`DELETE FROM courses WHERE id = ${sqlString(courseId)};`], "write");
}
async function recomputeRating(cl, courseId) {
  const result = await cl.execute({
    sql: "SELECT COALESCE(AVG(rating), 0) AS avg, COUNT(*) AS n FROM ratings WHERE course_id = ?",
    args: [courseId]
  });
  const row = result.rows[0];
  const ratingCount = Number(row?.n ?? 0);
  const rating = ratingCount > 0 ? Number(row?.avg ?? 0) : await baseRating(cl, courseId);
  await cl.execute({ sql: "UPDATE courses SET rating = ?, rating_count = ? WHERE id = ?", args: [rating, ratingCount, courseId] });
  return { rating, ratingCount };
}
async function baseRating(cl, courseId) {
  const result = await cl.execute({ sql: "SELECT rating FROM courses WHERE id = ?", args: [courseId] });
  return Number(result.rows[0]?.rating ?? 0);
}
async function engineUsers(cl) {
  const rows = await cl.execute("SELECT id, role, active FROM users;");
  const interests = await cl.execute(`
    SELECT si.user_id AS user_id, c.name AS name FROM student_interests si JOIN categories c ON c.id = si.category_id ORDER BY c.id`);
  const byUser = /* @__PURE__ */ new Map();
  for (const row of interests.rows) {
    const list = byUser.get(String(row.user_id)) ?? [];
    list.push(String(row.name));
    byUser.set(String(row.user_id), list);
  }
  return rows.rows.map((row) => ({
    id: String(row.id),
    role: String(row.role),
    active: Number(row.active) === 1,
    interests: byUser.get(String(row.id)) ?? []
  }));
}
async function engineCourses(cl) {
  const rows = await cl.execute(`
    SELECT c.id, cat.name AS category, c.tags AS tags, c.status AS status, c.students AS students, c.rating AS rating
    FROM courses c JOIN categories cat ON cat.id = c.category_id`);
  return rows.rows.map((row) => ({
    id: String(row.id),
    category: String(row.category),
    tags: String(row.tags ?? "").split(",").map((t) => t.trim()).filter((t) => t.length > 0),
    status: String(row.status),
    students: Number(row.students ?? 0),
    rating: Number(row.rating ?? 0)
  }));
}
async function engineInteractions(cl) {
  const rows = await cl.execute("SELECT user_id, course_id, weight FROM interactions;");
  return rows.rows.map((row) => ({
    userId: String(row.user_id),
    courseId: String(row.course_id),
    weight: Number(row.weight)
  }));
}
async function engineDataset(cl) {
  const [users, courses, interactions] = await Promise.all([engineUsers(cl), engineCourses(cl), engineInteractions(cl)]);
  return { users, courses, interactions };
}
async function readWeights(cl) {
  await cl.execute("INSERT OR IGNORE INTO algorithm_settings (id, cf_weight, cbf_weight) VALUES (1, 0.6, 0.4);");
  const result = await cl.execute("SELECT cf_weight, cbf_weight FROM algorithm_settings WHERE id = 1;");
  const row = result.rows[0];
  return { cf: Number(row?.cf_weight ?? 0.6), cbf: Number(row?.cbf_weight ?? 0.4) };
}
async function writeWeights(cl, cf, cbf) {
  await cl.execute({ sql: "UPDATE algorithm_settings SET cf_weight = ?, cbf_weight = ?, updated_at = CURRENT_TIMESTAMP WHERE id = 1", args: [cf, cbf] });
}
function certificateCode(userId, courseId) {
  return `LH-${userId}-${courseId}`.toUpperCase();
}
async function maybeIssueCertificate(cl, userId, courseId) {
  const lessons = await cl.execute({
    sql: "SELECT id FROM lessons WHERE course_id = ? ORDER BY position",
    args: [courseId]
  });
  const lessonIds = lessons.rows.map((row) => String(row.id));
  if (lessonIds.length === 0) return null;
  const completions = await cl.execute({
    sql: `SELECT lesson_id FROM lesson_completions WHERE user_id = ? AND lesson_id IN (${lessonIds.map(() => "?").join(",")})`,
    args: [userId, ...lessonIds]
  });
  const completed = completions.rows.map((row) => String(row.lesson_id));
  const attempt = await cl.execute({
    sql: `SELECT MAX(a.score) AS best FROM quiz_attempts a JOIN quizzes q ON q.id = a.quiz_id WHERE a.user_id = ? AND q.course_id = ?`,
    args: [userId, courseId]
  });
  const passing = await cl.execute({ sql: "SELECT passing FROM quizzes WHERE course_id = ?", args: [courseId] });
  const coursePassing = Number(passing.rows[0]?.passing ?? 80);
  const score = Number(attempt.rows[0]?.best ?? -1);
  if (score < 0 || score < coursePassing) return null;
  if (!lessonIds.every((id) => completed.includes(id))) return null;
  const code = certificateCode(userId, courseId);
  await cl.execute({
    sql: "INSERT OR IGNORE INTO certificates (id, user_id, course_id, score) VALUES (?, ?, ?, ?)",
    args: [code, userId, courseId, score]
  });
  return code;
}

// server/src/routes/courses.ts
var coursesRouter = (0, import_express2.Router)();
function canSeeCourse(course, viewer) {
  if (course.status === "approved") return true;
  if (!viewer) return false;
  if (viewer.role === "administrator") return true;
  return viewer.role === "instructor" && course.instructorId === viewer.id;
}
function revealCorrect(course, viewer) {
  if (!viewer) return false;
  if (viewer.role === "administrator") return true;
  return viewer.role === "instructor" && course.instructorId === viewer.id;
}
function applyCatalogueFilters(courses, params) {
  const q = (params.q ?? "").trim().toLowerCase();
  const category = params.category && params.category !== "All courses" ? params.category : "";
  const difficulty = params.difficulty && params.difficulty !== "All levels" ? params.difficulty : "";
  const minRating = Number(params.rating ?? 0) || 0;
  const sort = params.sort ?? "Most popular";
  let filtered = courses.filter(
    (c) => c.status === "approved" && (!q || `${c.title} ${c.description} ${c.instructor}`.toLowerCase().includes(q)) && (!category || c.category === category) && (!difficulty || c.difficulty === difficulty) && c.rating >= minRating
  );
  filtered = [...filtered].sort(
    (a, b) => sort === "Highest rated" ? b.rating - a.rating : sort === "Title A\u2013Z" ? a.title.localeCompare(b.title) : sort === "Shortest first" ? a.duration - b.duration : b.students - a.students
  );
  return filtered;
}
coursesRouter.get("/", optionalAuth, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user ?? null;
    const mine = viewer !== null && req.query.mine === "1" && viewer.role === "instructor";
    const all = viewer !== null && req.query.all === "1" && viewer.role === "administrator";
    const base = all ? await loadAllCourses(cl) : mine ? await loadCoursesByInstructor(cl, viewer.id) : await loadApprovedCourses(cl);
    const params = {};
    for (const key of ["q", "category", "difficulty", "sort", "rating"]) {
      const value = req.query[key];
      params[key] = typeof value === "string" ? value : void 0;
    }
    const filtered = all || mine ? base : applyCatalogueFilters(base, params);
    const pageSize = Number(req.query.page_size ?? 0) || 0;
    const page = Math.max(1, Number(req.query.page ?? 1) || 1);
    const total = filtered.length;
    const pages = pageSize > 0 ? Math.max(1, Math.ceil(total / pageSize)) : 1;
    const items = pageSize > 0 ? filtered.slice((page - 1) * pageSize, page * pageSize) : filtered;
    res.json({
      items: items.map((c) => publicCourse(c, revealCorrect(c, viewer))),
      total,
      page,
      pages
    });
  } catch (error) {
    next(error);
  }
});
coursesRouter.get("/public", async (_req, res, next) => {
  try {
    const cl = await db();
    res.json({ items: (await loadApprovedCourses(cl)).map((c) => publicCourse(c, false)), total: 0, page: 1, pages: 1 });
  } catch (error) {
    next(error);
  }
});
coursesRouter.get("/:id", optionalAuth, async (req, res, next) => {
  try {
    const cl = await db();
    const course = await loadCourseById(cl, param(req.params["id"]));
    if (!course || !canSeeCourse(course, req.user ?? null)) throw notFound("This course is not available.");
    res.json({ course: publicCourse(course, revealCorrect(course, req.user ?? null)) });
  } catch (error) {
    next(error);
  }
});
var lessonSchema = import_zod2.z.object({
  id: import_zod2.z.string().min(1),
  title: import_zod2.z.string().min(1),
  content: import_zod2.z.string().default(""),
  video: import_zod2.z.string().default(""),
  image: import_zod2.z.string().default(""),
  duration: import_zod2.z.number().int().min(1).max(300).default(10)
});
var questionSchema = import_zod2.z.object({
  prompt: import_zod2.z.string().min(1),
  options: import_zod2.z.array(import_zod2.z.string().min(1)).min(2),
  correct: import_zod2.z.number().int().min(0)
});
var courseSchema = import_zod2.z.object({
  id: import_zod2.z.string().min(1).optional(),
  title: import_zod2.z.string().trim().min(1),
  description: import_zod2.z.string().trim().min(1),
  category: import_zod2.z.string().min(1),
  difficulty: import_zod2.z.string().min(1),
  image: import_zod2.z.string().default(""),
  duration: import_zod2.z.number().int().min(1).max(99),
  passing: import_zod2.z.number().int().min(1).max(100).default(80),
  tags: import_zod2.z.array(import_zod2.z.string()).default([]),
  status: import_zod2.z.enum(["draft", "pending"]).optional(),
  lessons: import_zod2.z.array(lessonSchema).min(1),
  questions: import_zod2.z.array(questionSchema).min(1)
});
function normalizeCourse(input, id, fallbackImage) {
  const lessons = input.lessons.map((l, i) => ({
    id: l.id || `${id}-${i}`,
    title: l.title,
    content: l.content,
    video: l.video,
    image: l.image,
    duration: l.duration
  }));
  const questions = input.questions.map((q) => ({
    prompt: q.prompt,
    options: q.options,
    correct: Math.max(0, Math.min(q.correct, q.options.length - 1))
  }));
  return {
    id,
    title: input.title,
    description: input.description,
    category: input.category,
    tags: input.tags.length ? input.tags : [input.category, input.difficulty],
    difficulty: input.difficulty,
    instructor: "",
    instructorId: "",
    image: input.image || fallbackImage,
    rating: 0,
    ratingCount: 0,
    students: 0,
    duration: input.duration,
    status: input.status ?? "draft",
    rejection: "",
    lessons,
    questions,
    passing: input.passing
  };
}
coursesRouter.post("/", requireAuth, requireRole("instructor"), requireActive, async (req, res, next) => {
  try {
    const parsed = courseSchema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? "Invalid course data.");
    const cl = await db();
    const viewer = req.user;
    const categoryIds = await categoryIdByName(cl);
    const categoryId = categoryIds.get(parsed.data.category);
    if (!categoryId) throw badRequest("Unknown category.");
    const id = parsed.data.id ?? `course-${Date.now()}`;
    const course = normalizeCourse(parsed.data, id, "");
    await writeCourseTree(cl, course, viewer.id, categoryId);
    const saved = await loadCourseById(cl, id);
    res.status(201).json({ course: publicCourse(saved, true) });
  } catch (error) {
    next(error);
  }
});
coursesRouter.patch("/:id", requireAuth, requireRole("instructor"), requireActive, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user;
    const existing = await loadCourseById(cl, param(req.params["id"]));
    if (!existing) throw notFound("Course not found.");
    if (existing.instructorId !== viewer.id) throw forbidden("Only the course owner can edit it.");
    const parsed = courseSchema.partial().safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? "Invalid course data.");
    const categoryIds = await categoryIdByName(cl);
    const categoryId = categoryIds.get(parsed.data.category ?? existing.category);
    if (!categoryId) throw badRequest("Unknown category.");
    const merged = { ...existing, ...parsed.data };
    const course = {
      ...merged,
      id: existing.id,
      instructor: existing.instructor,
      instructorId: existing.instructorId,
      rating: existing.rating,
      ratingCount: existing.ratingCount,
      students: existing.students,
      rejection: "",
      status: parsed.data.status === "draft" || parsed.data.status === "pending" ? parsed.data.status : existing.status,
      lessons: parsed.data.lessons ? parsed.data.lessons.map((l, i) => ({ id: l.id || `${existing.id}-${i}`, title: l.title, content: l.content, video: l.video, image: l.image, duration: l.duration })) : existing.lessons,
      questions: parsed.data.questions ?? existing.questions,
      tags: parsed.data.tags && parsed.data.tags.length ? parsed.data.tags : existing.tags
    };
    await writeCourseTree(cl, course, viewer.id, categoryId);
    const saved = await loadCourseById(cl, existing.id);
    res.json({ course: publicCourse(saved, true) });
  } catch (error) {
    next(error);
  }
});
coursesRouter.delete("/:id", requireAuth, requireRole("instructor"), requireActive, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user;
    const existing = await loadCourseById(cl, param(req.params["id"]));
    if (!existing) throw notFound("Course not found.");
    if (existing.instructorId !== viewer.id) throw forbidden("Only the course owner can delete it.");
    await deleteCourseTree(cl, existing.id);
    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});
coursesRouter.post("/:id/submit", requireAuth, requireRole("instructor"), requireActive, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user;
    const existing = await loadCourseById(cl, param(req.params["id"]));
    if (!existing) throw notFound("Course not found.");
    if (existing.instructorId !== viewer.id) throw forbidden("Only the course owner can submit it.");
    await cl.execute({ sql: "UPDATE courses SET status = 'pending', rejection = '' WHERE id = ?", args: [existing.id] });
    const saved = await loadCourseById(cl, existing.id);
    res.json({ course: publicCourse(saved, true) });
  } catch (error) {
    next(error);
  }
});
var adminCoursesRouter = (0, import_express2.Router)();
adminCoursesRouter.post("/:id/approve", requireAuth, requireRole("administrator"), requireActive, async (req, res, next) => {
  try {
    const cl = await db();
    const existing = await loadCourseById(cl, param(req.params["id"]));
    if (!existing) throw notFound("Course not found.");
    await cl.execute({ sql: "UPDATE courses SET status = 'approved', rejection = '' WHERE id = ?", args: [existing.id] });
    const saved = await loadCourseById(cl, existing.id);
    res.json({ course: publicCourse(saved, true) });
  } catch (error) {
    next(error);
  }
});
adminCoursesRouter.post("/:id/reject", requireAuth, requireRole("administrator"), requireActive, async (req, res, next) => {
  try {
    const cl = await db();
    const existing = await loadCourseById(cl, param(req.params["id"]));
    if (!existing) throw notFound("Course not found.");
    const reason = typeof req.body?.reason === "string" ? req.body.reason.trim() : "";
    if (!reason) throw badRequest("A rejection reason is required.");
    await cl.execute({ sql: "UPDATE courses SET status = 'rejected', rejection = ? WHERE id = ?", args: [reason, existing.id] });
    const saved = await loadCourseById(cl, existing.id);
    res.json({ course: publicCourse(saved, true) });
  } catch (error) {
    next(error);
  }
});
var lessonsRouter = (0, import_express2.Router)();
lessonsRouter.patch("/:id/lessons/reorder", requireAuth, requireRole("instructor"), requireActive, async (req, res, next) => {
  try {
    const schema = import_zod2.z.object({ lessonIds: import_zod2.z.array(import_zod2.z.string().min(1)).min(1) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? "Invalid reorder payload.");
    const cl = await db();
    const viewer = req.user;
    const existing = await loadCourseById(cl, param(req.params["id"]));
    if (!existing) throw notFound("Course not found.");
    if (existing.instructorId !== viewer.id) throw forbidden("Only the course owner can reorder lessons.");
    const current = existing.lessons.map((l) => l.id).sort().join(",");
    const requested = [...parsed.data.lessonIds].sort().join(",");
    if (current !== requested) throw badRequest("Lesson ids must match the course curriculum exactly.");
    const shiftUp = parsed.data.lessonIds.map((lessonId, position) => `UPDATE lessons SET position = ${position + 1e4} WHERE id = ${sqlString(lessonId)} AND course_id = ${sqlString(existing.id)};`);
    const setFinal = parsed.data.lessonIds.map((lessonId, position) => `UPDATE lessons SET position = ${position} WHERE id = ${sqlString(lessonId)} AND course_id = ${sqlString(existing.id)};`);
    await cl.batch([...shiftUp, ...setFinal], "write");
    const saved = await loadCourseById(cl, existing.id);
    res.json({ course: publicCourse(saved, true) });
  } catch (error) {
    next(error);
  }
});

// server/src/routes/enrollments.ts
var import_express3 = require("express");
var enrollmentsRouter = (0, import_express3.Router)();
enrollmentsRouter.post("/:courseId", ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user;
    const course = await loadCourseById(cl, param(req.params["courseId"]));
    if (!course || course.status !== "approved") throw badRequest("This course is not available.");
    await cl.execute({
      sql: "INSERT OR IGNORE INTO enrollments (user_id, course_id) VALUES (?, ?)",
      args: [viewer.id, course.id]
    });
    await recordInteraction(cl, viewer.id, course.id, 5);
    res.status(201).json({ ok: true, courseId: course.id });
  } catch (error) {
    next(error);
  }
});
enrollmentsRouter.get("/me", ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user;
    const enrolledRows = await cl.execute({
      sql: `SELECT e.course_id AS course_id FROM enrollments e JOIN courses c ON c.id = e.course_id
            WHERE e.user_id = ? ORDER BY e.enrolled_at, c.rowid`,
      args: [viewer.id]
    });
    const scoresRows = await cl.execute({
      sql: `SELECT q.course_id AS course_id, MAX(a.score) AS best
            FROM quiz_attempts a JOIN quizzes q ON q.id = a.quiz_id
            WHERE a.user_id = ? GROUP BY q.course_id`,
      args: [viewer.id]
    });
    const ratingRows = await cl.execute({
      sql: "SELECT course_id, rating FROM ratings WHERE user_id = ?",
      args: [viewer.id]
    });
    const certRows = await cl.execute({
      sql: "SELECT id, course_id, score, issued_at FROM certificates WHERE user_id = ?",
      args: [viewer.id]
    });
    const enrolled = enrolledRows.rows.map((row) => String(row.course_id));
    const scores = {};
    scoresRows.rows.forEach((row) => {
      scores[String(row.course_id)] = Number(row.best);
    });
    const ratings2 = {};
    ratingRows.rows.forEach((row) => {
      ratings2[String(row.course_id)] = Number(row.rating);
    });
    const certificates = certRows.rows.map((row) => ({
      code: String(row.id),
      courseId: String(row.course_id),
      score: Number(row.score),
      issuedAt: String(row.issued_at ?? "")
    }));
    res.json({ enrolled, scores, ratings: ratings2, certificates });
  } catch (error) {
    next(error);
  }
});
enrollmentsRouter.get("/me/:courseId/progress", ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user;
    const course = await loadCourseById(cl, param(req.params["courseId"]));
    if (!course) throw notFound("Course not found.");
    const enrolled = await cl.execute({
      sql: "SELECT 1 AS ok FROM enrollments WHERE user_id = ? AND course_id = ?",
      args: [viewer.id, course.id]
    });
    if (enrolled.rows.length === 0) throw badRequest("Enroll before tracking progress.");
    const completions = await cl.execute({
      sql: `SELECT lesson_id FROM lesson_completions WHERE user_id = ? AND lesson_id IN (${course.lessons.map(() => "?").join(",") || "NULL"})`,
      args: [viewer.id, ...course.lessons.map((l) => l.id)]
    });
    const completed = completions.rows.map((row) => String(row.lesson_id));
    const lessons = course.lessons.map((l) => ({ lessonId: l.id, title: l.title, completed: completed.includes(l.id) }));
    const percent = lessons.length ? Math.round(lessons.filter((l) => l.completed).length / lessons.length * 100) : 0;
    res.json({ courseId: course.id, lessons, percent });
  } catch (error) {
    next(error);
  }
});

// server/src/routes/completions.ts
var import_express4 = require("express");
var completionsRouter = (0, import_express4.Router)();
completionsRouter.post("/:lessonId", ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user;
    const lessonId = param(req.params["lessonId"]);
    const lessonRow = await cl.execute({
      sql: "SELECT id, course_id FROM lessons WHERE id = ?",
      args: [lessonId]
    });
    const lesson = lessonRow.rows[0];
    if (!lesson) throw notFound("Lesson not found.");
    const courseId = String(lesson["course_id"]);
    const enrolled = await cl.execute({
      sql: "SELECT 1 AS ok FROM enrollments WHERE user_id = ? AND course_id = ?",
      args: [viewer.id, courseId]
    });
    if (enrolled.rows.length === 0) throw badRequest("Enroll before studying.");
    await cl.execute({
      sql: "INSERT OR IGNORE INTO lesson_completions (user_id, lesson_id) VALUES (?, ?)",
      args: [viewer.id, String(lesson["id"])]
    });
    await recordInteraction(cl, viewer.id, courseId, 3);
    const certificate = await maybeIssueCertificate(cl, viewer.id, courseId);
    res.status(201).json({ ok: true, certificate });
  } catch (error) {
    next(error);
  }
});

// server/src/routes/favorites.ts
var import_express5 = require("express");
var favoritesRouter = (0, import_express5.Router)();
async function currentFavorites(client2, userId) {
  const rows = await client2.execute({
    sql: `SELECT f.course_id AS course_id FROM favorites f JOIN courses c ON c.id = f.course_id
          WHERE f.user_id = ? ORDER BY c.rowid`,
    args: [userId]
  });
  return rows.rows.map((row) => String(row["course_id"]));
}
favoritesRouter.get("/me", ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    res.json({ favorites: await currentFavorites(cl, req.user.id) });
  } catch (error) {
    next(error);
  }
});
favoritesRouter.post("/:courseId", ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user;
    const courseId = param(req.params["courseId"]);
    const course = await cl.execute({ sql: "SELECT id, status FROM courses WHERE id = ?", args: [courseId] });
    const row = course.rows[0];
    if (!row) throw notFound("Course not found.");
    const existing = await cl.execute({
      sql: "SELECT 1 AS ok FROM favorites WHERE user_id = ? AND course_id = ?",
      args: [viewer.id, String(row["id"])]
    });
    const added = existing.rows.length === 0;
    if (added) {
      await cl.execute({
        sql: "INSERT OR IGNORE INTO favorites (user_id, course_id) VALUES (?, ?)",
        args: [viewer.id, String(row["id"])]
      });
      await recordInteraction(cl, viewer.id, String(row["id"]), 2);
    } else {
      await cl.execute({
        sql: "DELETE FROM favorites WHERE user_id = ? AND course_id = ?",
        args: [viewer.id, String(row["id"])]
      });
    }
    res.json({ favorites: await currentFavorites(cl, viewer.id), added });
  } catch (error) {
    next(error);
  }
});

// server/src/routes/ratings.ts
var import_express6 = require("express");
var import_zod3 = require("zod");
var ratingsRouter = (0, import_express6.Router)();
ratingsRouter.post("/:courseId", ...requireStudent, async (req, res, next) => {
  try {
    const schema = import_zod3.z.object({ rating: import_zod3.z.number().int().min(1).max(5) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw badRequest("Ratings must be between 1 and 5.");
    const cl = await db();
    const viewer = req.user;
    const courseId = param(req.params["courseId"]);
    const course = await cl.execute({ sql: "SELECT id FROM courses WHERE id = ?", args: [courseId] });
    const row = course.rows[0];
    if (!row) throw notFound("Course not found.");
    const resolvedId = String(row["id"]);
    const enrolled = await cl.execute({
      sql: "SELECT 1 AS ok FROM enrollments WHERE user_id = ? AND course_id = ?",
      args: [viewer.id, resolvedId]
    });
    if (enrolled.rows.length === 0) throw badRequest("Enroll first; ratings must be 1\u20135.");
    await cl.execute({
      sql: `INSERT INTO ratings (user_id, course_id, rating) VALUES (?, ?, ?)
            ON CONFLICT(user_id, course_id) DO UPDATE SET rating = excluded.rating`,
      args: [viewer.id, resolvedId, parsed.data.rating]
    });
    await recordInteraction(cl, viewer.id, resolvedId, parsed.data.rating);
    const { rating, ratingCount } = await recomputeRating(cl, resolvedId);
    res.json({ ok: true, rating, ratingCount });
  } catch (error) {
    next(error);
  }
});

// server/src/routes/notes.ts
var import_express7 = require("express");
var import_zod4 = require("zod");
var notesRouter = (0, import_express7.Router)();
notesRouter.get("/me/:lessonId", requireAuth, async (req, res, next) => {
  try {
    const cl = await db();
    const lessonId = param(req.params["lessonId"]);
    const row = await cl.execute({
      sql: "SELECT note FROM student_notes WHERE user_id = ? AND lesson_id = ?",
      args: [req.user.id, lessonId]
    });
    res.json({ note: String(row.rows[0]?.["note"] ?? "") });
  } catch (error) {
    next(error);
  }
});
notesRouter.put("/me/:lessonId", requireAuth, async (req, res, next) => {
  try {
    const schema = import_zod4.z.object({ note: import_zod4.z.string().max(2e4) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? "Invalid note.");
    const cl = await db();
    const lessonId = param(req.params["lessonId"]);
    const lesson = await cl.execute({ sql: "SELECT id FROM lessons WHERE id = ?", args: [lessonId] });
    if (!lesson.rows[0]) throw notFound("Lesson not found.");
    await cl.execute({
      sql: `INSERT INTO student_notes (user_id, lesson_id, note, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP)
            ON CONFLICT(user_id, lesson_id) DO UPDATE SET note = excluded.note, updated_at = CURRENT_TIMESTAMP`,
      args: [req.user.id, String(lesson.rows[0]?.["id"]), parsed.data.note]
    });
    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

// server/src/routes/quizzes.ts
var import_express8 = require("express");
var import_zod5 = require("zod");

// server/src/recommendations.ts
function cosine(a, b) {
  const dot = Object.keys(a).reduce((v, k) => v + (a[k] ?? 0) * (b[k] ?? 0), 0);
  const norm = (x) => Math.sqrt(Object.values(x).reduce((s, v) => s + v * v, 0));
  return dot / (norm(a) * norm(b) || 1);
}
function validateWeights(cf, cbf) {
  return Number.isFinite(cf) && Number.isFinite(cbf) && cf >= 0 && cbf >= 0 && Math.abs(cf + cbf - 1) < 1e-6;
}
function normalize(scores) {
  const max = Math.max(0, ...Object.values(scores));
  return Object.fromEntries(Object.entries(scores).map(([k, v]) => [k, max ? v / max : 0]));
}
function recommend(user, courses, interactions, enrolled, cf = 0.6, cbf = 0.4, k = 6) {
  if (!user.active || user.role !== "student") return [];
  if (!validateWeights(cf, cbf)) throw new Error("Recommendation weights must total 100%.");
  const matrix = {};
  interactions.forEach((x) => {
    const row = matrix[x.userId] ?? {};
    row[x.courseId] = (row[x.courseId] ?? 0) + x.weight;
    matrix[x.userId] = row;
  });
  const mine = matrix[user.id] ?? {};
  const profile = Object.fromEntries(user.interests.map((x) => [x, 1]));
  courses.forEach((c) => {
    if (mine[c.id]) [c.category, ...c.tags].forEach((t) => profile[t] = (profile[t] ?? 0) + (mine[c.id] ?? 0) / 10);
  });
  const neighbors = Object.entries(matrix).filter(([id]) => id !== user.id).map(([id, row]) => ({ id, row, similarity: cosine(mine, row) })).filter((n) => n.similarity > 0.05).sort((a, b) => b.similarity - a.similarity).slice(0, 20);
  const eligible = courses.filter((c) => c.status === "approved" && !enrolled.includes(c.id));
  const content = {};
  const collab = {};
  const counts = {};
  eligible.forEach((c) => {
    content[c.id] = cosine(profile, Object.fromEntries([c.category, ...c.tags].map((t) => [t, 1])));
    const relevant = neighbors.filter((n) => (n.row[c.id] ?? 0) > 0);
    counts[c.id] = relevant.length;
    collab[c.id] = relevant.reduce((s, n) => s + n.similarity * (n.row[c.id] ?? 0), 0) / (relevant.reduce((s, n) => s + n.similarity, 0) || 1);
  });
  const ns = normalize(collab), nc = normalize(content);
  const cold = interactions.filter((x) => x.userId === user.id).length < 3;
  const scored = eligible.map((course) => {
    const a = ns[course.id] ?? 0, b = nc[course.id] ?? 0;
    const matches = user.interests.includes(course.category);
    return { course, score: cold ? b : cf * a + cbf * b, method: cold ? "content" : "hybrid", reason: cold || matches || a === 0 ? `Matches your interest in ${course.category}.` : `${counts[course.id] ?? 0} similar learners enjoyed this course.`, cf: a, cbf: b };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score);
  const chosen = scored.slice(0, k);
  if (cold && chosen.length < k) {
    const ids = chosen.map((x) => x.course.id);
    eligible.filter((c) => !ids.includes(c.id)).sort((a, b) => b.students * b.rating - a.students * a.rating).slice(0, k - chosen.length).forEach((course) => chosen.push({ course, score: 0, method: "popular", reason: "Popular among students on LearnHub.", cf: 0, cbf: 0 }));
  }
  return chosen;
}
function metrics(predicted, actual, k) {
  const hits = predicted.slice(0, k).filter((id) => actual.includes(id)).length;
  const precision = hits / k, recall = actual.length ? hits / actual.length : 0;
  return { precision, recall, f1: precision + recall ? 2 * precision * recall / (precision + recall) : 0 };
}
function gradeQuiz(correct, answers) {
  if (correct.length === 0 || correct.length !== answers.length) return 0;
  const hits = correct.filter((v, i) => v === answers[i]).length;
  return Math.round(hits / correct.length * 100);
}

// server/src/routes/quizzes.ts
var quizzesRouter = (0, import_express8.Router)();
async function loadQuiz(cl, courseId) {
  const quiz = await cl.execute({ sql: "SELECT id, passing FROM quizzes WHERE course_id = ?", args: [courseId] });
  const row = quiz.rows[0];
  if (!row) throw notFound("Quiz not found.");
  const questions = await cl.execute({
    sql: "SELECT prompt, options, correct FROM quiz_questions WHERE quiz_id = ? ORDER BY position",
    args: [Number(row["id"])]
  });
  return {
    quizId: Number(row["id"]),
    passing: Number(row["passing"]),
    questions: questions.rows.map((q) => {
      let options = [];
      try {
        options = JSON.parse(String(q["options"] ?? "[]"));
      } catch {
        options = [];
      }
      return { prompt: String(q["prompt"]), options, correct: Number(q["correct"] ?? 0) };
    })
  };
}
async function assertEnrolledStudent(cl, userId, courseId) {
  const enrolled = await cl.execute({
    sql: "SELECT 1 AS ok FROM enrollments WHERE user_id = ? AND course_id = ?",
    args: [userId, courseId]
  });
  if (enrolled.rows.length === 0) throw badRequest("Enroll before taking this quiz.");
}
quizzesRouter.get("/:courseId/quiz", ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user;
    const course = await loadCourseById(cl, param(req.params["courseId"]));
    if (!course) throw notFound("Course not found.");
    await assertEnrolledStudent(cl, viewer.id, course.id);
    const quiz = await loadQuiz(cl, course.id);
    res.json({
      courseId: course.id,
      passing: quiz.passing,
      questions: quiz.questions.map((q) => ({ prompt: q.prompt, options: q.options }))
    });
  } catch (error) {
    next(error);
  }
});
quizzesRouter.post("/:courseId/quiz", ...requireStudent, async (req, res, next) => {
  try {
    const schema = import_zod5.z.object({ answers: import_zod5.z.array(import_zod5.z.number().int().min(-1)) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? "Invalid quiz submission.");
    const cl = await db();
    const viewer = req.user;
    const course = await loadCourseById(cl, param(req.params["courseId"]));
    if (!course) throw notFound("Course not found.");
    await assertEnrolledStudent(cl, viewer.id, course.id);
    const quiz = await loadQuiz(cl, course.id);
    const correct = quiz.questions.map((q) => q.correct);
    const score = gradeQuiz(correct, parsed.data.answers);
    const passed = score >= quiz.passing;
    await cl.execute({
      sql: "INSERT INTO quiz_attempts (user_id, quiz_id, answers, score, passed) VALUES (?, ?, ?, ?, ?)",
      args: [viewer.id, quiz.quizId, JSON.stringify(parsed.data.answers), score, passed ? 1 : 0]
    });
    const certificate = passed ? await maybeIssueCertificate(cl, viewer.id, course.id) : null;
    res.json({
      score,
      passed,
      correct,
      correctness: correct.map((value, index) => parsed.data.answers[index] === value),
      certificate
    });
  } catch (error) {
    next(error);
  }
});

// server/src/routes/certificates.ts
var import_express9 = require("express");
var certificatesRouter = (0, import_express9.Router)();
certificatesRouter.get("/me", requireAuth, requireRole("student"), requireActive, async (req, res, next) => {
  try {
    const cl = await db();
    const rows = await cl.execute({
      sql: `SELECT cert.id AS code, cert.course_id AS course_id, cert.score AS score, cert.issued_at AS issued_at
            FROM certificates cert WHERE cert.user_id = ? ORDER BY cert.issued_at`,
      args: [req.user.id]
    });
    res.json({
      certificates: rows.rows.map((row) => ({
        code: String(row.code),
        courseId: String(row.course_id),
        score: Number(row.score),
        issuedAt: String(row.issued_at ?? "")
      }))
    });
  } catch (error) {
    next(error);
  }
});
certificatesRouter.get("/verify/:code", async (req, res, next) => {
  try {
    const cl = await db();
    const code = param(req.params["code"]).trim().toUpperCase();
    const rows = await cl.execute({
      sql: `SELECT cert.id AS code, cert.score AS score, cert.issued_at AS issued_at,
                   u.name AS user_name, c.title AS course_title
            FROM certificates cert
            JOIN users u ON u.id = cert.user_id
            JOIN courses c ON c.id = cert.course_id
            WHERE UPPER(cert.id) = ?`,
      args: [code]
    });
    const row = rows.rows[0];
    if (!row) throw notFound("Certificate not found. Check the code and try again.");
    res.json({
      valid: true,
      code: String(row.code),
      score: Number(row.score),
      issuedAt: String(row.issued_at ?? ""),
      userName: String(row.user_name),
      courseTitle: String(row.course_title)
    });
  } catch (error) {
    next(error);
  }
});

// server/src/routes/interests.ts
var import_express10 = require("express");
var import_zod6 = require("zod");
var interestsRouter = (0, import_express10.Router)();
interestsRouter.put("/me", ...requireStudent, async (req, res, next) => {
  try {
    const schema = import_zod6.z.object({ interests: import_zod6.z.array(import_zod6.z.string().min(1)).min(1) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw badRequest("Select at least one interest.");
    const cl = await db();
    const viewer = req.user;
    const categoryIds = await categoryIdByName(cl);
    const resolved = parsed.data.interests.filter((name) => categoryIds.has(name));
    if (resolved.length === 0) throw badRequest("Select at least one valid interest.");
    const stmts = [
      `DELETE FROM student_interests WHERE user_id = ${sqlString(viewer.id)};`,
      ...resolved.map((name) => `INSERT OR IGNORE INTO student_interests (user_id, category_id) VALUES (${sqlString(viewer.id)}, ${categoryIds.get(name)});`)
    ];
    await cl.batch(stmts, "write");
    res.json({ interests: resolved });
  } catch (error) {
    next(error);
  }
});

// server/src/routes/users.ts
var import_express11 = require("express");
var import_zod7 = require("zod");
var usersRouter = (0, import_express11.Router)();
async function listUsers(cl, q, role) {
  const rows = await cl.execute("SELECT id, name, email, role, active FROM users ORDER BY created_at, id;");
  const interestsByUser = /* @__PURE__ */ new Map();
  const interestRows = await cl.execute(`
    SELECT si.user_id AS user_id, c.name AS name FROM student_interests si JOIN categories c ON c.id = si.category_id ORDER BY c.id`);
  for (const row of interestRows.rows) {
    const list = interestsByUser.get(String(row.user_id)) ?? [];
    list.push(String(row.name));
    interestsByUser.set(String(row.user_id), list);
  }
  const needle = q.trim().toLowerCase();
  return rows.rows.map((row) => ({
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    role: String(row.role),
    active: Number(row.active) === 1,
    interests: interestsByUser.get(String(row.id)) ?? []
  })).filter((u) => (!role || u.role === role) && (!needle || `${u.name} ${u.email}`.toLowerCase().includes(needle)));
}
usersRouter.get("/", requireAuth, requireRole("administrator", "instructor"), requireActive, async (req, res, next) => {
  try {
    const cl = await db();
    const q = typeof req.query.q === "string" ? req.query.q : "";
    const role = typeof req.query.role === "string" ? req.query.role : "";
    res.json({ users: await listUsers(cl, q, role) });
  } catch (error) {
    next(error);
  }
});
usersRouter.get("/stats", requireAuth, requireRole("administrator", "instructor"), requireActive, async (_req, res, next) => {
  try {
    const cl = await db();
    const rows = await cl.execute("SELECT role, active, COUNT(*) AS n FROM users GROUP BY role, active;");
    const stats = { all: 0, student: 0, instructor: 0, administrator: 0, active: 0, inactive: 0 };
    rows.rows.forEach((row) => {
      const role = String(row.role);
      const n = Number(row.n);
      stats.all += n;
      stats[role] = (stats[role] ?? 0) + n;
      stats[Number(row.active) === 1 ? "active" : "inactive"] += n;
    });
    res.json({ stats });
  } catch (error) {
    next(error);
  }
});
usersRouter.post("/:id/status", requireAuth, requireRole("administrator"), requireActive, async (req, res, next) => {
  try {
    const schema = import_zod7.z.object({ active: import_zod7.z.boolean() });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw badRequest("Provide an active flag.");
    const cl = await db();
    const viewer = req.user;
    const target = await cl.execute({ sql: "SELECT id, role, active FROM users WHERE id = ?", args: [param(req.params["id"])] });
    const row = target.rows[0];
    if (!row) throw badRequest("User not found.");
    if (String(row.id) === viewer.id) throw forbidden("You cannot deactivate your own account.");
    if (String(row.role) === "administrator") throw forbidden("Administrator accounts cannot be deactivated.");
    await cl.execute({ sql: "UPDATE users SET active = ? WHERE id = ?", args: [parsed.data.active ? 1 : 0, String(row.id)] });
    const updated = await cl.execute({ sql: "SELECT id, name, email, role, active FROM users WHERE id = ?", args: [String(row.id)] });
    const u = updated.rows[0];
    res.json({
      user: {
        id: String(u.id),
        name: String(u.name),
        email: String(u.email),
        role: String(u.role),
        active: Number(u.active) === 1,
        interests: await userInterests(cl, String(u.id))
      }
    });
  } catch (error) {
    next(error);
  }
});

// server/src/routes/recommendations.ts
var import_express12 = require("express");
var import_zod8 = require("zod");

// server/src/evaluate.ts
function evaluate(users, courses, interactions) {
  const variants = [["Content-based", 0, 1], ["Collaborative", 1, 0], ["Hybrid 60 / 40", 0.6, 0.4], ["Hybrid 50 / 50", 0.5, 0.5], ["Hybrid 40 / 60", 0.4, 0.6], ["Hybrid 70 / 30", 0.7, 0.3]];
  const students = users.filter((u) => u.role === "student" && u.active);
  return variants.map(([name, cf, cbf]) => {
    const results = students.flatMap((u) => {
      const own = interactions.filter((x) => x.userId === u.id);
      const held = own.at(-1);
      if (!held || own.length < 4) return [];
      const train = interactions.filter((x) => x !== held);
      const known = own.filter((x) => x !== held).map((x) => x.courseId);
      return [metrics(recommend(u, courses, train, known, cf, cbf, 3).map((x) => x.course.id), [held.courseId], 3)];
    });
    const avg = (key) => results.reduce((s, r) => s + r[key], 0) / (results.length || 1);
    return { name, precision: avg("precision"), recall: avg("recall"), f1: avg("f1"), samples: results.length };
  });
}

// server/src/routes/recommendations.ts
var recommendationsRouter = (0, import_express12.Router)();
recommendationsRouter.get("/me", ...requireStudent, async (req, res, next) => {
  try {
    const cl = await db();
    const viewer = req.user;
    const [{ users, courses, interactions }, weights, enrolledRows, catalog] = await Promise.all([
      engineDataset(cl),
      readWeights(cl),
      cl.execute({ sql: "SELECT course_id FROM enrollments WHERE user_id = ?", args: [viewer.id] }),
      loadApprovedCourses(cl)
    ]);
    const target = users.find((u) => u.id === viewer.id);
    if (!target) throw badRequest("Student profile not found.");
    const enrolled = enrolledRows.rows.map((row) => String(row.course_id));
    const recs = recommend(target, courses, interactions, enrolled, weights.cf, weights.cbf, 6);
    const byId = new Map(catalog.map((c) => [c.id, c]));
    const fallback = (id) => ({
      id,
      title: id,
      description: "",
      category: "",
      tags: [],
      difficulty: "",
      instructor: "",
      instructorId: "",
      image: "",
      rating: 0,
      ratingCount: 0,
      students: 0,
      duration: 0,
      status: "approved",
      rejection: "",
      lessons: [],
      questions: [],
      passing: 80
    });
    const logStmts = recs.map((r) => `INSERT INTO recommendation_logs (user_id, course_id, score, method, reason, cf_score, cbf_score) VALUES (${sqlString(viewer.id)}, ${sqlString(r.course.id)}, ${r.score}, ${sqlString(r.method)}, ${sqlString(r.reason)}, ${r.cf}, ${r.cbf});`);
    if (logStmts.length > 0) await cl.batch(logStmts, "write");
    res.json({
      items: recs.map((r) => ({
        course: publicCourse(byId.get(r.course.id) ?? fallback(r.course.id), false),
        score: r.score,
        method: r.method,
        reason: r.reason,
        cf: r.cf,
        cbf: r.cbf
      }))
    });
  } catch (error) {
    next(error);
  }
});
recommendationsRouter.get("/interactions", requireAuth, requireActive, async (_req, res, next) => {
  try {
    const cl = await db();
    const rows = await cl.execute("SELECT user_id, course_id, weight FROM interactions;");
    res.json({
      interactions: rows.rows.map((row) => ({
        userId: String(row.user_id),
        courseId: String(row.course_id),
        weight: Number(row.weight)
      }))
    });
  } catch (error) {
    next(error);
  }
});
var adminRecommendationsRouter = (0, import_express12.Router)();
adminRecommendationsRouter.get("/weights", requireAuth, requireRole("administrator"), requireActive, async (_req, res, next) => {
  try {
    res.json(await readWeights(await db()));
  } catch (error) {
    next(error);
  }
});
adminRecommendationsRouter.put("/weights", requireAuth, requireRole("administrator"), requireActive, async (req, res, next) => {
  try {
    const schema = import_zod8.z.object({ cfWeight: import_zod8.z.number().min(0).max(1), cbfWeight: import_zod8.z.number().min(0).max(1).optional() });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw badRequest(parsed.error.issues[0]?.message ?? "Invalid weights.");
    const cf = parsed.data.cfWeight;
    const cbf = parsed.data.cbfWeight ?? 1 - cf;
    if (!validateWeights(cf, cbf)) throw badRequest("Recommendation weights must total 100%.");
    const cl = await db();
    await writeWeights(cl, cf, cbf);
    res.json({ cf, cbf });
  } catch (error) {
    next(error);
  }
});
adminRecommendationsRouter.get("/evaluate", requireAuth, requireRole("administrator"), requireActive, async (_req, res, next) => {
  try {
    const cl = await db();
    const { users, courses, interactions } = await engineDataset(cl);
    const results = evaluate(users, courses, interactions);
    const stmts = results.map((r) => `INSERT INTO ab_test_logs (variant, precision_at_k, recall_at_k, f1, samples) VALUES (${sqlString(r.name)}, ${r.precision}, ${r.recall}, ${r.f1}, ${r.samples});`);
    if (stmts.length > 0) await cl.batch(stmts, "write");
    res.json({ results });
  } catch (error) {
    next(error);
  }
});

// server/src/routes/uploads.ts
var import_express13 = require("express");
var import_multer = __toESM(require("multer"), 1);
var import_client_s3 = require("@aws-sdk/client-s3");
var uploadsRouter = (0, import_express13.Router)();
var MAX_BYTES = 20 * 1024 * 1024;
var upload = (0, import_multer.default)({
  storage: import_multer.default.memoryStorage(),
  limits: { fileSize: MAX_BYTES, files: 1 },
  fileFilter: (_req, file, cb) => {
    const mime = file.mimetype ?? "";
    const allowed = mime.startsWith("image/") || mime === "video/mp4" || mime === "video/webm";
    cb(null, allowed);
  }
});
function s3Configured() {
  return Boolean(
    process.env["S3_BUCKET"] && process.env["S3_REGION"] && process.env["S3_ENDPOINT"] && process.env["S3_ACCESS_KEY_ID"] && process.env["S3_SECRET_ACCESS_KEY"]
  );
}
function safeName(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-80) || "file";
}
uploadsRouter.post("/", requireAuth, upload.single("file"), async (req, res, next) => {
  try {
    const file = req.file;
    if (!file) throw new HttpError(400, 'Attach a file under the "file" field.');
    if (!s3Configured()) throw new HttpError(501, "storage-not-configured");
    const viewer = req.user;
    const key = `${viewer.id}/${Date.now()}-${safeName(file.originalname)}`;
    const client2 = new import_client_s3.S3Client({
      region: process.env["S3_REGION"],
      endpoint: process.env["S3_ENDPOINT"],
      forcePathStyle: true,
      credentials: {
        accessKeyId: process.env["S3_ACCESS_KEY_ID"],
        secretAccessKey: process.env["S3_SECRET_ACCESS_KEY"]
      }
    });
    await client2.send(new import_client_s3.PutObjectCommand({
      Bucket: process.env["S3_BUCKET"],
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype ?? "application/octet-stream"
    }));
    const base = String(process.env["S3_ENDPOINT"]).replace(/\/$/, "");
    res.status(201).json({ url: `${base}/${process.env["S3_BUCKET"]}/${key}`, key });
  } catch (error) {
    next(error);
  }
});

// server/src/health.ts
var import_express14 = require("express");
var healthRouter = (0, import_express14.Router)();
healthRouter.get("/", (_req, res) => {
  res.json({ ok: true });
});

// server/src/index.ts
function createApp() {
  const app2 = (0, import_express15.default)();
  app2.use((0, import_cors.default)());
  app2.use(import_express15.default.json({ limit: "21mb" }));
  app2.use("/api/health", healthRouter);
  app2.use("/api/auth", authRouter);
  app2.use("/api/courses", coursesRouter);
  app2.use("/api/courses", lessonsRouter);
  app2.use("/api/admin/courses", adminCoursesRouter);
  app2.use("/api/enrollments", enrollmentsRouter);
  app2.use("/api/completions", completionsRouter);
  app2.use("/api/favorites", favoritesRouter);
  app2.use("/api/ratings", ratingsRouter);
  app2.use("/api/notes", notesRouter);
  app2.use("/api/courses", quizzesRouter);
  app2.use("/api/certificates", certificatesRouter);
  app2.use("/api/interests", interestsRouter);
  app2.use("/api/users", usersRouter);
  app2.use("/api/recommendations", recommendationsRouter);
  app2.use("/api/admin/recommendations", adminRecommendationsRouter);
  app2.use("/api/uploads", uploadsRouter);
  app2.use("/api", (_req, res) => {
    res.status(404).json({ error: "Not found." });
  });
  app2.use((error, _req, res, _next) => {
    if (error instanceof HttpError) {
      res.status(error.status).json({ error: error.message });
      return;
    }
    const maybeZod = error;
    if (maybeZod && typeof maybeZod === "object" && Array.isArray(maybeZod.issues)) {
      res.status(400).json({ error: maybeZod.issues[0]?.message ?? "Invalid request." });
      return;
    }
    const message = error instanceof Error ? error.message : "Unexpected server error.";
    console.error("[learnhub] unhandled error:", error);
    res.status(500).json({ error: message });
  });
  return app2;
}
var app = createApp();
var index_default = app;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  app,
  createApp
});
