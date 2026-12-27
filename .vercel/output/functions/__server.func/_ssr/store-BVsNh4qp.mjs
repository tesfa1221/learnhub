import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-BVsNh4qp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
var categories = [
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
var quizBank = {
	"Web Development": [
		{
			prompt: "Which HTML element is the correct container for JavaScript?",
			options: [
				"<script>",
				"<javascript>",
				"<js>",
				"<code>"
			],
			correct: 0
		},
		{
			prompt: "Which CSS property controls text size?",
			options: [
				"font-weight",
				"text-size",
				"font-size",
				"text-style"
			],
			correct: 2
		},
		{
			prompt: "What does the React useEffect hook do?",
			options: [
				"Renders a component",
				"Manages side effects",
				"Creates state",
				"Routes pages"
			],
			correct: 1
		},
		{
			prompt: "What is the correct way to declare a JavaScript variable?",
			options: [
				"variable x = 5",
				"v x = 5",
				"let x = 5",
				"declare x = 5"
			],
			correct: 2
		},
		{
			prompt: "Which HTTP method is used to submit form data?",
			options: [
				"GET",
				"PUT",
				"POST",
				"DELETE"
			],
			correct: 2
		}
	],
	"UI/UX Design": [
		{
			prompt: "What is a wireframe?",
			options: [
				"A finished design",
				"A low-fidelity layout sketch",
				"A colour palette",
				"A font specimen"
			],
			correct: 1
		},
		{
			prompt: "What does UX stand for?",
			options: [
				"User Extension",
				"Universal Experience",
				"User Experience",
				"Unified Exchange"
			],
			correct: 2
		},
		{
			prompt: "Which principle involves grouping related items visually?",
			options: [
				"Proximity",
				"Contrast",
				"Alignment",
				"Repetition"
			],
			correct: 0
		},
		{
			prompt: "What is a design system?",
			options: [
				"A project management tool",
				"A set of reusable components and guidelines",
				"A type of wireframe",
				"An animation library"
			],
			correct: 1
		},
		{
			prompt: "What is the primary purpose of user research?",
			options: [
				"Pick colours",
				"Understand user needs and behaviours",
				"Write code",
				"Create logos"
			],
			correct: 1
		}
	],
	"Data Science": [
		{
			prompt: "Which Python library is used for data manipulation?",
			options: [
				"NumPy",
				"Pandas",
				"Matplotlib",
				"Scikit-learn"
			],
			correct: 1
		},
		{
			prompt: "What is a data frame?",
			options: [
				"A chart type",
				"A database table",
				"A 2D tabular data structure",
				"A Python loop"
			],
			correct: 2
		},
		{
			prompt: "What does CSV stand for?",
			options: [
				"Comma Separated Values",
				"Column Stored Values",
				"Computed Summary Values",
				"Central Statistics View"
			],
			correct: 0
		},
		{
			prompt: "Which chart type is best for showing distribution?",
			options: [
				"Pie chart",
				"Bar chart",
				"Histogram",
				"Line chart"
			],
			correct: 2
		},
		{
			prompt: "What is the purpose of data cleaning?",
			options: [
				"Adding more data",
				"Removing errors and inconsistencies",
				"Visualising data",
				"Building models"
			],
			correct: 1
		}
	],
	default: [
		{
			prompt: "What is the best first step when starting a project?",
			options: [
				"Write all the code",
				"Understand the requirements",
				"Publish the project",
				"Skip planning"
			],
			correct: 1
		},
		{
			prompt: "Why do we break a project into smaller parts?",
			options: [
				"To make it harder",
				"To avoid testing",
				"To make it easier to manage and reuse",
				"To remove requirements"
			],
			correct: 2
		},
		{
			prompt: "What is a useful way to validate your work?",
			options: [
				"Test it against requirements",
				"Assume it works",
				"Ignore feedback",
				"Only change colours"
			],
			correct: 0
		},
		{
			prompt: "What makes an effective learning practice?",
			options: [
				"Memorising without practice",
				"Avoiding questions",
				"Skipping fundamentals",
				"Applying concepts in small projects"
			],
			correct: 3
		},
		{
			prompt: "How should you respond to constructive feedback?",
			options: [
				"Ignore it",
				"Review it and improve your work",
				"Delete your work",
				"Stop learning"
			],
			correct: 1
		}
	]
};
function getQuiz(category) {
	return (quizBank[category] ?? quizBank["default"]).map((q) => ({
		...q,
		options: [...q.options]
	}));
}
function makeLessons(id, titles) {
	return titles.map((title, i) => ({
		id: `${id}-${i}`,
		title,
		content: `In this lesson, we explore ${title.toLowerCase()}. Start with the core principles, follow the demonstration, and apply what you have learned to your own project.\n\nPractice: write down three key takeaways. Build a small example, compare the result with your learning objectives, and reflect on what you would improve.`,
		video: "https://www.youtube-nocookie.com/embed/Ke90Tje7VS0",
		image: "",
		duration: 12 + i * 4
	}));
}
function img(cat) {
	return categoryImages[cat] ?? "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80";
}
var seeds = [
	[
		"react",
		"React: From Zero to Hero",
		"Web Development",
		"inst-sarah",
		"Sarah Johnson",
		"Intermediate",
		[
			"Welcome to your React journey",
			"Components and JSX",
			"Props and state",
			"Working with React hooks",
			"Building your first application",
			"Putting it all together"
		]
	],
	[
		"javascript",
		"Modern JavaScript Masterclass",
		"Web Development",
		"inst-sarah",
		"Sarah Johnson",
		"Intermediate",
		[
			"JavaScript essentials",
			"Functions and scope",
			"Arrays and objects",
			"Asynchronous JavaScript",
			"Building a project"
		]
	],
	[
		"typescript",
		"TypeScript in Practice",
		"Web Development",
		"inst-david",
		"David Chen",
		"Intermediate",
		[
			"TypeScript basics",
			"Types and interfaces",
			"Generics",
			"Decorators",
			"Real-world TypeScript"
		]
	],
	[
		"nextjs",
		"Next.js Full-Stack Development",
		"Web Development",
		"inst-sarah",
		"Sarah Johnson",
		"Advanced",
		[
			"Next.js fundamentals",
			"Server components",
			"Data fetching",
			"Deployment",
			"Performance"
		]
	],
	[
		"css",
		"CSS Mastery: Layouts and Animation",
		"Web Development",
		"inst-alex",
		"Alex Morgan",
		"Beginner",
		[
			"Box model and selectors",
			"Flexbox and Grid",
			"Transitions and animations",
			"Responsive design",
			"CSS architecture"
		]
	],
	[
		"nodejs",
		"Node.js Backend Development",
		"Web Development",
		"inst-david",
		"David Chen",
		"Intermediate",
		[
			"Node.js basics",
			"Express.js",
			"REST APIs",
			"Authentication",
			"Database integration"
		]
	],
	[
		"graphql",
		"GraphQL APIs",
		"Web Development",
		"inst-david",
		"David Chen",
		"Advanced",
		[
			"GraphQL fundamentals",
			"Schemas and resolvers",
			"Mutations",
			"Subscriptions",
			"GraphQL at scale"
		]
	],
	[
		"webperf",
		"Web Performance Optimisation",
		"Web Development",
		"inst-sarah",
		"Sarah Johnson",
		"Advanced",
		[
			"Core web vitals",
			"Lazy loading",
			"Caching strategies",
			"Bundle analysis",
			"Performance budgets"
		]
	],
	[
		"ux",
		"UI/UX Design Fundamentals",
		"UI/UX Design",
		"inst-alex",
		"Alex Morgan",
		"Beginner",
		[
			"Thinking like a designer",
			"Understanding your users",
			"Wireframes and flows",
			"Visual design principles",
			"Prototyping and testing"
		]
	],
	[
		"figma",
		"Design Systems in Figma",
		"UI/UX Design",
		"inst-alex",
		"Alex Morgan",
		"Intermediate",
		[
			"Design system foundations",
			"Colours and typography",
			"Building components",
			"Variables and variants",
			"Sharing your system"
		]
	],
	[
		"motion",
		"Motion Design for the Web",
		"UI/UX Design",
		"inst-alex",
		"Alex Morgan",
		"Intermediate",
		[
			"Animation principles",
			"Micro-interactions",
			"Transitions",
			"Lottie and SVG",
			"Motion in design systems"
		]
	],
	[
		"uxresearch",
		"User Research Methods",
		"UI/UX Design",
		"inst-rachel",
		"Rachel Adams",
		"Beginner",
		[
			"Why research matters",
			"Interview techniques",
			"Usability testing",
			"Surveys and analytics",
			"Synthesising findings"
		]
	],
	[
		"accessibility",
		"Accessible Design",
		"UI/UX Design",
		"inst-alex",
		"Alex Morgan",
		"Beginner",
		[
			"Why accessibility matters",
			"WCAG guidelines",
			"Colour and contrast",
			"Keyboard navigation",
			"Screen reader testing"
		]
	],
	[
		"prototype",
		"Advanced Prototyping",
		"UI/UX Design",
		"inst-alex",
		"Alex Morgan",
		"Advanced",
		[
			"High-fidelity prototyping",
			"Interactive states",
			"Handoff to development",
			"User testing prototypes",
			"Iterating on feedback"
		]
	],
	[
		"python",
		"Python for Data Science",
		"Data Science",
		"inst-david",
		"David Chen",
		"Beginner",
		[
			"Getting started with Python",
			"Working with data",
			"Exploring with pandas",
			"Data visualisation",
			"Your first data project"
		]
	],
	[
		"ml",
		"Machine Learning Foundations",
		"Data Science",
		"inst-david",
		"David Chen",
		"Intermediate",
		[
			"What is machine learning?",
			"Supervised learning",
			"Unsupervised learning",
			"Model evaluation",
			"Building a classifier"
		]
	],
	[
		"sql",
		"SQL for Data Analysis",
		"Data Science",
		"inst-david",
		"David Chen",
		"Beginner",
		[
			"Database basics",
			"SELECT fundamentals",
			"Joins and aggregations",
			"Subqueries",
			"Real-world analysis"
		]
	],
	[
		"datavis",
		"Data Visualisation with Python",
		"Data Science",
		"inst-david",
		"David Chen",
		"Intermediate",
		[
			"Matplotlib basics",
			"Seaborn",
			"Interactive charts",
			"Dashboards",
			"Storytelling with data"
		]
	],
	[
		"stats",
		"Statistics for Data Science",
		"Data Science",
		"inst-rachel",
		"Rachel Adams",
		"Beginner",
		[
			"Descriptive statistics",
			"Probability",
			"Hypothesis testing",
			"Regression",
			"Practical statistics"
		]
	],
	[
		"nlp",
		"Natural Language Processing",
		"Data Science",
		"inst-david",
		"David Chen",
		"Advanced",
		[
			"Text preprocessing",
			"Bag of words",
			"Sentiment analysis",
			"Transformers",
			"Building an NLP pipeline"
		]
	],
	[
		"business",
		"Business Strategy Essentials",
		"Business",
		"inst-rachel",
		"Rachel Adams",
		"Beginner",
		[
			"Finding your opportunity",
			"Understanding your market",
			"Business models",
			"Measuring success"
		]
	],
	[
		"finance",
		"Finance for Non-Finance Managers",
		"Business",
		"inst-rachel",
		"Rachel Adams",
		"Beginner",
		[
			"Reading financial statements",
			"Budgeting basics",
			"Cash flow",
			"Pricing strategy",
			"Financial decisions"
		]
	],
	[
		"leadership",
		"Leadership and Management",
		"Business",
		"inst-rachel",
		"Rachel Adams",
		"Intermediate",
		[
			"Leadership styles",
			"Building teams",
			"Giving feedback",
			"Managing conflict",
			"Strategic thinking"
		]
	],
	[
		"startup",
		"The Lean Startup",
		"Business",
		"inst-rachel",
		"Rachel Adams",
		"Intermediate",
		[
			"Minimum viable product",
			"Build-measure-learn",
			"Pivoting",
			"Growth metrics",
			"Fundraising basics"
		]
	],
	[
		"negotiation",
		"Negotiation Skills",
		"Business",
		"inst-rachel",
		"Rachel Adams",
		"Beginner",
		[
			"Principles of negotiation",
			"Preparation",
			"BATNA",
			"Active listening",
			"Closing deals"
		]
	],
	[
		"marketing",
		"Digital Marketing Foundations",
		"Marketing",
		"inst-rachel",
		"Rachel Adams",
		"Beginner",
		[
			"Knowing your audience",
			"Content that connects",
			"Search fundamentals",
			"Measuring campaigns"
		]
	],
	[
		"seo",
		"SEO: Rank Higher on Google",
		"Marketing",
		"inst-rachel",
		"Rachel Adams",
		"Beginner",
		[
			"How search engines work",
			"Keyword research",
			"On-page SEO",
			"Link building",
			"Technical SEO"
		]
	],
	[
		"social",
		"Social Media Marketing",
		"Marketing",
		"inst-rachel",
		"Rachel Adams",
		"Beginner",
		[
			"Platform strategy",
			"Content creation",
			"Community management",
			"Paid social",
			"Analytics"
		]
	],
	[
		"email",
		"Email Marketing That Works",
		"Marketing",
		"inst-james",
		"James Wilson",
		"Beginner",
		[
			"List building",
			"Writing subject lines",
			"Segmentation",
			"Automation",
			"Measuring performance"
		]
	],
	[
		"photo",
		"Photography: Tell Your Story",
		"Photography",
		"inst-james",
		"James Wilson",
		"Beginner",
		[
			"Understanding light",
			"Composition essentials",
			"Working with your camera",
			"Editing your story"
		]
	],
	[
		"portrait",
		"Portrait Photography",
		"Photography",
		"inst-james",
		"James Wilson",
		"Intermediate",
		[
			"Portrait lighting",
			"Posing techniques",
			"Working with natural light",
			"Studio photography",
			"Post-processing portraits"
		]
	],
	[
		"street",
		"Street Photography",
		"Photography",
		"inst-james",
		"James Wilson",
		"Beginner",
		[
			"The street mindset",
			"Camera settings for the street",
			"Finding your subjects",
			"Ethics",
			"Building a street portfolio"
		]
	],
	[
		"editing",
		"Photo Editing with Lightroom",
		"Photography",
		"inst-james",
		"James Wilson",
		"Beginner",
		[
			"Lightroom interface",
			"Colour grading",
			"Exposure and contrast",
			"Presets",
			"Export and sharing"
		]
	],
	[
		"growth",
		"Build Better Learning Habits",
		"Personal Development",
		"inst-rachel",
		"Rachel Adams",
		"Beginner",
		[
			"Setting meaningful goals",
			"Designing your routine",
			"Focus and deep work",
			"Reflecting and improving"
		]
	],
	[
		"productivity",
		"Deep Work and Productivity",
		"Personal Development",
		"inst-rachel",
		"Rachel Adams",
		"Beginner",
		[
			"The case for deep work",
			"Eliminating distractions",
			"Time blocking",
			"Energy management",
			"Saying no strategically"
		]
	],
	[
		"communication",
		"Communication Skills",
		"Personal Development",
		"inst-rachel",
		"Rachel Adams",
		"Beginner",
		[
			"Listening actively",
			"Speaking with clarity",
			"Written communication",
			"Presenting your ideas",
			"Difficult conversations"
		]
	],
	[
		"mindset",
		"Growth Mindset in Practice",
		"Personal Development",
		"inst-rachel",
		"Rachel Adams",
		"Beginner",
		[
			"Fixed vs growth mindset",
			"Embracing challenges",
			"Learning from failure",
			"Seeking feedback",
			"Building resilience"
		]
	],
	[
		"mobile",
		"Build Your First Mobile App",
		"Mobile Development",
		"inst-sarah",
		"Sarah Johnson",
		"Intermediate",
		[
			"Mobile fundamentals",
			"Building screens",
			"Navigation and state",
			"Testing your app"
		]
	],
	[
		"reactnative",
		"React Native Essentials",
		"Mobile Development",
		"inst-sarah",
		"Sarah Johnson",
		"Intermediate",
		[
			"React Native setup",
			"Core components",
			"Navigation",
			"Device APIs",
			"Publishing your app"
		]
	],
	[
		"flutter",
		"Flutter & Dart Foundations",
		"Mobile Development",
		"inst-sarah",
		"Sarah Johnson",
		"Beginner",
		[
			"Dart basics",
			"Flutter widgets",
			"Layouts",
			"State management",
			"App deployment"
		]
	],
	[
		"pwa",
		"Progressive Web Apps",
		"Mobile Development",
		"inst-sarah",
		"Sarah Johnson",
		"Intermediate",
		[
			"Service workers",
			"Caching strategies",
			"Offline support",
			"Push notifications",
			"PWA performance"
		]
	],
	[
		"security",
		"Cybersecurity Essentials",
		"Cybersecurity",
		"inst-david",
		"David Chen",
		"Beginner",
		[
			"Security fundamentals",
			"Understanding threats",
			"Protecting accounts",
			"Security in practice"
		]
	],
	[
		"ethical",
		"Ethical Hacking Basics",
		"Cybersecurity",
		"inst-david",
		"David Chen",
		"Intermediate",
		[
			"Penetration testing concepts",
			"Reconnaissance",
			"Vulnerability scanning",
			"Exploitation basics",
			"Responsible disclosure"
		]
	],
	[
		"network",
		"Network Security",
		"Cybersecurity",
		"inst-david",
		"David Chen",
		"Intermediate",
		[
			"Network protocols",
			"Firewalls and IDS",
			"VPNs",
			"Packet analysis",
			"Securing your network"
		]
	],
	[
		"appsec",
		"Application Security",
		"Cybersecurity",
		"inst-david",
		"David Chen",
		"Advanced",
		[
			"OWASP Top 10",
			"Injection attacks",
			"Authentication flaws",
			"Secure coding",
			"Security testing"
		]
	],
	[
		"cryptography",
		"Cryptography Fundamentals",
		"Cybersecurity",
		"inst-david",
		"David Chen",
		"Intermediate",
		[
			"Symmetric encryption",
			"Public key cryptography",
			"Hashing",
			"TLS/SSL",
			"Cryptography in practice"
		]
	],
	[
		"cloud",
		"Cloud Computing Foundations",
		"Cloud Computing",
		"inst-david",
		"David Chen",
		"Beginner",
		[
			"What is cloud computing?",
			"Core cloud services",
			"Architecture essentials",
			"Deploying responsibly"
		]
	],
	[
		"aws",
		"AWS for Developers",
		"Cloud Computing",
		"inst-david",
		"David Chen",
		"Intermediate",
		[
			"AWS core services",
			"EC2 and S3",
			"Lambda and serverless",
			"RDS and databases",
			"IAM and security"
		]
	],
	[
		"devops",
		"DevOps and CI/CD",
		"Cloud Computing",
		"inst-sarah",
		"Sarah Johnson",
		"Intermediate",
		[
			"DevOps principles",
			"Git workflows",
			"CI/CD pipelines",
			"Docker basics",
			"Kubernetes intro"
		]
	],
	[
		"terraform",
		"Infrastructure as Code",
		"Cloud Computing",
		"inst-david",
		"David Chen",
		"Advanced",
		[
			"IaC concepts",
			"Terraform basics",
			"Modules and state",
			"Multi-cloud with Terraform",
			"IaC best practices"
		]
	]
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
var ratings = [
	4.9,
	4.8,
	4.9,
	4.8,
	4.7,
	4.6,
	4.8,
	4.9,
	4.7,
	4.8
];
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
var initialCourses = seeds.map((s, i) => ({
	id: s[0],
	title: s[1],
	category: s[2],
	instructorId: s[3],
	instructor: s[4],
	difficulty: s[5],
	description: `Master ${s[1]}. This practical, hands-on course covers everything you need to know — from first principles through real-world applications.`,
	tags: [
		s[2],
		s[0],
		s[5]
	],
	image: courseImages[s[0]] ?? img(s[2]),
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
	[
		"Web Development",
		"UI/UX Design",
		"Data Science"
	],
	[
		"Mobile Development",
		"Web Development",
		"Cloud Computing"
	],
	[
		"Data Science",
		"Business",
		"Personal Development"
	],
	[
		"UI/UX Design",
		"Photography",
		"Marketing"
	],
	[
		"Cybersecurity",
		"Cloud Computing",
		"Web Development"
	],
	[
		"Business",
		"Marketing",
		"Personal Development"
	],
	[
		"Data Science",
		"Machine Learning",
		"Web Development"
	],
	[
		"Photography",
		"Personal Development",
		"Business"
	]
];
var initialUsers = [
	{
		id: "admin",
		name: "Jordan Lee",
		email: "jordan@learnhub.demo",
		role: "administrator",
		active: true,
		interests: []
	},
	{
		id: "inst-sarah",
		name: "Sarah Johnson",
		email: "sarah@learnhub.demo",
		role: "instructor",
		active: true,
		interests: ["Web Development", "Mobile Development"]
	},
	{
		id: "inst-alex",
		name: "Alex Morgan",
		email: "alex.m@learnhub.demo",
		role: "instructor",
		active: true,
		interests: ["UI/UX Design", "Photography"]
	},
	{
		id: "inst-david",
		name: "David Chen",
		email: "david@learnhub.demo",
		role: "instructor",
		active: true,
		interests: [
			"Data Science",
			"Cybersecurity",
			"Cloud Computing"
		]
	},
	{
		id: "inst-rachel",
		name: "Rachel Adams",
		email: "rachel@learnhub.demo",
		role: "instructor",
		active: true,
		interests: [
			"Business",
			"Marketing",
			"Personal Development"
		]
	},
	{
		id: "inst-james",
		name: "James Wilson",
		email: "james@learnhub.demo",
		role: "instructor",
		active: true,
		interests: ["Photography", "Marketing"]
	},
	{
		id: "student",
		name: "Alex Johnson",
		email: "alex@learnhub.demo",
		role: "student",
		active: true,
		interests: [
			"Web Development",
			"UI/UX Design",
			"Data Science"
		]
	},
	...Array.from({ length: 30 }, (_, i) => ({
		id: `peer-${i}`,
		name: studentNames[i + 1] ?? `Student ${i + 2}`,
		email: `learner${i + 1}@learnhub.demo`,
		role: "student",
		active: i !== 12 && i !== 19,
		interests: interestPool[i % interestPool.length] ?? ["Web Development"]
	})),
	{
		id: "cold-1",
		name: "Tyler Brooks",
		email: "tyler@learnhub.demo",
		role: "student",
		active: true,
		interests: ["Cybersecurity"]
	},
	{
		id: "cold-2",
		name: "Chloe Evans",
		email: "chloe@learnhub.demo",
		role: "student",
		active: true,
		interests: ["Photography", "Marketing"]
	},
	{
		id: "cold-3",
		name: "Ryan Foster",
		email: "ryan@learnhub.demo",
		role: "student",
		active: true,
		interests: ["Data Science"]
	},
	{
		id: "cold-4",
		name: "Zoe Mitchell",
		email: "zoe@learnhub.demo",
		role: "student",
		active: true,
		interests: ["UI/UX Design", "Personal Development"]
	}
];
var baseInteractions = [
	{
		userId: "student",
		courseId: "react",
		weight: 5
	},
	{
		userId: "student",
		courseId: "ux",
		weight: 4
	},
	{
		userId: "student",
		courseId: "python",
		weight: 3
	}
];
var coldInteractions = [
	{
		userId: "cold-1",
		courseId: "security",
		weight: 4
	},
	{
		userId: "cold-2",
		courseId: "photo",
		weight: 3
	},
	{
		userId: "cold-3",
		courseId: "python",
		weight: 2
	}
];
var peerCourseMatrix = [];
var popularCourses = [
	"react",
	"javascript",
	"ux",
	"figma",
	"python",
	"ml",
	"sql",
	"business",
	"cloud",
	"aws",
	"security",
	"mobile",
	"nodejs",
	"marketing",
	"growth"
];
for (let p = 0; p < 30; p++) {
	const userId = `peer-${p}`;
	const pool = [...popularCourses];
	const count = 4 + p % 5;
	pool.sort(() => Math.sin(p * 7 + pool.indexOf(pool[0] ?? "")) - .5).slice(0, count).forEach((courseId, j) => {
		peerCourseMatrix.push([
			userId,
			courseId,
			j === 0 ? 5 : 2 + (p + j) % 4
		]);
	});
}
var initialInteractions = [
	...baseInteractions,
	...coldInteractions,
	...peerCourseMatrix.map(([userId, courseId, weight]) => ({
		userId,
		courseId,
		weight
	}))
];
var initialEnrolled = { student: [
	"react",
	"ux",
	"python"
] };
var initialCompleted = { student: [
	"react-0",
	"react-1",
	"react-2",
	"react-3",
	"ux-0",
	"ux-1",
	"python-0"
] };
function metadata(title) {
	return { meta: [
		{ title: `${title} · LearnHub` },
		{
			name: "description",
			content: "Discover your next chapter. Learn, grow, and reach your goals with personalized courses on LearnHub."
		},
		{
			property: "og:title",
			content: `${title} · LearnHub`
		},
		{
			property: "og:description",
			content: "A more personal way to learn. Courses, progress, and recommendations made for you."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] };
}
var USERS_KEY = "lh_users";
var SESSION_KEY = "lh_session";
var SEED_PASSWORDS = {
	"student": "student123",
	"admin": "admin123",
	"inst-sarah": "instructor123",
	"inst-alex": "instructor123",
	"inst-david": "instructor123",
	"inst-rachel": "instructor123",
	"inst-james": "instructor123"
};
function getStoredUsers() {
	try {
		const raw = localStorage.getItem(USERS_KEY);
		if (raw) {
			const parsed = JSON.parse(raw);
			if (Array.isArray(parsed) && parsed.length > 0) return parsed;
		}
	} catch {}
	const seeded = initialUsers.map((u) => ({
		id: u.id,
		name: u.name,
		email: u.email,
		passwordHash: btoa(SEED_PASSWORDS[u.id] ?? "password123"),
		role: u.role,
		active: u.active,
		interests: u.interests,
		createdAt: (/* @__PURE__ */ new Date(Date.now() - 2592e6)).toISOString()
	}));
	saveStoredUsers(seeded);
	return seeded;
}
function saveStoredUsers(users) {
	localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
function getSession() {
	return localStorage.getItem(SESSION_KEY);
}
function saveSession(userId) {
	localStorage.setItem(SESSION_KEY, userId);
}
function clearSession() {
	localStorage.removeItem(SESSION_KEY);
}
function register(name, email, password, role, interests) {
	const trimmedEmail = email.trim().toLowerCase();
	const trimmedName = name.trim();
	if (!trimmedName) throw new Error("Name is required.");
	if (!trimmedEmail) throw new Error("Email is required.");
	if (password.length < 8) throw new Error("Password must be at least 8 characters.");
	if (role === "student" && interests.length === 0) throw new Error("Select at least one interest.");
	const users = getStoredUsers();
	if (users.some((u) => u.email.toLowerCase() === trimmedEmail)) throw new Error("An account with this email already exists.");
	const newUser = {
		id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
		name: trimmedName,
		email: trimmedEmail,
		passwordHash: btoa(password),
		role,
		active: true,
		interests,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	saveStoredUsers([...users, newUser]);
	saveSession(newUser.id);
	return newUser;
}
function loginUser(email, password) {
	const trimmedEmail = email.trim().toLowerCase();
	const user = getStoredUsers().find((u) => u.email.toLowerCase() === trimmedEmail);
	if (!user) throw new Error("No account found with this email address.");
	if (!user.active) throw new Error("This account has been deactivated.");
	if (user.passwordHash !== btoa(password)) throw new Error("Incorrect password.");
	saveSession(user.id);
	return user;
}
function logoutUser() {
	clearSession();
}
function getCurrentUser() {
	const id = getSession();
	if (!id) return null;
	return getStoredUsers().find((u) => u.id === id) ?? null;
}
function updateStoredUser(updated) {
	const users = getStoredUsers();
	const idx = users.findIndex((u) => u.id === updated.id);
	if (idx === -1) throw new Error("User not found.");
	const merged = {
		...users[idx],
		...updated
	};
	users[idx] = merged;
	saveStoredUsers(users);
	return merged;
}
function deleteStoredUser(id) {
	saveStoredUsers(getStoredUsers().filter((u) => u.id !== id));
	clearSession();
}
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
function recommend(user, courses, interactions, enrolled, cf = .6, cbf = .4, k = 6) {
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
	const neighbors = Object.entries(matrix).filter(([id]) => id !== user.id).map(([id, row]) => ({
		id,
		row,
		similarity: cosine(mine, row)
	})).filter((n) => n.similarity > .05).sort((a, b) => b.similarity - a.similarity).slice(0, 20);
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
	const chosen = eligible.map((course) => {
		const a = ns[course.id] ?? 0, b = nc[course.id] ?? 0;
		const matches = user.interests.includes(course.category);
		return {
			course,
			score: cold ? b : cf * a + cbf * b,
			method: cold ? "content" : "hybrid",
			reason: cold || matches || a === 0 ? `Matches your interest in ${course.category}.` : `${counts[course.id] ?? 0} similar learners enjoyed this course.`,
			cf: a,
			cbf: b
		};
	}).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, k);
	if (cold && chosen.length < k) {
		const ids = chosen.map((x) => x.course.id);
		eligible.filter((c) => !ids.includes(c.id)).sort((a, b) => b.students * b.rating - a.students * a.rating).slice(0, k - chosen.length).forEach((course) => chosen.push({
			course,
			score: 0,
			method: "popular",
			reason: "Popular among students on LearnHub.",
			cf: 0,
			cbf: 0
		}));
	}
	return chosen;
}
function metrics(predicted, actual, k) {
	const hits = predicted.slice(0, k).filter((id) => actual.includes(id)).length;
	const precision = hits / k, recall = actual.length ? hits / actual.length : 0;
	return {
		precision,
		recall,
		f1: precision + recall ? 2 * precision * recall / (precision + recall) : 0
	};
}
function evaluate(users, courses, interactions) {
	const variants = [
		[
			"Content-based",
			0,
			1
		],
		[
			"Collaborative",
			1,
			0
		],
		[
			"Hybrid 60 / 40",
			.6,
			.4
		],
		[
			"Hybrid 50 / 50",
			.5,
			.5
		],
		[
			"Hybrid 40 / 60",
			.4,
			.6
		],
		[
			"Hybrid 70 / 30",
			.7,
			.3
		]
	];
	const students = users.filter((u) => u.role === "student" && u.active);
	return variants.map(([name, cf, cbf]) => {
		const results = students.flatMap((u) => {
			const own = interactions.filter((x) => x.userId === u.id);
			const held = own.at(-1);
			if (!held || own.length < 4) return [];
			return [metrics(recommend(u, courses, interactions.filter((x) => x !== held), own.filter((x) => x !== held).map((x) => x.courseId), cf, cbf, 3).map((x) => x.course.id), [held.courseId], 3)];
		});
		const avg = (key) => results.reduce((s, r) => s + r[key], 0) / (results.length || 1);
		return {
			name,
			precision: avg("precision"),
			recall: avg("recall"),
			f1: avg("f1"),
			samples: results.length
		};
	});
}
function canCertify(lessonIds, completed, quizScore, passing) {
	return lessonIds.length > 0 && lessonIds.every((id) => completed.includes(id)) && quizScore >= passing;
}
function gradeQuiz(correct, answers) {
	if (correct.length === 0 || correct.length !== answers.length) return 0;
	const hits = correct.filter((v, i) => v === answers[i]).length;
	return Math.round(hits / correct.length * 100);
}
/** API-mode flag: the app talks to the real backend only when VITE_API_BASE is set. */
var API_BASE = ({
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/"
}["VITE_API_BASE"] ?? "").replace(/\/$/, "");
var API_ENABLED = API_BASE.length > 0;
var TOKEN_KEY = "lh_token";
function getToken() {
	try {
		return localStorage.getItem(TOKEN_KEY);
	} catch {
		return null;
	}
}
function setToken(token) {
	try {
		localStorage.setItem(TOKEN_KEY, token);
	} catch {}
}
function clearToken() {
	try {
		localStorage.removeItem(TOKEN_KEY);
	} catch {}
}
var LearnHubApi = class {
	baseUrl;
	token;
	constructor(baseUrl, token) {
		this.baseUrl = baseUrl;
		this.token = token;
	}
	async request(path, method = "GET", body) {
		const token = this.token();
		const response = await fetch(`${this.baseUrl.replace(/\/$/, "")}${path}`, {
			method,
			headers: {
				"Content-Type": "application/json",
				...token ? { Authorization: `Bearer ${token}` } : {}
			},
			...body !== void 0 ? { body: JSON.stringify(body) } : {}
		});
		if (!response.ok) {
			let message = `LearnHub API request failed (${response.status}).`;
			try {
				const payload = await response.json();
				if (typeof payload.error === "string" && payload.error.length > 0) message = payload.error;
			} catch {}
			throw new Error(message);
		}
		return response.json();
	}
	register(input) {
		return this.request("/api/auth/register", "POST", input);
	}
	login(email, password) {
		return this.request("/api/auth/login", "POST", {
			email,
			password
		});
	}
	me() {
		return this.request("/api/auth/me");
	}
	updateProfile(name, email) {
		return this.request("/api/auth/profile", "PATCH", {
			name,
			email
		});
	}
	changePassword(currentPassword, newPassword) {
		return this.request("/api/auth/password", "PATCH", {
			currentPassword,
			newPassword
		});
	}
	deleteAccount() {
		return this.request("/api/auth/account", "DELETE");
	}
	listCourses(params = {}) {
		const query = new URLSearchParams();
		Object.entries(params).forEach(([key, value]) => query.set(key, String(value)));
		const suffix = query.toString();
		return this.request(`/api/courses${suffix ? `?${suffix}` : ""}`);
	}
	getCourse(id) {
		return this.request(`/api/courses/${encodeURIComponent(id)}`);
	}
	createCourse(course) {
		return this.request("/api/courses", "POST", coursePayload(course));
	}
	updateCourse(id, course) {
		return this.request(`/api/courses/${encodeURIComponent(id)}`, "PATCH", coursePayload(course));
	}
	deleteCourse(id) {
		return this.request(`/api/courses/${encodeURIComponent(id)}`, "DELETE");
	}
	submitCourse(id) {
		return this.request(`/api/courses/${encodeURIComponent(id)}/submit`, "POST");
	}
	reorderLessons(id, lessonIds) {
		return this.request(`/api/courses/${encodeURIComponent(id)}/lessons/reorder`, "PATCH", { lessonIds });
	}
	approveCourse(id) {
		return this.request(`/api/admin/courses/${encodeURIComponent(id)}/approve`, "POST");
	}
	rejectCourse(id, reason) {
		return this.request(`/api/admin/courses/${encodeURIComponent(id)}/reject`, "POST", { reason });
	}
	enroll(courseId) {
		return this.request(`/api/enrollments/${encodeURIComponent(courseId)}`, "POST");
	}
	listEnrollments() {
		return this.request("/api/enrollments/me");
	}
	progress(courseId) {
		return this.request(`/api/enrollments/me/${encodeURIComponent(courseId)}/progress`);
	}
	completeLesson(lessonId) {
		return this.request(`/api/completions/${encodeURIComponent(lessonId)}`, "POST");
	}
	listFavorites() {
		return this.request("/api/favorites/me");
	}
	toggleFavorite(courseId) {
		return this.request(`/api/favorites/${encodeURIComponent(courseId)}`, "POST");
	}
	rateCourse(courseId, rating) {
		return this.request(`/api/ratings/${encodeURIComponent(courseId)}`, "POST", { rating });
	}
	getNote(lessonId) {
		return this.request(`/api/notes/me/${encodeURIComponent(lessonId)}`);
	}
	saveNote(lessonId, note) {
		return this.request(`/api/notes/me/${encodeURIComponent(lessonId)}`, "PUT", { note });
	}
	getQuiz(courseId) {
		return this.request(`/api/courses/${encodeURIComponent(courseId)}/quiz`);
	}
	submitQuiz(courseId, answers) {
		return this.request(`/api/courses/${encodeURIComponent(courseId)}/quiz`, "POST", { answers });
	}
	listCertificates() {
		return this.request("/api/certificates/me");
	}
	verifyCertificate(code) {
		return this.request(`/api/certificates/verify/${encodeURIComponent(code)}`);
	}
	updateInterests(interests) {
		return this.request("/api/interests/me", "PUT", { interests });
	}
	listUsers(q = "", role = "") {
		const query = new URLSearchParams();
		if (q) query.set("q", q);
		if (role) query.set("role", role);
		const suffix = query.toString();
		return this.request(`/api/users${suffix ? `?${suffix}` : ""}`);
	}
	userStats() {
		return this.request("/api/users/stats");
	}
	setUserStatus(id, active) {
		return this.request(`/api/users/${encodeURIComponent(id)}/status`, "POST", { active });
	}
	myRecommendations() {
		return this.request("/api/recommendations/me");
	}
	interactions() {
		return this.request("/api/recommendations/interactions");
	}
	weights() {
		return this.request("/api/admin/recommendations/weights");
	}
	updateWeights(cfWeight) {
		return this.request("/api/admin/recommendations/weights", "PUT", { cfWeight });
	}
	evaluate() {
		return this.request("/api/admin/recommendations/evaluate");
	}
	async uploadFile(file) {
		const token = this.token();
		const form = new FormData();
		form.append("file", file);
		const response = await fetch(`${this.baseUrl.replace(/\/$/, "")}/api/uploads`, {
			method: "POST",
			headers: token ? { Authorization: `Bearer ${token}` } : {},
			body: form
		});
		if (!response.ok) {
			let message = `LearnHub API request failed (${response.status}).`;
			try {
				const payload = await response.json();
				if (typeof payload.error === "string" && payload.error.length > 0) message = payload.error;
			} catch {}
			throw new Error(message);
		}
		return response.json();
	}
};
function coursePayload(course) {
	return {
		id: course.id,
		title: course.title,
		description: course.description,
		category: course.category,
		difficulty: course.difficulty,
		image: course.image,
		duration: course.duration,
		passing: course.passing,
		tags: course.tags,
		status: course.status === "draft" || course.status === "pending" ? course.status : "pending",
		lessons: course.lessons.map((l) => ({
			id: l.id,
			title: l.title,
			content: l.content,
			video: l.video,
			image: l.image,
			duration: l.duration
		})),
		questions: course.questions.map((q) => ({
			prompt: q.prompt,
			options: q.options,
			correct: q.correct
		}))
	};
}
var learnhubApi = new LearnHubApi(API_BASE, getToken);
var EMPTY_USER_DATA = {
	enrolled: [],
	completed: [],
	favorites: [],
	notes: {},
	scores: {},
	ratings: {}
};
function dataKey(userId) {
	return `lh_data_${userId}`;
}
function loadUserData(userId) {
	const defaults = userId === "student" ? {
		enrolled: initialEnrolled["student"] ?? [],
		completed: initialCompleted["student"] ?? [],
		favorites: ["figma"],
		notes: {},
		scores: {},
		ratings: {}
	} : { ...EMPTY_USER_DATA };
	try {
		const raw = localStorage.getItem(dataKey(userId));
		if (raw) return JSON.parse(raw);
	} catch {}
	return defaults;
}
function saveUserData(userId, data) {
	localStorage.setItem(dataKey(userId), JSON.stringify(data));
}
function storedToUser(su) {
	return {
		id: su.id,
		name: su.name,
		email: su.email,
		role: su.role,
		active: su.active,
		interests: su.interests
	};
}
function apiUserToUser(u) {
	return {
		id: u.id,
		name: u.name,
		email: u.email,
		role: u.role,
		active: u.active,
		interests: u.interests
	};
}
function apiCourseToCourse(c) {
	return {
		id: c.id,
		title: c.title,
		description: c.description,
		category: c.category,
		tags: c.tags ?? [],
		difficulty: c.difficulty,
		instructor: c.instructor,
		instructorId: c.instructorId,
		image: c.image,
		rating: c.rating,
		students: c.students,
		duration: c.duration,
		status: c.status,
		rejection: c.rejection,
		lessons: c.lessons ?? [],
		questions: c.questions ?? [],
		passing: c.passing
	};
}
function buildUsers() {
	const stored = getStoredUsers();
	const map = new Map(initialUsers.map((u) => [u.id, u]));
	stored.forEach((su) => map.set(su.id, storedToUser(su)));
	return Array.from(map.values());
}
var INTERACTIONS_KEY = "lh_interactions";
function loadInteractions() {
	try {
		const raw = localStorage.getItem(INTERACTIONS_KEY);
		if (raw) return JSON.parse(raw);
	} catch {}
	return [...initialInteractions];
}
function saveInteractions(interactions) {
	localStorage.setItem(INTERACTIONS_KEY, JSON.stringify(interactions));
}
var COURSES_KEY = "lh_courses";
var COURSES_SCHEMA_KEY = "lh_courses_schema";
var COURSES_SCHEMA_VERSION = 2;
function loadCourses() {
	try {
		const schemaOk = localStorage.getItem(COURSES_SCHEMA_KEY) === String(COURSES_SCHEMA_VERSION);
		const raw = localStorage.getItem(COURSES_KEY);
		if (raw && schemaOk) {
			const parsed = JSON.parse(raw);
			if (!(!Array.isArray(parsed) || parsed.length === 0 || parsed.some((c) => !c.image || !c.image.startsWith("http")) || parsed.some((c) => c.lessons.some((l) => l.image === void 0)))) return parsed;
		}
		localStorage.removeItem(COURSES_KEY);
	} catch {}
	try {
		localStorage.setItem(COURSES_SCHEMA_KEY, String(COURSES_SCHEMA_VERSION));
	} catch {}
	return [...initialCourses];
}
function saveCourses(courses) {
	localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
	try {
		localStorage.setItem(COURSES_SCHEMA_KEY, String(COURSES_SCHEMA_VERSION));
	} catch {}
}
function useAppState() {
	const [ready, setReady] = (0, import_react.useState)(false);
	const [user, setUserState] = (0, import_react.useState)(null);
	const [courses, setCoursesState] = (0, import_react.useState)(API_ENABLED ? [] : initialCourses);
	const [users, setUsersState] = (0, import_react.useState)(API_ENABLED ? [] : initialUsers);
	const [interactions, setInteractionsState] = (0, import_react.useState)(API_ENABLED ? [] : initialInteractions);
	const [userData, setUserDataState] = (0, import_react.useState)(EMPTY_USER_DATA);
	const [certificates, setCertificates] = (0, import_react.useState)([]);
	const [quizReview, setQuizReview] = (0, import_react.useState)({});
	const [weights, setWeights] = (0, import_react.useState)({
		cf: .6,
		cbf: .4
	});
	const [dark, setDark] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem("lh_dark") === "1";
		} catch {
			return false;
		}
	});
	const myEnrolled = userData.enrolled;
	const myCompleted = userData.completed;
	const favorites = userData.favorites;
	const notes = userData.notes;
	const scores = userData.scores;
	const ratings = userData.ratings;
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem("lh_dark", dark ? "1" : "0");
		} catch {}
	}, [dark]);
	async function apiCoursesForRole(role) {
		if (role === "administrator") return (await learnhubApi.listCourses({
			all: 1,
			page_size: 1e3
		})).items.map(apiCourseToCourse);
		if (role === "instructor") {
			const [approved, mine] = await Promise.all([learnhubApi.listCourses({ page_size: 1e3 }), learnhubApi.listCourses({
				mine: 1,
				page_size: 1e3
			})]);
			const map = new Map(approved.items.map((c) => [c.id, apiCourseToCourse(c)]));
			mine.items.forEach((c) => map.set(c.id, apiCourseToCourse(c)));
			return Array.from(map.values());
		}
		return (await learnhubApi.listCourses({ page_size: 1e3 })).items.map(apiCourseToCourse);
	}
	async function refreshInteractions() {
		if (!API_ENABLED || !getToken()) return;
		try {
			const res = await learnhubApi.interactions();
			setInteractionsState(res.interactions);
		} catch {}
	}
	async function hydrateUser(u) {
		setUserState(u);
		if (u.role === "student" && u.active) {
			const summary = await learnhubApi.listEnrollments();
			const completed = [];
			await Promise.all(summary.enrolled.map(async (courseId) => {
				try {
					(await learnhubApi.progress(courseId)).lessons.forEach((l) => {
						if (l.completed) completed.push(l.lessonId);
					});
				} catch {}
			}));
			const fav = await learnhubApi.listFavorites().catch(() => ({ favorites: [] }));
			setUserDataState({
				enrolled: summary.enrolled,
				completed,
				favorites: fav.favorites,
				notes: {},
				scores: summary.scores,
				ratings: summary.ratings
			});
			setCertificates(summary.certificates);
		} else {
			setUserDataState(EMPTY_USER_DATA);
			setCertificates([]);
		}
		setUsersState(u.role === "administrator" || u.role === "instructor" ? (await learnhubApi.listUsers().catch(() => ({ users: [] }))).users.map(apiUserToUser) : []);
		if (u.role === "administrator") {
			const w = await learnhubApi.weights().catch(() => ({
				cf: .6,
				cbf: .4
			}));
			setWeights({
				cf: w.cf,
				cbf: w.cbf
			});
		}
		setCoursesState(await apiCoursesForRole(u.role));
		await refreshInteractions();
	}
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		async function bootApi() {
			try {
				setCoursesState(await apiCoursesForRole());
				if (getToken()) {
					const { user: u } = await learnhubApi.me();
					if (!cancelled) await hydrateUser(apiUserToUser(u));
				}
			} catch (error) {
				toast.error(error instanceof Error ? error.message : "Could not reach the LearnHub API.");
			} finally {
				if (!cancelled) setReady(true);
			}
		}
		function bootLocal() {
			const stored = getCurrentUser();
			setCoursesState(loadCourses());
			setInteractionsState(loadInteractions());
			setUsersState(buildUsers());
			if (stored) {
				const u = storedToUser(stored);
				setUserState(u);
				setUserDataState(loadUserData(u.id));
			}
			setReady(true);
		}
		if (API_ENABLED) bootApi();
		else bootLocal();
		return () => {
			cancelled = true;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!API_ENABLED && ready && user) saveUserData(user.id, userData);
	}, [
		userData,
		user,
		ready
	]);
	function setNotes(fn) {
		const next = fn(notes);
		setUserDataState((prev) => ({
			...prev,
			notes: next
		}));
		if (API_ENABLED && user) {
			const changedKey = Object.keys({
				...notes,
				...next
			}).find((key) => (next[key] ?? "") !== (notes[key] ?? ""));
			if (changedKey) {
				const lessonId = changedKey.split(":").slice(1).join(":");
				learnhubApi.saveNote(lessonId, next[changedKey] ?? "").catch(() => toast.error("Notes could not be saved."));
			}
		}
	}
	async function loadNotes(courseId) {
		if (!API_ENABLED || !user) return;
		const course = courses.find((c) => c.id === courseId);
		if (!course) return;
		const entries = await Promise.all(course.lessons.map(async (lesson) => {
			try {
				const res = await learnhubApi.getNote(lesson.id);
				return [`${user.id}:${lesson.id}`, res.note];
			} catch {
				return [`${user.id}:${lesson.id}`, ""];
			}
		}));
		setUserDataState((prev) => ({
			...prev,
			notes: Object.fromEntries(entries.filter(([, value]) => value.length > 0))
		}));
	}
	function setUser(u) {
		setUserState(u);
	}
	function setUsers(fn) {
		if (!API_ENABLED) {
			setUsersState(fn);
			return;
		}
		const next = fn(users);
		setUsersState(next);
		next.filter((u) => users.find((prev) => prev.id === u.id)?.active !== u.active).forEach((target) => {
			learnhubApi.setUserStatus(target.id, target.active).catch((error) => {
				toast.error(error instanceof Error ? error.message : "Could not update the user.");
				setUsersState((prev) => prev.map((u) => u.id === target.id ? {
					...u,
					active: !target.active
				} : u));
			});
		});
	}
	function student() {
		if (!user || !user.active || user.role !== "student") throw new Error("An active student account is required.");
		return user;
	}
	function record(courseId, weight) {
		if (API_ENABLED) return;
		if (user) setInteractionsState((v) => {
			const next = [...v, {
				userId: user.id,
				courseId,
				weight
			}];
			saveInteractions(next);
			return next;
		});
	}
	async function enroll(id) {
		const u = student();
		if (myEnrolled.includes(id)) return;
		if (courses.find((x) => x.id === id)?.status !== "approved") throw new Error("This course is not available.");
		if (API_ENABLED) {
			await learnhubApi.enroll(id);
			await refreshInteractions();
		}
		setUserDataState((prev) => {
			const next = {
				...prev,
				enrolled: [...prev.enrolled, id]
			};
			if (!API_ENABLED) saveUserData(u.id, next);
			return next;
		});
		if (!API_ENABLED) record(id, 5);
		toast.success("You're enrolled. Your next chapter starts here!");
	}
	async function complete(courseId, lessonId) {
		const u = student();
		if (!myEnrolled.includes(courseId)) throw new Error("Enroll before studying.");
		if (!courses.find((c) => c.id === courseId)?.lessons.some((l) => l.id === lessonId)) return;
		if (myCompleted.includes(lessonId)) return;
		let certificate = null;
		if (API_ENABLED) {
			certificate = (await learnhubApi.completeLesson(lessonId)).certificate;
			await refreshInteractions();
		} else record(courseId, 3);
		setUserDataState((prev) => {
			const next = {
				...prev,
				completed: [...prev.completed, lessonId]
			};
			if (!API_ENABLED) saveUserData(u.id, next);
			return next;
		});
		if (certificate) setCertificates((prev) => prev.some((c) => c.code === certificate) || prev.some((c) => c.courseId === courseId) ? prev : [...prev, {
			code: certificate,
			courseId,
			score: scores[`${u.id}:${courseId}`] ?? 0,
			issuedAt: (/* @__PURE__ */ new Date()).toISOString()
		}]);
		toast.success("Lesson complete. Keep up the momentum!");
	}
	async function favorite(id) {
		const u = student();
		if (API_ENABLED) {
			const res = await learnhubApi.toggleFavorite(id);
			setUserDataState((prev) => ({
				...prev,
				favorites: res.favorites
			}));
			await refreshInteractions();
		} else {
			record(id, 2);
			setUserDataState((prev) => {
				const next = {
					...prev,
					favorites: prev.favorites.includes(id) ? prev.favorites.filter((x) => x !== id) : [...prev.favorites, id]
				};
				saveUserData(u.id, next);
				return next;
			});
		}
	}
	async function rate(id, rating) {
		const u = student();
		if (!myEnrolled.includes(id) || rating < 1 || rating > 5) throw new Error("Enroll first; ratings must be 1–5.");
		if (API_ENABLED) {
			const res = await learnhubApi.rateCourse(id, rating);
			setUserDataState((prev) => ({
				...prev,
				ratings: {
					...prev.ratings,
					[`${u.id}:${id}`]: rating
				}
			}));
			setCoursesState((prev) => prev.map((c) => c.id === id ? {
				...c,
				rating: res.rating
			} : c));
			await refreshInteractions();
		} else {
			setUserDataState((prev) => {
				const next = {
					...prev,
					ratings: {
						...prev.ratings,
						[`${u.id}:${id}`]: rating
					}
				};
				saveUserData(u.id, next);
				return next;
			});
			record(id, rating);
		}
		toast.success("Your rating has been saved.");
	}
	async function quiz(id, answers) {
		const u = student();
		if (!myEnrolled.includes(id)) throw new Error("Enroll before taking this quiz.");
		const c = courses.find((x) => x.id === id);
		if (!c) return 0;
		let score;
		if (API_ENABLED) {
			const res = await learnhubApi.submitQuiz(id, answers);
			score = res.score;
			setQuizReview((prev) => ({
				...prev,
				[id]: {
					correct: res.correct,
					correctness: res.correctness
				}
			}));
			if (res.certificate) setCertificates((prev) => prev.some((x) => x.code === res.certificate) ? prev : [...prev, {
				code: res.certificate,
				courseId: id,
				score,
				issuedAt: (/* @__PURE__ */ new Date()).toISOString()
			}]);
		} else {
			score = gradeQuiz(c.questions.map((q) => q.correct), answers);
			setQuizReview((prev) => ({
				...prev,
				[id]: {
					correct: c.questions.map((q) => q.correct),
					correctness: c.questions.map((q, i) => answers[i] === q.correct)
				}
			}));
		}
		setUserDataState((prev) => {
			const next = {
				...prev,
				scores: {
					...prev.scores,
					[`${u.id}:${id}`]: score
				}
			};
			if (!API_ENABLED) saveUserData(u.id, next);
			return next;
		});
		return score;
	}
	function certified(c) {
		return canCertify(c.lessons.map((l) => l.id), myCompleted, scores[`${user?.id}:${c.id}`] ?? -1, c.passing);
	}
	async function saveCourse(course) {
		if (user?.role !== "instructor") throw new Error("Only instructors can edit courses.");
		if (course.instructorId !== user.id) throw new Error("Only the course owner can edit it.");
		if (course.questions.length < 1) throw new Error("Add at least one quiz question.");
		let saved;
		if (API_ENABLED) {
			const existed = courses.some((c) => c.id === course.id);
			const res = existed ? await learnhubApi.updateCourse(course.id, course) : await learnhubApi.createCourse(course);
			saved = apiCourseToCourse({
				...course,
				...res.course
			});
			setCoursesState((v) => existed ? v.map((c) => c.id === saved.id ? saved : c) : [...v, saved]);
		} else {
			saved = course;
			setCoursesState((v) => {
				const next = v.some((c) => c.id === course.id) ? v.map((c) => c.id === course.id ? course : c) : [...v, course];
				saveCourses(next);
				return next;
			});
		}
		toast.success("Course saved.");
	}
	async function removeCourse(id) {
		const course = courses.find((c) => c.id === id);
		if (user?.role !== "instructor") throw new Error("Not permitted.");
		if (course?.instructorId !== user.id) throw new Error("Only the course owner can delete it.");
		if (API_ENABLED) await learnhubApi.deleteCourse(id);
		setCoursesState((v) => {
			const next = v.filter((c) => c.id !== id);
			if (!API_ENABLED) saveCourses(next);
			return next;
		});
		toast.success("Course deleted.");
	}
	async function approve(id, approvedFlag, reason) {
		if (user?.role !== "administrator") throw new Error("Administrator access required.");
		if (!approvedFlag && !reason.trim()) throw new Error("A rejection reason is required.");
		if (API_ENABLED) {
			const saved = apiCourseToCourse((approvedFlag ? await learnhubApi.approveCourse(id) : await learnhubApi.rejectCourse(id, reason)).course);
			setCoursesState((v) => v.map((c) => c.id === id ? saved : c));
		} else setCoursesState((v) => {
			const next = v.map((c) => c.id === id ? {
				...c,
				status: approvedFlag ? "approved" : "rejected",
				rejection: approvedFlag ? "" : reason
			} : c);
			saveCourses(next);
			return next;
		});
		toast.success(approvedFlag ? "Course approved." : "Course rejected with feedback.");
	}
	async function configure(cf) {
		if (user?.role !== "administrator") throw new Error("Administrator access required.");
		if (!validateWeights(cf, 1 - cf)) throw new Error("Invalid configuration.");
		if (API_ENABLED) {
			const res = await learnhubApi.updateWeights(cf);
			setWeights({
				cf: res.cf,
				cbf: res.cbf
			});
		} else setWeights({
			cf,
			cbf: 1 - cf
		});
		toast.success("Recommendation weights saved.");
	}
	async function updateInterests(interests) {
		const u = student();
		if (API_ENABLED) await learnhubApi.updateInterests(interests);
		else updateStoredUser({
			id: u.id,
			interests
		});
		setUserState((prev) => prev ? {
			...prev,
			interests
		} : prev);
		setUsersState((v) => v.map((x) => x.id === u.id ? {
			...x,
			interests
		} : x));
		toast.success("Learning interests updated.");
	}
	const login = (0, import_react.useCallback)(async (email, password) => {
		if (API_ENABLED) {
			const res = await learnhubApi.login(email.trim(), password);
			setToken(res.token);
			await hydrateUser(apiUserToUser(res.user));
			return;
		}
		const u = storedToUser(loginUser(email, password));
		setUserDataState(loadUserData(u.id));
		setUsersState(buildUsers());
		setUserState(u);
	}, []);
	const logout = (0, import_react.useCallback)(() => {
		if (API_ENABLED) clearToken();
		else logoutUser();
		setUserState(null);
		setUserDataState(EMPTY_USER_DATA);
		setCertificates([]);
		setQuizReview({});
	}, []);
	const registerUser = (0, import_react.useCallback)(async (name, email, password, role, interests) => {
		if (API_ENABLED) {
			const res = await learnhubApi.register({
				name: name.trim(),
				email: email.trim(),
				password,
				role,
				interests
			});
			setToken(res.token);
			await hydrateUser(apiUserToUser(res.user));
			return;
		}
		const u = storedToUser(register(name, email, password, role, interests));
		setUserDataState(loadUserData(u.id));
		setUsersState(buildUsers());
		setUserState(u);
	}, []);
	const deleteAccount = (0, import_react.useCallback)(() => {
		if (!user) return;
		if (API_ENABLED) {
			learnhubApi.deleteAccount().catch(() => toast.error("The account could not be deleted."));
			clearToken();
		} else deleteStoredUser(user.id);
		setUserState(null);
		setUserDataState(EMPTY_USER_DATA);
		setCertificates([]);
	}, [user]);
	const updateProfile = (0, import_react.useCallback)((name, email) => {
		if (!user) return;
		if (API_ENABLED) {
			learnhubApi.updateProfile(name, email).then((res) => {
				const u = apiUserToUser(res.user);
				setUserState(u);
				setUsersState((v) => v.map((x) => x.id === u.id ? {
					...x,
					...u
				} : x));
				toast.success("Profile updated.");
			}).catch((error) => toast.error(error instanceof Error ? error.message : "Profile update failed."));
			return;
		}
		const u = storedToUser(updateStoredUser({
			id: user.id,
			name,
			email
		}));
		setUserState(u);
		setUsersState((v) => v.map((x) => x.id === u.id ? u : x));
		toast.success("Profile updated.");
	}, [user]);
	return {
		ready,
		user,
		setUser,
		users,
		setUsers,
		courses,
		interactions,
		myEnrolled,
		myCompleted,
		favorites,
		notes,
		setNotes,
		scores,
		ratings,
		certificates,
		quizReview,
		weights,
		dark,
		setDark,
		enroll,
		complete,
		favorite,
		rate,
		quiz,
		certified,
		saveCourse,
		removeCourse,
		approve,
		configure,
		record,
		updateInterests,
		loadNotes,
		changePassword: (0, import_react.useCallback)(async (currentPassword, newPassword) => {
			if (!user) return;
			if (API_ENABLED) {
				await learnhubApi.changePassword(currentPassword, newPassword);
				return;
			}
			if (newPassword.length < 8) throw new Error("Password must be at least 8 characters.");
		}, [user]),
		verifyCertificate: (0, import_react.useCallback)(async (code) => {
			const trimmed = code.trim().toUpperCase();
			if (API_ENABLED) try {
				const res = await learnhubApi.verifyCertificate(trimmed);
				return {
					valid: res.valid,
					userName: res.userName,
					courseTitle: res.courseTitle,
					score: res.score
				};
			} catch {
				return { valid: false };
			}
			const found = courses.find((c) => `LH-${user?.id}-${c.id}`.toUpperCase() === trimmed && certified(c));
			return found ? {
				valid: true,
				...user?.name ? { userName: user.name } : {},
				courseTitle: found.title,
				score: scores[`${user?.id}:${found.id}`] ?? 0
			} : { valid: false };
		}, [
			courses,
			user,
			myCompleted,
			scores
		]),
		login,
		logout,
		register: registerUser,
		deleteAccount,
		updateProfile
	};
}
var Context = (0, import_react.createContext)(null);
function DemoProvider({ children }) {
	const state = useAppState();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Context.Provider, {
		value: state,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: state.dark ? "dark app-root" : "app-root",
			children
		})
	});
}
function useHub() {
	const value = (0, import_react.useContext)(Context);
	if (!value) throw new Error("Missing LearnHub provider.");
	return value;
}
//#endregion
export { evaluate as a, metadata as c, categoryImages as i, recommend as l, DemoProvider as n, learnhubApi as o, categories as r, makeLessons as s, API_ENABLED as t, useHub as u };
