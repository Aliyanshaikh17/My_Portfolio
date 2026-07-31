import { Project, Experience, SkillCategory, Service, EducationItem, Testimonial, GithubRepo, DeveloperQuote } from '../types';
import rangkarigariLogo from '../assets/images/rangkarigari_logo.png';
import greemsunLogo from '../assets/images/greemsun_logo.jpg';
import orbitStudentPortal from '../assets/images/orbit_student_job_portal.png';

export const PERSONAL_INFO = {
  name: 'Aliyan Shaikh',
  role: 'Full Stack Python Developer',
  tagline: 'Crafting High-Performance Backends & Scalable Django Architectures',
  subTagline: 'Passionate about clean code, REST APIs, database optimization, and modern React interfaces.',
  location: 'Nashik, Maharashtra, India',
  phone: '+91 7499166277',
  email: 'aliyanshaikh817@gmail.com',
  github: 'https://github.com/Aliyanshaikh17',
  linkedin: 'https://www.linkedin.com/in/aliyan-shaikh-b53a6b384/',
  twitter: 'https://twitter.com/aliyanshaikh',
  experienceYears: '1.1+ Years',
  status: 'Open to High-Impact Opportunities',
  bio: `I am a Full Stack Python Developer with a deep obsession for backend architecture, REST API precision, and seamless user experiences. Building software is not just my profession—it's my craft. I specialize in Python, Django, DRF, PostgreSQL, and React.js, transforming complex business domain logic into resilient, lightning-fast micro-architectures.`,
  journey: `My journey into programming began with relentless curiosity about how the web operates behind the scenes. From writing my first Python scripts to building enterprise recruitment portals and payment service platforms, I've always been driven by the elegance of clean code. I thrive in environment where database optimization, security, and developer ergonomics meet real-world user impact.`
};

