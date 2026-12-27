// Category images — real Unsplash photos, no CDN dependency
export const categoryImages: Record<string, string> = {
  'Web Development':     'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80',
  'UI/UX Design':        'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
  'Data Science':        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
  'Business':            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
  'Marketing':           'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800&q=80',
  'Photography':         'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80',
  'Personal Development':'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80',
  'Mobile Development':  'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
  'Cybersecurity':       'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
  'Cloud Computing':     'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80',
};

export type Role = 'student' | 'instructor' | 'administrator';
export type Lesson = { id: string; title: string; content: string; video: string; image: string; duration: number };
export type Question = { prompt: string; options: string[]; correct: number };
export type Course = {
  id: string; title: string; description: string; category: string; tags: string[];
  difficulty: string; instructor: string; instructorId: string; image: string;
  rating: number; students: number; duration: number;
  status: 'approved' | 'draft' | 'pending' | 'rejected'; rejection: string;
  lessons: Lesson[]; questions: Question[]; passing: number;
};
export type User = { id: string; name: string; email: string; role: Role; active: boolean; interests: string[] };
export type Interaction = { userId: string; courseId: string; weight: number };

export const categories = [
  'Web Development', 'UI/UX Design', 'Data Science', 'Business',
  'Marketing', 'Photography', 'Personal Development', 'Mobile Development',
  'Cybersecurity', 'Cloud Computing',
];