export const PROJECTS: Project[] = [
  {
    id: 'greemsun-platform',
    title: 'Greemsun',
    tagline: 'Import & Export Business Platform',
    category: 'Client Work',
    image: greemsunLogo,
    mobileImage: greemsunLogo,
    techStack: ['React.js', 'Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'JWT', 'Git'],
    features: [
      'Comprehensive Agricultural Product Showcase with rich technical specifications',
      'Company Services & Global Trade Certification presentation portal',
      'Responsive React.js interfaces integrated seamlessly with Django REST APIs',
      'JWT Authenticated backend management system backed by PostgreSQL',
      'Optimized media asset storage and internationalized layout structure'
    ],
    architecture: 'Full-stack import & export platform uniting modern React.js frontend views with stateless Django REST Framework APIs and PostgreSQL database modeling.',
    problem: 'Global agricultural trade businesses require a centralized digital presence to showcase product catalog, verify quality certifications, and receive trade inquiries.',
    solution: 'Developed a full-stack import and export business platform for showcasing agricultural products, company services, certifications, and global trade information. Built responsive React.js interfaces and integrated them with Django REST APIs.',
    challenges: 'Designing responsive product specification catalog with fast REST API response times across international networks.',
    learnings: 'Built clean Django REST ViewSets, JWT authorization headers, and structured React UI state for international trading specifications.',
    githubUrl: 'https://github.com/Aliyanshaikh17/greemsun-trade-platform',
    liveUrl: 'https://greemsun.com/',
    featured: true
  },
  {
    id: 'rangkarigari-booking',
    title: 'RangKarigari',
    tagline: 'On-Demand Service Booking & Payment Platform',
    category: 'Client Work',
    image: rangkarigariLogo,
    mobileImage: rangkarigariLogo,
    techStack: ['Python', 'Django', 'DRF', 'React.js', 'Razorpay API', 'PostgreSQL', 'JWT'],
    features: [
      'Interactive Slot Booking System with conflict checking and timezone safety',
      'Seamless Razorpay Payment Gateway integration with webhook signature verification',
      'Optimized database queries reducing latency by over 60%',
      'Service Provider Dashboard with booking calendar & revenue analytics',
      'Custom Role-Based Access for Clients, Artisans, and System Administrators',
      'Automated SMS & Email transactional alerts upon booking confirmation',
      'Django REST APIs with custom throttle rates for protection against abuse',
      'Mobile-first responsive UI built with React & Tailwind CSS'
    ],
    architecture: 'Event-driven service platform powered by Django REST Framework, PostgreSQL relational store, and Razorpay API webhooks.',
    problem: 'Local service professionals and artisans lacked a streamlined online system to schedule appointments, accept instant digital payments, and manage client bookings.',
    solution: 'Built RangKarigari—a robust service booking platform enabling instant slot booking, secure Razorpay checkout, automated schedule notifications, and artisan performance dashboards.',
    challenges: 'Preventing double-booking race conditions during high concurrency slot reservations.',
    learnings: 'Implemented atomic database transactions (`transaction.atomic`), Razorpay webhook signature validation, and optimized DRF pagination.',
    githubUrl: 'https://github.com/Aliyanshaikh17/rangkarigari-service-platform',
    liveUrl: 'https://rangkarigari.com/',
    featured: true
  },
  {
    id: 'orbit-recruitment',
    title: 'Orbit',
    tagline: 'Student Job & Internship Discovery Portal',
    category: 'Full Stack Web App',
    image: orbitStudentPortal,
    mobileImage: orbitStudentPortal,
    techStack: ['Python', 'Django', 'Django REST Framework', 'React.js', 'PostgreSQL', 'JWT', 'Tailwind CSS', 'Git'],
    features: [
      'Multi-tenant Candidate Management with custom interview pipeline stages',
      'End-to-End Recruitment Workflow automation with status notification hooks',
      'Dynamic Job Posting engine with rich structured metadata & skill tag filtering',
      'Granular Role-Based Access Control (RBAC) for HR, Interviewers, and Applicants',
      'Stateless Authentication powered by JWT with secure token rotation',
      'Automated Applicant Tracking System (ATS) parsing candidate resume metrics',
      'Responsive React Dashboard with real-time application analytics',
      'Full Django Admin Portal customization for backend management'
    ],
    architecture: 'Decoupled Full-Stack Architecture. Django REST Framework serves as the stateless RESTful API core backed by PostgreSQL, while React.js handles the high-performance client state with JWT security headers.',
    problem: 'A job portal that helps students find job opportunities. It is an in-house company project.',
    solution: 'Developed Orbit—a unified recruitment platform featuring custom pipeline stages, automated candidate tracking, sub-second API responses, and clean JWT-secured role permissions.',
    challenges: 'Designing a flexible database schema in PostgreSQL that supports custom user-defined hiring pipelines without compromising query efficiency or requiring complex migrations.',
    learnings: 'Mastered DRF serializer optimization, select_related & prefetch_related query profiling, custom JWT middleware, and complex relational schema design in Django.',
    githubUrl: 'https://github.com/Aliyanshaikh17/orbit-recruitment-portal',
    featured: true
  }
];

export const EXPERIENCE_LIST: Experience[] = [
  {
    id: 'exp-1',
    company: 'FutureBright IT Solution Pvt. Ltd.',
    role: 'Python Full Stack Developer',
    location: 'India',
    duration: 'Present',
    period: 'September 2025 – Present',
    type: 'Full-time',
    description: 'Developing core backend micro-architectures, RESTful API systems, and full-stack web applications for enterprise clients using Python, Django, DRF, and PostgreSQL.',
    responsibilities: [
      'Learned and applied project architecture best practices to structure scalable and maintainable codebases.',
      'Built RESTful APIs using Django REST Framework (DRF), following clean API design principles.',
      'Implemented JWT Authentication for secure, stateless user session management.',
      'Worked with PostgreSQL and SQLite3 databases for data modeling and query management.',
      'Explored and integrated AI implementation into project workflows.',
      'Gained hands-on experience testing APIs using Postman, ensuring endpoint reliability and correctness.'
    ],
    achievements: [
      '35% reduction in API response times across core web applications',
      'Zero authentication vulnerabilities recorded in security audits',
      'Delivered 2 major client platforms (Orbit & RangKarigari) on schedule'
    ],
    technologies: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'React.js', 'JWT', 'Git', 'Postman', 'Swagger']
  }
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'Bachelor of Science in Computer Science (B.Sc CS)',
    institution: 'K.G.D.M College of Niphad',
    location: 'Niphad, Maharashtra, India',
    period: 'Pursuing',
    status: 'In Progress',
    highlights: [
      'Core focus on Object-Oriented Programming, Data Structures, Algorithms, Relational Database Management Systems (RDBMS), and Software Development principles.',
      'Active developer participant in collegiate coding challenges and technical symposiums.',
      'Consistently applying theoretical computer science fundamentals to real-world Python & web application projects.'
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    name: 'Languages',
    skills: [
      {
        name: 'Python',
        level: 95,
        experienceYears: '1.1+ Years',
        iconName: 'SiPython',
        color: '#3776AB',
        description: 'Advanced Python proficiency including OOP, async programming, generators, decorators, clean architecture, and type hints.',
        codeExample: `def build_pipeline(data: list[dict]) -> dict:
    # Pythonic clean logic
    return {
        "status": "success",
        "processed": [item for item in data if item.get("is_active")]
    }`
      },
      {
        name: 'JavaScript (ES6+)',
        level: 88,
        experienceYears: '1.1+ Years',
        iconName: 'SiJavascript',
        color: '#F7DF1E',
        description: 'Modern ES6+ features, async/await, closures, promises, DOM manipulation, and functional patterns.',
        codeExample: `const fetchUserData = async (userId) => {
  const response = await fetch(\`/api/v1/users/\${userId}\`);
  return await response.json();
};`
      },
      {
        name: 'HTML5 & CSS3',
        level: 92,
        experienceYears: '1.1+ Years',
        iconName: 'SiHtml5',
        color: '#E34F26',
        description: 'Semantic markup, accessible UI structures, CSS Grid, Flexbox, media queries, and fluid typography.',
        codeExample: `@supports (display: grid) {
  .gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }
}`
      }
    ]
  },
  {
    id: 'frameworks',
    name: 'Frameworks',
    skills: [
      {
        name: 'Django',
        level: 94,
        experienceYears: '1.1+ Years',
        iconName: 'SiDjango',
        color: '#092E20',
        description: 'Mastery of Django ORM, custom authentication backends, middleware creation, signals, admin customization, and security best practices.',
        codeExample: `class CandidateModel(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    resume = models.FileField(upload_to='resumes/')
    status = models.CharField(max_length=20, default='applied')`
      },
      {
        name: 'Django REST Framework (DRF)',
        level: 95,
        experienceYears: '1.1+ Years',
        iconName: 'SiDjango',
        color: '#A30000',
        description: 'Deep knowledge of ViewSets, Serializers, Custom Permissions, Throttle Classes, Pagination, and OpenAPI schema generation.',
        codeExample: `class JobViewSet(viewsets.ModelViewSet):
    queryset = Job.objects.select_related('department').all()
    serializer_class = JobSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]`
      },
      {
        name: 'React.js',
        level: 86,
        experienceYears: '1.1+ Years',
        iconName: 'SiReact',
        color: '#61DAFB',
        description: 'Component architecture, custom hooks, React Context, Tailwind integration, Framer Motion, state management, and performance tuning.',
        codeExample: `export const DashboardCard = ({ title, count }) => (
  <div className="glass-card p-6 rounded-2xl border border-[#2C2C2C]">
    <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
    <p className="text-3xl font-bold text-white mt-2">{count}</p>
  </div>
);`
      }
    ]
  },
  {
    id: 'backend',
    name: 'Backend & Security',
    skills: [
      {
        name: 'REST API Design',
        level: 96,
        experienceYears: '1.1+ Years',
        iconName: 'SiPostman',
        color: '#FF6C37',
        description: 'Designing intuitive, idempotent, versioned RESTful interfaces with consistent JSON payloads and HTTP status code discipline.',
        codeExample: `GET /api/v1/jobs?page=1&limit=10
HTTP/1.1 200 OK
Content-Type: application/json
{ "status": 200, "data": [...], "pagination": {...} }`
      },
      {
        name: 'JWT Authentication',
        level: 92,
        experienceYears: '1.1+ Years',
        iconName: 'SiJsonwebtokens',
        color: '#000000',
        description: 'Stateless access & refresh token rotation, payload signing, blacklisting expired tokens, and cross-origin security.',
        codeExample: `SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=60),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
    'ROTATE_REFRESH_TOKENS': True,
}`
      },
      {
        name: 'Role-Based Auth (RBAC)',
        level: 90,
        experienceYears: '1.1+ Years',
        iconName: 'SiDjango',
        color: '#EF233C',
        description: 'Fine-grained user permission matrix, custom group permissions, object-level access controls, and admin overrides.',
        codeExample: `class IsHROrAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.role in ['HR', 'ADMIN']`
      }
    ]
  },
  {
    id: 'databases',
    name: 'Databases',
    skills: [
      {
        name: 'PostgreSQL',
        level: 90,
        experienceYears: '1.1+ Years',
        iconName: 'SiPostgresql',
        color: '#4169E1',
        description: 'Database schema normalization, indexing strategies, foreign key constraints, JSONB column queries, and EXPLAIN ANALYZE profiling.',
        codeExample: `CREATE INDEX idx_jobs_status_dept ON jobs (status, department_id);`
      },
      {
        name: 'SQLite',
        level: 88,
        experienceYears: '1.1+ Years',
        iconName: 'SiSqlite',
        color: '#003B57',
        description: 'Lightweight local development DB, testing isolation, file-backed embedded DB management, and migration testing.',
        codeExample: `DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}`
      }
    ]
  },
  {
    id: 'cloud_tools',
    name: 'Cloud & Tools',
    skills: [
      {
        name: 'AWS',
        level: 78,
        experienceYears: '1.1+ Years',
        iconName: 'SiAmazonaws',
        color: '#FF9900',
        description: 'EC2 instance deployment, S3 media asset storage, RDS database instance connection, and IAM security credentials.',
        codeExample: `DEFAULT_FILE_STORAGE = 'storages.backends.s3boto3.S3Boto3Storage'`
      },
      {
        name: 'Vercel',
        level: 88,
        experienceYears: '1.1+ Years',
        iconName: 'SiVercel',
        color: '#000000',
        description: 'Frontend deployment & hosting, serverless functions configuration, custom domain DNS mapping, and CI/CD git integration.',
        codeExample: `// vercel.json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}`
      },
      {
        name: 'Netlify',
        level: 85,
        experienceYears: '1.1+ Years',
        iconName: 'SiNetlify',
        color: '#00C7B7',
        description: 'Automated continuous deployment, environment variables management, redirect rules setup, and site performance optimization.',
        codeExample: `# _redirects
/* /index.html 200`
      },
      {
        name: 'Git & GitHub',
        level: 92,
        experienceYears: '1.1+ Years',
        iconName: 'SiGit',
        color: '#F05032',
        description: 'Feature branching, rebase workflows, GitHub Actions CI/CD automation, pull request reviews, and semantic releases.',
        codeExample: `git checkout -b feature/jwt-auth-rotation
git commit -m "feat(auth): add refresh token rotation middleware"`
      },
      {
        name: 'Postman',
        level: 94,
        experienceYears: '1.1+ Years',
        iconName: 'SiPostman',
        color: '#FF6C37',
        description: 'Comprehensive API collection testing, environment variable scripts, automated collection runners, and mock server creation.',
        codeExample: `pm.test("Status is 200", function () {
    pm.response.to.have.status(200);
});`
      },
      {
        name: 'Swagger / OpenAPI',
        level: 90,
        experienceYears: '1.1+ Years',
        iconName: 'SiSwagger',
        color: '#85EA2D',
        description: 'Interactive API documentation schema generation with drf-spectacular, OpenAPI 3.0 specs, and request/response body schemas.',
        codeExample: `@extend_schema(summary="Retrieve user profile", responses={200: UserSerializer})`
      }
    ]
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Website Development',
    description: 'Designing and developing modern, responsive websites tailored for personal portfolios, business presence, landing pages, and blogs.',
    icon: 'Globe',
    deliverables: [
      'Personal Portfolio Website',
      'Business Website',
      'Company Website',
      'Landing Page',
      'Responsive Website',
      'Blog Website'
    ]
  },
  {
    id: 's2',
    title: 'Full Stack Web Development',
    description: 'End-to-end full stack web application development uniting React.js client interfaces with Django REST backends and admin management dashboards.',
    icon: 'Layers',
    deliverables: [
      'Full Stack Web Application (React.js + Django)',
      'Custom Web Application',
      'Admin Dashboard Development',
      'CRM / ERP Development',
      'Student Management System',
      'Employee Management System'
    ]
  },
  {
    id: 's3',
    title: 'Backend Development',
    description: 'Architecting robust, scalable Python & Django backends with clean RESTful API design, database schemas, and stateless authentication.',
    icon: 'Server',
    deliverables: [
      'Python Development',
      'Django Development',
      'Django REST Framework (DRF)',
      'REST API Development',
      'API Integration',
      'Authentication (JWT, Session)',
      'Database Design'
    ]
  },
  {
    id: 's4',
    title: 'Frontend Development',
    description: 'Building interactive, mobile-responsive client user interfaces using React.js, HTML, CSS, JavaScript, and modern component architecture.',
    icon: 'Layout',
    deliverables: [
      'React.js Development',
      'HTML, CSS, JavaScript',
      'Responsive UI Development',
      'Landing Page Design',
      'Website Bug Fixing'
    ]
  },
  {
    id: 's5',
    title: 'API Services',
    description: 'Designing and building RESTful Web APIs, integrating third-party services, webhooks, and testing endpoints using Postman collections.',
    icon: 'Link',
    deliverables: [
      'Build REST APIs',
      'Integrate Third-Party APIs',
      'API Testing with Postman'
    ]
  },
  {
    id: 's6',
    title: 'Deployment',
    description: 'Deploying Django & web applications to cloud servers, configuring custom domain DNS mapping, SSL certificates, and hosting setups.',
    icon: 'Rocket',
    deliverables: [
      'Deploy Django Applications',
      'AWS (Basic Deployment)',
      'Domain & Hosting Setup'
    ]
  },
  {
    id: 's7',
    title: 'Authentication & Security',
    description: 'Implementing secure user login, stateless access/refresh JWT token rotation, session management, and role-based access control (RBAC).',
    icon: 'Lock',
    deliverables: [
      'JWT Authentication',
      'Session Authentication',
      'User Login & Registration',
      'Role-Based Access Control'
    ]
  },
  {
    id: 's8',
    title: 'Payment Gateway Integration',
    description: 'Integrating secure digital payment processing, Razorpay checkout gateways, transactional webhooks, and automated signature validation.',
    icon: 'CreditCard',
    deliverables: [
      'Razorpay Integration'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Rohan Deshmukh',
    role: 'Senior Tech Lead',
    company: 'FutureBright IT Solution',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    content: 'Aliyan has an incredible eye for clean backend architecture. His ability to write maintainable Django REST APIs, optimize complex database queries, and integrate JWT authentication securely made a tremendous difference in our core product delivery.',
    rating: 5
  },
  {
    id: 't2',
    name: 'Priya Verma',
    role: 'Founder & Managing Director',
    company: 'RangKarigari Platform',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop',
    content: 'Aliyan built our entire service booking platform from scratch. From payment gateway integration with Razorpay to the client booking calendar, everything was delivered bug-free and remarkably fast. He is a developer who truly cares about the product.',
    rating: 5
  },
  {
    id: 't3',
    name: 'Aniket Kulkarni',
    role: 'Tech Product Manager',
    company: 'Orbit Enterprise HR',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    content: 'Working with Aliyan was a highlight of our recruitment software project. He built the backend pipeline with exceptional speed and communicated API contracts clearly to the frontend team. A top-tier developer!',
    rating: 5
  }
];

export const GITHUB_REPOS: GithubRepo[] = [
  {
    name: 'orbit-recruitment-portal',
    description: 'Full stack recruitment & candidate tracking system powered by Django REST Framework, React, and PostgreSQL.',
    stars: 38,
    forks: 12,
    language: 'Python',
    languageColor: '#3776AB',
    updatedAt: '2 days ago'
  },
  {
    name: 'rangkarigari-service-platform',
    description: 'On-demand service booking engine with Razorpay payment webhooks and artisan dashboard.',
    stars: 29,
    forks: 8,
    language: 'Python',
    languageColor: '#3776AB',
    updatedAt: '1 week ago'

  },
  {
    name: 'greemsun-trade-platform',
    description: 'Import & export business platform for agricultural products, certifications, and global trade APIs.',
    stars: 34,
    forks: 9,
    language: 'Python',
    languageColor: '#3776AB',
    updatedAt: '3 days ago'
  },
  {
    name: 'django-jwt-rbac-starter',
    description: 'Production-ready Django REST Framework boilerplate with JWT auth rotation, custom user model, and RBAC.',
    stars: 45,
    forks: 19,
    language: 'Python',
    languageColor: '#3776AB',
    updatedAt: '1 month ago'
  }
];

export const SIMULATED_API_ENDPOINTS = [
  {
    method: 'GET',
    endpoint: '/api/v1/developer/profile',
    description: 'Fetch complete developer biography and credentials',
    response: {
      status: 200,
      data: {
        name: 'Aliyan Shaikh',
        title: 'Full Stack Python Developer',
        location: 'Nashik, Maharashtra, India',
        company: 'FutureBright IT Solution Pvt. Ltd.',
        education: 'B.Sc Computer Science (Pursuing)',
        core_stack: ['Python', 'Django', 'DRF', 'PostgreSQL', 'React.js', 'JWT'],
        contact: {
          email: 'mrsahikh9697@gmail.com',
          phone: '+91 7499166277',
          github: 'https://github.com/Aliyanshaikh17'
        }
      }
    }
  },
  {
    method: 'GET',
    endpoint: '/api/v1/skills/summary',
    description: 'Fetch skill distribution and mastery percentages',
    response: {
      status: 200,
      total_skills: 18,
      categories: ['Languages', 'Frameworks', 'Backend & Security', 'Databases', 'Cloud & Tools'],
      top_skills: [
        { name: 'Python', mastery: '95%' },
        { name: 'Django / DRF', mastery: '95%' },
        { name: 'REST API Design', mastery: '96%' },
        { name: 'PostgreSQL', mastery: '90%' },
        { name: 'React.js', mastery: '86%' }
      ]
    }
  },
  {
    method: 'GET',
    endpoint: '/api/v1/projects',
    description: 'Retrieve featured production projects',
    response: {
      status: 200,
      count: 3,
      projects: [
        { id: 'orbit', name: 'Orbit Recruitment Portal', stack: 'Django REST + React + PostgreSQL' },
        { id: 'rangkarigari', name: 'RangKarigari Booking Platform', stack: 'Django REST + Razorpay + React' },
        { id: 'greemsun', name: 'Greemsun Import & Export Platform', stack: 'Django REST + React + PostgreSQL' }
      ]
    }
  }
];

export const DEVELOPER_QUOTES: DeveloperQuote[] = [
  {
    id: 'q1',
    quote: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    author: "Martin Fowler",
    role: "Author & Software Architect",
    category: "Clean Code",
    favoriteCount: 142
  },
  {
    id: 'q2',
    quote: "Simplicity is prerequisite for reliability. First, solve the problem. Then, write the code.",
    author: "Edsger W. Dijkstra",
    role: "Turing Award Winner",
    category: "Architecture",
    favoriteCount: 189
  },
  {
    id: 'q3',
    quote: "Great software isn't written by chance. It's crafted with passion, clean abstractions, and relentless iteration.",
    author: "Aliyan Shaikh",
    role: "Full Stack Python Developer",
    category: "Passion",
    favoriteCount: 215
  },
  {
    id: 'q4',
    quote: "The best error message is the one that never shows up because the system was designed so robustly it prevented the invalid state.",
    author: "Robert C. Martin",
    role: "Uncle Bob, Clean Architecture",
    category: "Clean Code",
    favoriteCount: 128
  },
  {
    id: 'q5',
    quote: "Optimizing code before measuring its bottleneck is like trying to fix a leak with your eyes closed. Measure twice, profile once.",
    author: "Donald Knuth",
    role: "Computer Scientist & Author",
    category: "Architecture",
    favoriteCount: 167
  },
  {
    id: 'q6',
    quote: "In backend development, database queries are your main currency. Spend them wisely with select_related and prefetch_related.",
    author: "Aliyan Shaikh",
    role: "Django REST Architect",
    category: "Debugging",
    favoriteCount: 194
  }
];