// ─── Quiz questions per category ──────────────────────────────────────────────
const quizBank: Record<string, Question[]> = {
  'Web Development': [
    { prompt: 'Which HTML element is the correct container for JavaScript?', options: ['<script>', '<javascript>', '<js>', '<code>'], correct: 0 },
    { prompt: 'Which CSS property controls text size?', options: ['font-weight', 'text-size', 'font-size', 'text-style'], correct: 2 },
    { prompt: 'What does the React useEffect hook do?', options: ['Renders a component', 'Manages side effects', 'Creates state', 'Routes pages'], correct: 1 },
    { prompt: 'What is the correct way to declare a JavaScript variable?', options: ['variable x = 5', 'v x = 5', 'let x = 5', 'declare x = 5'], correct: 2 },
    { prompt: 'Which HTTP method is used to submit form data?', options: ['GET', 'PUT', 'POST', 'DELETE'], correct: 2 },
  ],
  'UI/UX Design': [
    { prompt: 'What is a wireframe?', options: ['A finished design', 'A low-fidelity layout sketch', 'A colour palette', 'A font specimen'], correct: 1 },
    { prompt: 'What does UX stand for?', options: ['User Extension', 'Universal Experience', 'User Experience', 'Unified Exchange'], correct: 2 },
    { prompt: 'Which principle involves grouping related items visually?', options: ['Proximity', 'Contrast', 'Alignment', 'Repetition'], correct: 0 },
    { prompt: 'What is a design system?', options: ['A project management tool', 'A set of reusable components and guidelines', 'A type of wireframe', 'An animation library'], correct: 1 },
    { prompt: 'What is the primary purpose of user research?', options: ['Pick colours', 'Understand user needs and behaviours', 'Write code', 'Create logos'], correct: 1 },
  ],
  'Data Science': [
    { prompt: 'Which Python library is used for data manipulation?', options: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'], correct: 1 },
    { prompt: 'What is a data frame?', options: ['A chart type', 'A database table', 'A 2D tabular data structure', 'A Python loop'], correct: 2 },
    { prompt: 'What does CSV stand for?', options: ['Comma Separated Values', 'Column Stored Values', 'Computed Summary Values', 'Central Statistics View'], correct: 0 },
    { prompt: 'Which chart type is best for showing distribution?', options: ['Pie chart', 'Bar chart', 'Histogram', 'Line chart'], correct: 2 },
    { prompt: 'What is the purpose of data cleaning?', options: ['Adding more data', 'Removing errors and inconsistencies', 'Visualising data', 'Building models'], correct: 1 },
  ],
  default: [
    { prompt: 'What is the best first step when starting a project?', options: ['Write all the code', 'Understand the requirements', 'Publish the project', 'Skip planning'], correct: 1 },
    { prompt: 'Why do we break a project into smaller parts?', options: ['To make it harder', 'To avoid testing', 'To make it easier to manage and reuse', 'To remove requirements'], correct: 2 },
    { prompt: 'What is a useful way to validate your work?', options: ['Test it against requirements', 'Assume it works', 'Ignore feedback', 'Only change colours'], correct: 0 },
    { prompt: 'What makes an effective learning practice?', options: ['Memorising without practice', 'Avoiding questions', 'Skipping fundamentals', 'Applying concepts in small projects'], correct: 3 },
    { prompt: 'How should you respond to constructive feedback?', options: ['Ignore it', 'Review it and improve your work', 'Delete your work', 'Stop learning'], correct: 1 },
  ],
};

function getQuiz(category: string): Question[] {
  return (quizBank[category] ?? quizBank['default']!).map(q => ({ ...q, options: [...q.options] }));
}

export function makeLessons(id: string, titles: string[]): Lesson[] {
  return titles.map((title, i) => ({
    id: `${id}-${i}`,
    title,
    content: `In this lesson, we explore ${title.toLowerCase()}. Start with the core principles, follow the demonstration, and apply what you have learned to your own project.\n\nPractice: write down three key takeaways. Build a small example, compare the result with your learning objectives, and reflect on what you would improve.`,
    video: 'https://www.youtube-nocookie.com/embed/Ke90Tje7VS0',
    image: '',
    duration: 12 + i * 4,
  }));
}

function img(cat: string): string {
  return categoryImages[cat] ?? 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80';
}

// ─── Instructors ───────────────────────────────────────────────────────────────

// ─── 50 course seeds ──────────────────────────────────────────────────────────
type Seed = readonly [string, string, string, string, string, string, readonly string[]];
const seeds: Seed[] = [
  // Web Development (8)
  ['react',    'React: From Zero to Hero',           'Web Development',      'inst-sarah', 'Sarah Johnson',  'Intermediate', ['Welcome to your React journey','Components and JSX','Props and state','Working with React hooks','Building your first application','Putting it all together']],
  ['javascript','Modern JavaScript Masterclass',     'Web Development',      'inst-sarah', 'Sarah Johnson',  'Intermediate', ['JavaScript essentials','Functions and scope','Arrays and objects','Asynchronous JavaScript','Building a project']],
  ['typescript','TypeScript in Practice',            'Web Development',      'inst-david', 'David Chen',     'Intermediate', ['TypeScript basics','Types and interfaces','Generics','Decorators','Real-world TypeScript']],
  ['nextjs',   'Next.js Full-Stack Development',    'Web Development',      'inst-sarah', 'Sarah Johnson',  'Advanced',     ['Next.js fundamentals','Server components','Data fetching','Deployment','Performance']],
  ['css',      'CSS Mastery: Layouts and Animation','Web Development',      'inst-alex',  'Alex Morgan',    'Beginner',     ['Box model and selectors','Flexbox and Grid','Transitions and animations','Responsive design','CSS architecture']],
  ['nodejs',   'Node.js Backend Development',       'Web Development',      'inst-david', 'David Chen',     'Intermediate', ['Node.js basics','Express.js','REST APIs','Authentication','Database integration']],
  ['graphql',  'GraphQL APIs',                      'Web Development',      'inst-david', 'David Chen',     'Advanced',     ['GraphQL fundamentals','Schemas and resolvers','Mutations','Subscriptions','GraphQL at scale']],
  ['webperf',  'Web Performance Optimisation',      'Web Development',      'inst-sarah', 'Sarah Johnson',  'Advanced',     ['Core web vitals','Lazy loading','Caching strategies','Bundle analysis','Performance budgets']],

  // UI/UX Design (6)
  ['ux',       'UI/UX Design Fundamentals',         'UI/UX Design',         'inst-alex',  'Alex Morgan',    'Beginner',     ['Thinking like a designer','Understanding your users','Wireframes and flows','Visual design principles','Prototyping and testing']],
  ['figma',    'Design Systems in Figma',           'UI/UX Design',         'inst-alex',  'Alex Morgan',    'Intermediate', ['Design system foundations','Colours and typography','Building components','Variables and variants','Sharing your system']],
  ['motion',   'Motion Design for the Web',         'UI/UX Design',         'inst-alex',  'Alex Morgan',    'Intermediate', ['Animation principles','Micro-interactions','Transitions','Lottie and SVG','Motion in design systems']],
  ['uxresearch','User Research Methods',            'UI/UX Design',         'inst-rachel','Rachel Adams',   'Beginner',     ['Why research matters','Interview techniques','Usability testing','Surveys and analytics','Synthesising findings']],
  ['accessibility','Accessible Design',             'UI/UX Design',         'inst-alex',  'Alex Morgan',    'Beginner',     ['Why accessibility matters','WCAG guidelines','Colour and contrast','Keyboard navigation','Screen reader testing']],
  ['prototype','Advanced Prototyping',              'UI/UX Design',         'inst-alex',  'Alex Morgan',    'Advanced',     ['High-fidelity prototyping','Interactive states','Handoff to development','User testing prototypes','Iterating on feedback']],

  // Data Science (6)
  ['python',   'Python for Data Science',           'Data Science',         'inst-david', 'David Chen',     'Beginner',     ['Getting started with Python','Working with data','Exploring with pandas','Data visualisation','Your first data project']],
  ['ml',       'Machine Learning Foundations',      'Data Science',         'inst-david', 'David Chen',     'Intermediate', ['What is machine learning?','Supervised learning','Unsupervised learning','Model evaluation','Building a classifier']],
  ['sql',      'SQL for Data Analysis',             'Data Science',         'inst-david', 'David Chen',     'Beginner',     ['Database basics','SELECT fundamentals','Joins and aggregations','Subqueries','Real-world analysis']],
  ['datavis',  'Data Visualisation with Python',    'Data Science',         'inst-david', 'David Chen',     'Intermediate', ['Matplotlib basics','Seaborn','Interactive charts','Dashboards','Storytelling with data']],
  ['stats',    'Statistics for Data Science',       'Data Science',         'inst-rachel','Rachel Adams',   'Beginner',     ['Descriptive statistics','Probability','Hypothesis testing','Regression','Practical statistics']],
  ['nlp',      'Natural Language Processing',       'Data Science',         'inst-david', 'David Chen',     'Advanced',     ['Text preprocessing','Bag of words','Sentiment analysis','Transformers','Building an NLP pipeline']],

  // Business (5)
  ['business', 'Business Strategy Essentials',      'Business',             'inst-rachel','Rachel Adams',   'Beginner',     ['Finding your opportunity','Understanding your market','Business models','Measuring success']],
  ['finance',  'Finance for Non-Finance Managers',  'Business',             'inst-rachel','Rachel Adams',   'Beginner',     ['Reading financial statements','Budgeting basics','Cash flow','Pricing strategy','Financial decisions']],
  ['leadership','Leadership and Management',        'Business',             'inst-rachel','Rachel Adams',   'Intermediate', ['Leadership styles','Building teams','Giving feedback','Managing conflict','Strategic thinking']],
  ['startup',  'The Lean Startup',                  'Business',             'inst-rachel','Rachel Adams',   'Intermediate', ['Minimum viable product','Build-measure-learn','Pivoting','Growth metrics','Fundraising basics']],
  ['negotiation','Negotiation Skills',              'Business',             'inst-rachel','Rachel Adams',   'Beginner',     ['Principles of negotiation','Preparation','BATNA','Active listening','Closing deals']],

  // Marketing (4)
  ['marketing','Digital Marketing Foundations',     'Marketing',            'inst-rachel','Rachel Adams',   'Beginner',     ['Knowing your audience','Content that connects','Search fundamentals','Measuring campaigns']],
  ['seo',      'SEO: Rank Higher on Google',        'Marketing',            'inst-rachel','Rachel Adams',   'Beginner',     ['How search engines work','Keyword research','On-page SEO','Link building','Technical SEO']],
  ['social',   'Social Media Marketing',            'Marketing',            'inst-rachel','Rachel Adams',   'Beginner',     ['Platform strategy','Content creation','Community management','Paid social','Analytics']],
  ['email',    'Email Marketing That Works',        'Marketing',            'inst-james', 'James Wilson',   'Beginner',     ['List building','Writing subject lines','Segmentation','Automation','Measuring performance']],

  // Photography (4)
  ['photo',    'Photography: Tell Your Story',      'Photography',          'inst-james', 'James Wilson',   'Beginner',     ['Understanding light','Composition essentials','Working with your camera','Editing your story']],
  ['portrait', 'Portrait Photography',              'Photography',          'inst-james', 'James Wilson',   'Intermediate', ['Portrait lighting','Posing techniques','Working with natural light','Studio photography','Post-processing portraits']],
  ['street',   'Street Photography',                'Photography',          'inst-james', 'James Wilson',   'Beginner',     ['The street mindset','Camera settings for the street','Finding your subjects','Ethics','Building a street portfolio']],
  ['editing',  'Photo Editing with Lightroom',      'Photography',          'inst-james', 'James Wilson',   'Beginner',     ['Lightroom interface','Colour grading','Exposure and contrast','Presets','Export and sharing']],

  // Personal Development (4)
  ['growth',   'Build Better Learning Habits',      'Personal Development', 'inst-rachel','Rachel Adams',   'Beginner',     ['Setting meaningful goals','Designing your routine','Focus and deep work','Reflecting and improving']],
  ['productivity','Deep Work and Productivity',     'Personal Development', 'inst-rachel','Rachel Adams',   'Beginner',     ['The case for deep work','Eliminating distractions','Time blocking','Energy management','Saying no strategically']],
  ['communication','Communication Skills',          'Personal Development', 'inst-rachel','Rachel Adams',   'Beginner',     ['Listening actively','Speaking with clarity','Written communication','Presenting your ideas','Difficult conversations']],
  ['mindset',  'Growth Mindset in Practice',        'Personal Development', 'inst-rachel','Rachel Adams',   'Beginner',     ['Fixed vs growth mindset','Embracing challenges','Learning from failure','Seeking feedback','Building resilience']],

  // Mobile Development (4)
  ['mobile',   'Build Your First Mobile App',       'Mobile Development',   'inst-sarah', 'Sarah Johnson',  'Intermediate', ['Mobile fundamentals','Building screens','Navigation and state','Testing your app']],
  ['reactnative','React Native Essentials',        'Mobile Development',   'inst-sarah', 'Sarah Johnson',  'Intermediate', ['React Native setup','Core components','Navigation','Device APIs','Publishing your app']],
  ['flutter',  'Flutter & Dart Foundations',        'Mobile Development',   'inst-sarah', 'Sarah Johnson',  'Beginner',     ['Dart basics','Flutter widgets','Layouts','State management','App deployment']],
  ['pwa',      'Progressive Web Apps',              'Mobile Development',   'inst-sarah', 'Sarah Johnson',  'Intermediate', ['Service workers','Caching strategies','Offline support','Push notifications','PWA performance']],

  // Cybersecurity (5)
  ['security', 'Cybersecurity Essentials',          'Cybersecurity',        'inst-david', 'David Chen',     'Beginner',     ['Security fundamentals','Understanding threats','Protecting accounts','Security in practice']],
  ['ethical',  'Ethical Hacking Basics',            'Cybersecurity',        'inst-david', 'David Chen',     'Intermediate', ['Penetration testing concepts','Reconnaissance','Vulnerability scanning','Exploitation basics','Responsible disclosure']],
  ['network',  'Network Security',                  'Cybersecurity',        'inst-david', 'David Chen',     'Intermediate', ['Network protocols','Firewalls and IDS','VPNs','Packet analysis','Securing your network']],
  ['appsec',   'Application Security',              'Cybersecurity',        'inst-david', 'David Chen',     'Advanced',     ['OWASP Top 10','Injection attacks','Authentication flaws','Secure coding','Security testing']],
  ['cryptography','Cryptography Fundamentals',      'Cybersecurity',        'inst-david', 'David Chen',     'Intermediate', ['Symmetric encryption','Public key cryptography','Hashing','TLS/SSL','Cryptography in practice']],

  // Cloud Computing (4)
  ['cloud',    'Cloud Computing Foundations',       'Cloud Computing',      'inst-david', 'David Chen',     'Beginner',     ['What is cloud computing?','Core cloud services','Architecture essentials','Deploying responsibly']],
  ['aws',      'AWS for Developers',                'Cloud Computing',      'inst-david', 'David Chen',     'Intermediate', ['AWS core services','EC2 and S3','Lambda and serverless','RDS and databases','IAM and security']],
  ['devops',   'DevOps and CI/CD',                  'Cloud Computing',      'inst-sarah', 'Sarah Johnson',  'Intermediate', ['DevOps principles','Git workflows','CI/CD pipelines','Docker basics','Kubernetes intro']],
  ['terraform','Infrastructure as Code',            'Cloud Computing',      'inst-david', 'David Chen',     'Advanced',     ['IaC concepts','Terraform basics','Modules and state','Multi-cloud with Terraform','IaC best practices']],
];

// ─── Per-course cover images ───────────────────────────────────────────────────
// Every URL below was HEAD-verified against images.unsplash.com before shipping,
// so no course card can render a broken image. Pool entries are bare Unsplash
// photo ids; `photoUrl` turns one into a full URL.
const photoUrl = (id: string) => `https://images.unsplash.com/photo-${id}?w=800&q=80`;

const verifiedPool = [
  '1461749280684-dccba630e2f6','1498050108023-c5249f4df085','1517180102446-f3ece451e9d8','1542831371-29b0f74f9713',
  '1487058792275-0ad4aaf24ca7','1587620962725-abab7fe55159','1618477388954-7852f32655ec','1547658719-da2b51169166',
  '1581291518857-4e27b48ff24e','1558655146-d09347e92766','1561070791-2526d30994b5','1524578271613-d550eacf6090',
  '1551288049-bebda4e38f71','1543286386-713bdd548da4','1454165804606-c3d57bc86b40','1486406146926-c627a92ad1ab',
  '1556761175-b413da4baf72','1521791136064-7986c2920216','1600880292203-757bb62b4baf','1460925895917-afdab827c52f',
  '1542744094-24638eff58bb','1516035069371-29a1b244cc32','1526170375885-4d8ecf77b99f','1506126613408-eca07ce68773',
  '1499209974431-9dddcece7f88','1523240795612-9a054b0db644','1517245386807-bb43f82c33c4','1531482615713-2afd69097998',
  '1556656793-08538906a9f8','1451187580459-43490279c0fa','1560472354-b33ff0c44a43','1553877522-43269d4ea984',
  '1627398242454-45a1465c2479','1507003211169-0a1dd7228f2d','1533750349088-cd871a92f312','1502920917128-1aa500764cbd',
  '1517048676732-d65bc937f952','1512941937669-90a1b58e7e9c','1550751827-4bd374c3f58b','1544197150-b99a580bb7a8',
  '1471341971476-ae15ff5dd4ea','1504639725590-34d0984388bd','1550439062-609e1531270e','1555066931-4365d14bab8c',
  '1522202176988-66273c2fd55f','1519389950473-47ba0277781c','1509062522246-3755977927d7','1591696205602-2f950c417cb9',
];

// Strongest topical matches: course id → verified photo id.
const topicalCovers: Record<string, string> = {
  react: '1498050108023-c5249f4df085', javascript: '1461749280684-dccba630e2f6',
  typescript: '1542831371-29b0f74f9713', nextjs: '1587620962725-abab7fe55159',
  css: '1517180102446-f3ece451e9d8', nodejs: '1550439062-609e1531270e',
  graphql: '1618477388954-7852f32655ec', webperf: '1504639725590-34d0984388bd',
  ux: '1581291518857-4e27b48ff24e', figma: '1547658719-da2b51169166',
  motion: '1531482615713-2afd69097998', uxresearch: '1517245386807-bb43f82c33c4',
  accessibility: '1523240795612-9a054b0db644', prototype: '1524578271613-d550eacf6090',
  python: '1551288049-bebda4e38f71', ml: '1543286386-713bdd548da4',
  sql: '1555066931-4365d14bab8c', datavis: '1553877522-43269d4ea984',
  stats: '1454165804606-c3d57bc86b40', nlp: '1487058792275-0ad4aaf24ca7',
  business: '1507003211169-0a1dd7228f2d', finance: '1556761175-b413da4baf72',
  leadership: '1600880292203-757bb62b4baf', startup: '1486406146926-c627a92ad1ab',
  negotiation: '1521791136064-7986c2920216', marketing: '1533750349088-cd871a92f312',
  seo: '1460925895917-afdab827c52f', social: '1542744094-24638eff58bb',
  email: '1499209974431-9dddcece7f88', photo: '1502920917128-1aa500764cbd',
  portrait: '1471341971476-ae15ff5dd4ea', street: '1516035069371-29a1b244cc32',
  editing: '1526170375885-4d8ecf77b99f', growth: '1517048676732-d65bc937f952',
  productivity: '1506126613408-eca07ce68773', communication: '1519389950473-47ba0277781c',
  mindset: '1499209974431-9dddcece7f88', mobile: '1512941937669-90a1b58e7e9c',
  reactnative: '1556656793-08538906a9f8', flutter: '1519389950473-47ba0277781c',
  pwa: '1517180102446-f3ece451e9d8', security: '1550751827-4bd374c3f58b',
  network: '1560472354-b33ff0c44a43', cloud: '1544197150-b99a580bb7a8',
  aws: '1451187580459-43490279c0fa', devops: '1591696205602-2f950c417cb9',
};

// Resolve one image per course id: topical first, then any verified pool photo
// that is not already used by another course in the same category, so no two
// courses inside a category ever share a cover.
export const courseImages: Record<string, string> = (() => {
  const ids        = seeds.map(s => s[0]);
  const categoryOf = Object.fromEntries(seeds.map(s => [s[0], s[2]])) as Record<string, string>;
  const poolUrls   = verifiedPool.map(photoUrl);
  const used       = new Set<string>();
  const out: Record<string, string> = {};

  function coverFor(id: string): string {
    const category   = categoryOf[id] ?? '';
    const usedInCategory = () =>
      new Set(ids.filter(x => categoryOf[x] === category && out[x]).map(x => out[x]));

    const topical = topicalCovers[id];
    if (topical) {
      const url = photoUrl(topical);
      if (!used.has(url) && !usedInCategory().has(url)) return url;
    }
    const fresh = poolUrls.find(u => !used.has(u) && !usedInCategory().has(u));
    if (fresh) return fresh;
    // Pool exhausted: never reuse inside the same category.
    return poolUrls.find(u => !usedInCategory().has(u))!;
  }

  ids.forEach(id => {
    const url = coverFor(id);
    out[id]   = url;
    used.add(url);
  });

  return out;
})();

const ratings   = [4.9, 4.8, 4.9, 4.8, 4.7, 4.6, 4.8, 4.9, 4.7, 4.8];
const studentCt = [4823, 3241, 5612, 2198, 1876, 3410, 2763, 1540, 4201, 3987,
                   2345, 1678, 2910, 1432, 3056, 4120, 2789, 1934, 2601, 1812,
                   3345, 2456, 1789, 2234, 1567, 3890, 2134, 1678, 2901, 1456,
                   3210, 2567, 1890, 2345, 1678, 2910, 2134, 1456, 2678, 1890,
                   3456, 2789, 2101, 1567, 2345, 3678, 2890, 2123, 1789, 2456];

export const initialCourses: Course[] = seeds.map((s, i) => ({
  id: s[0],
  title: s[1],
  category: s[2],
  instructorId: s[3],
  instructor: s[4],
  difficulty: s[5],
  description: `Master ${s[1]}. This practical, hands-on course covers everything you need to know — from first principles through real-world applications.`,
  tags: [s[2], s[0], s[5]],
  image: courseImages[s[0]] ?? img(s[2]),
  rating: ratings[i % ratings.length] ?? 4.8,
  students: studentCt[i] ?? 1200,
  duration: 6 + (i % 8),
  status: 'approved' as const,
  rejection: '',
  lessons: makeLessons(s[0], [...s[6]]),
  questions: getQuiz(s[2]),
  passing: 80,
}));

// ─── Users: 1 admin + 5 instructors + 35 students (4 cold-start) ──────────────
const studentNames = [
  'Alex Johnson',   'Emma Wilson',    'Daniel Kim',    'Olivia Brown',  'Noah Davis',
  'Ava Patel',      'Liam Chen',      'Mia Lopez',     'Ethan Park',    'Isabella Moore',
  'Mason Taylor',   'Sophia Anderson','Logan Thomas',  'Amelia Jackson','Lucas White',
  'Harper Harris',  'Oliver Martin',  'Evelyn Thompson','Benjamin Garcia','Abigail Martinez',
  'James Robinson', 'Emily Clark',    'Henry Lewis',   'Elizabeth Lee', 'Alexander Walker',
  'Charlotte Hall', 'Michael Allen',  'Mila Young',    'Elijah Hernandez','Ella King',
  'William Wright', 'Scarlett Scott', 'Owen Green',    'Victoria Adams', 'Sebastian Baker',
];

const interestPool = [
  ['Web Development', 'UI/UX Design', 'Data Science'],
  ['Mobile Development', 'Web Development', 'Cloud Computing'],
  ['Data Science', 'Business', 'Personal Development'],
  ['UI/UX Design', 'Photography', 'Marketing'],
  ['Cybersecurity', 'Cloud Computing', 'Web Development'],
  ['Business', 'Marketing', 'Personal Development'],
  ['Data Science', 'Machine Learning', 'Web Development'],
  ['Photography', 'Personal Development', 'Business'],
];

export const initialUsers: User[] = [
  // Admin
  { id: 'admin',        name: 'Jordan Lee',    email: 'jordan@learnhub.demo',  role: 'administrator', active: true, interests: [] },
  // 5 Instructors
  { id: 'inst-sarah',   name: 'Sarah Johnson', email: 'sarah@learnhub.demo',   role: 'instructor',    active: true, interests: ['Web Development', 'Mobile Development'] },
  { id: 'inst-alex',    name: 'Alex Morgan',   email: 'alex.m@learnhub.demo',  role: 'instructor',    active: true, interests: ['UI/UX Design', 'Photography'] },
  { id: 'inst-david',   name: 'David Chen',    email: 'david@learnhub.demo',   role: 'instructor',    active: true, interests: ['Data Science', 'Cybersecurity', 'Cloud Computing'] },
  { id: 'inst-rachel',  name: 'Rachel Adams',  email: 'rachel@learnhub.demo',  role: 'instructor',    active: true, interests: ['Business', 'Marketing', 'Personal Development'] },
  { id: 'inst-james',   name: 'James Wilson',  email: 'james@learnhub.demo',   role: 'instructor',    active: true, interests: ['Photography', 'Marketing'] },
  // Primary student demo account
  { id: 'student',      name: 'Alex Johnson',  email: 'alex@learnhub.demo',    role: 'student',       active: true, interests: ['Web Development', 'UI/UX Design', 'Data Science'] },
  // 30 more students (indices 7–36)
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `peer-${i}`,
    name: studentNames[i + 1] ?? `Student ${i + 2}`,
    email: `learner${i + 1}@learnhub.demo`,
    role: 'student' as const,
    active: i !== 12 && i !== 19, // two inactive for admin demo
    interests: interestPool[i % interestPool.length] ?? ['Web Development'],
  })),
  // 4 cold-start students (fewer than 3 interactions each)
  { id: 'cold-1', name: 'Tyler Brooks',   email: 'tyler@learnhub.demo',   role: 'student', active: true, interests: ['Cybersecurity'] },
  { id: 'cold-2', name: 'Chloe Evans',    email: 'chloe@learnhub.demo',   role: 'student', active: true, interests: ['Photography', 'Marketing'] },
  { id: 'cold-3', name: 'Ryan Foster',    email: 'ryan@learnhub.demo',    role: 'student', active: true, interests: ['Data Science'] },
  { id: 'cold-4', name: 'Zoe Mitchell',   email: 'zoe@learnhub.demo',     role: 'student', active: true, interests: ['UI/UX Design', 'Personal Development'] },
];

// ─── Interactions: rich enough for meaningful CF recommendations ───────────────
// Primary student — 3 strong interactions (hybrid mode)
const baseInteractions: Interaction[] = [
  { userId: 'student', courseId: 'react',    weight: 5 },
  { userId: 'student', courseId: 'ux',       weight: 4 },
  { userId: 'student', courseId: 'python',   weight: 3 },
];

// Cold-start students — ≤2 interactions each
const coldInteractions: Interaction[] = [
  { userId: 'cold-1', courseId: 'security', weight: 4 },
  { userId: 'cold-2', courseId: 'photo',    weight: 3 },
  { userId: 'cold-3', courseId: 'python',   weight: 2 },
  // cold-4 has zero interactions — pure cold start
];

// Generate realistic peer interactions for 30 students across courses
const peerCourseMatrix: Array<[string, string, number]> = [];
const popularCourses = ['react', 'javascript', 'ux', 'figma', 'python', 'ml', 'sql', 'business', 'cloud', 'aws', 'security', 'mobile', 'nodejs', 'marketing', 'growth'];
for (let p = 0; p < 30; p++) {
  const userId = `peer-${p}`;
  const pool = [...popularCourses];
  // Each peer interacts with 4–8 courses
  const count = 4 + (p % 5);
  const chosen = pool.sort(() => Math.sin(p * 7 + pool.indexOf(pool[0] ?? '')) - 0.5).slice(0, count);
  chosen.forEach((courseId, j) => {
    peerCourseMatrix.push([userId, courseId, j === 0 ? 5 : 2 + ((p + j) % 4)]);
  });
}

export const initialInteractions: Interaction[] = [
  ...baseInteractions,
  ...coldInteractions,
  ...peerCourseMatrix.map(([userId, courseId, weight]) => ({ userId, courseId, weight })),
];

// ─── Seed enrollments: primary student enrolled in 3 courses ──────────────────
export const initialEnrolled: Record<string, string[]> = {
  student: ['react', 'ux', 'python'],
};

// ─── Seed completed lessons ───────────────────────────────────────────────────
export const initialCompleted: Record<string, string[]> = {
  student: ['react-0', 'react-1', 'react-2', 'react-3', 'ux-0', 'ux-1', 'python-0'],
};

export function metadata(title: string) {
  return {
    meta: [
      { title: `${title} · LearnHub` },
      { name: 'description', content: 'Discover your next chapter. Learn, grow, and reach your goals with personalized courses on LearnHub.' },
      { property: 'og:title', content: `${title} · LearnHub` },
      { property: 'og:description', content: 'A more personal way to learn. Courses, progress, and recommendations made for you.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  };
}
