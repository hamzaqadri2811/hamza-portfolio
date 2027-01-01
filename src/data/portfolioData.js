/**
 * Centralized portfolio data for Muhammad Hamza Qadri.
 * Add real live/GitHub URLs whenever a project is published.
 */

export const PROFILE = {
  brand: 'Hamza.',
  firstName: 'Hamza',
  fullName: 'Muhammad Hamza Qadri',
  role: 'Full-Stack Web Developer',
  availability: 'Available for Projects',
  tagline:
    'I build fast, secure web apps with MERN, .NET and PHP, from e-commerce stores to admin dashboards.',
  email: 'hamzaqadri2811@gmail.com',
  github: 'https://github.com/hamzaqadri2811',
  whatsappNumber: '923112584896',
  whatsappUrl: 'https://wa.me/923112584896',
  location: 'Pakistan · Remote Worldwide',
  heroTechTags: ['MERN', '.NET', 'PHP', 'React', 'Node.js', 'SQL'],
  stats: [
    { value: '2', label: 'Live Projects', detail: 'MishoraBlush & SharpCut' },
    { value: '3', label: 'Stacks', detail: 'MERN, .NET & PHP' },
    { value: '100%', label: 'Responsive', detail: 'Built for desktop & mobile' },
  ],
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export const ABOUT = {
  heading: 'Engineering reliable products with clean code.',
  paragraphs: [
    "I'm Muhammad Hamza Qadri, a Full-Stack Web Developer focused on building practical, fast, and maintainable web applications across modern JavaScript, ASP.NET Core, and PHP ecosystems.",
    'Whether it is a conversion-ready e-commerce storefront with a custom admin panel, a structured booking system, or a real-time dashboard, I handle both the interface craft and the backend architecture.',
  ],
  highlights: [
    { label: 'Clean Architecture', value: 'Modular REST APIs & maintainable codebases' },
    { label: 'Security First', value: 'JWT auth, role-based access & validation' },
  ],
  skillGroups: [
    {
      label: 'Frontend',
      items: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript'],
    },
    {
      label: 'Backend',
      items: ['Node.js', 'Express', 'ASP.NET Core', 'PHP'],
    },
    {
      label: 'Database',
      items: ['MongoDB', 'SQL Server', 'MySQL'],
    },
    {
      label: 'Tools',
      items: ['Git', 'GitHub', 'VS Code', 'Postman'],
    },
  ],
}

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Responsive, accessible user interfaces engineered for speed and clarity.',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Responsive Design'],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Structured server-side logic, authentication, and scalable RESTful APIs.',
    skills: ['Node.js', 'ASP.NET Core', 'PHP', 'Express.js', 'REST APIs', 'JWT Authentication'],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Reliable relational and document schemas tuned for real-world queries.',
    skills: ['MongoDB', 'SQL Server', 'MySQL', 'PostgreSQL', 'Entity Framework Core', 'Mongoose'],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Modern version control, API testing, and deployment workflows.',
    skills: ['Git & GitHub', 'Postman', 'VS Code', 'Visual Studio', 'Vite', 'npm'],
  },
]

export const PROJECTS = [
  {
    id: 'mishorablush',
    title: 'MishoraBlush',
    featured: true,
    isLiveClient: true,
    stackBadge: 'Client Project • Live',
    description:
      'Custom coded e-commerce store built for a beauty brand client. Live on its own domain and ranking first on Google for its brand name.',
    image: '/projects/mishorablush.webp',
    gallery: [
      '/projects/mishorablush-home.webp',
      '/projects/mishorablush-shop.webp',
      '/projects/mishorablush-product.webp',
    ],
    features: [
      'Custom-coded e-commerce store for a real beauty brand client',
      'Live on its own domain, ranking first on Google for its brand name',
      'Fully responsive shopping experience',
    ],
    tags: ['E-Commerce', 'Custom Code', 'SEO', 'Live Domain'],
    liveUrl: 'https://mishorablush.com',
    liveLabel: 'Visit Live Site',
  },
  {
    id: 'sharpcut-booking',
    title: 'SharpCut Studio',
    isDemo: true,
    stackBadge: 'Full-Stack Demo',
    description:
      'Barber booking system with a calendar based appointment flow, service and barber selection, and an admin panel. React frontend with a .NET API and database behind it.',
    image: '/projects/sharpcut-home.webp',
    gallery: [
      '/projects/sharpcut-home.webp',
      '/projects/sharpcut-booking.webp',
    ],
    features: [
      'Real-time slot availability with double-booking prevention',
      'Admin panel with secure login to manage barbers, services and bookings',
      'Barber time-off and salon closed days automatically block slots',
      'React frontend with ASP.NET Core Web API and SQL database, deployed live',
    ],
    tags: ['React', '.NET', 'SQL', 'REST API'],
    liveUrl: 'https://sharpcut-booking.netlify.app',
    liveLabel: 'Open Demo',
    githubUrl: 'https://github.com/hamzaqadri2811/sharpcut-booking-system',
  },
  {
    id: 'noshistan',
    title: 'Noshistan',
    isDemo: true,
    stackBadge: 'Full-Stack Demo',
    description:
      'QR table ordering system for restaurants. Guests scan, browse the menu, customize a plate, and order from their phone. Kitchen, waiter, and cashier each get their own live board with role based login, plus an admin panel for menu, tables, and printable QR codes.',
    image: '/projects/noshistan-home.webp',
    gallery: [
      '/projects/noshistan-home.webp',
      '/projects/noshistan-menu.webp',
      '/projects/noshistan-order.webp',
    ],
    features: [
      'QR-based table ordering for restaurants',
      'Role-based live boards for kitchen and staff',
      'Admin panel built with Next.js, PostgreSQL, Prisma and Supabase',
    ],
    tags: ['Next.js', 'PostgreSQL', 'Prisma', 'Supabase'],
    liveUrl: 'https://noshistan-demo.vercel.app',
    liveLabel: 'Open Demo',
    githubUrl: 'https://github.com/hamzaqadri2811/noshistan',
  },
  {
    id: 'pos-php',
    title: 'POS Dashboard',
    isDemo: true,
    stackBadge: 'PHP',
    description:
      'Retail Point of Sale dashboard supporting fast billing, live cart totals, stock deduction, daily sales summaries, and printable customer receipts.',
    image: '/projects/pos-php.webp',
    gallery: ['/projects/pos-php.webp'],
    features: [
      'Fast billing with live cart totals',
      'Stock deduction and daily sales summaries',
      'Printable customer receipts',
    ],
    tags: ['PHP', 'MySQL', 'JavaScript', 'Tailwind'],
  },
  {
    id: 'business-react',
    title: 'Business Website',
    isDemo: true,
    stackBadge: 'React',
    description:
      'Modern corporate website crafted for crisp storytelling, fast page loads, lead generation forms, and seamless mobile responsiveness.',
    image: '/projects/business-react.webp',
    gallery: ['/projects/business-react.webp'],
    features: [
      'Crisp storytelling for a modern corporate website',
      'Fast page loads',
      'Lead generation forms and seamless mobile responsiveness',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS', 'Responsive'],
  },
  {
    id: 'expense-nextjs',
    title: 'Expense Tracker',
    isDemo: true,
    stackBadge: 'Next.js',
    description:
      'Personal finance tracker featuring categorized spending, monthly visual summaries, recurring budget targets, and quick transaction logging.',
    image: '/projects/expense-nextjs.webp',
    gallery: ['/projects/expense-nextjs.webp'],
    features: [
      'Categorized spending with monthly visual summaries',
      'Recurring budget targets',
      'Quick transaction logging',
    ],
    tags: ['Next.js', 'React', 'Charts', 'SQL'],
  },
  {
    id: 'chat-nodejs',
    title: 'Chat App',
    isDemo: true,
    stackBadge: 'Node.js',
    description:
      'Real-time messaging web application supporting instant room and direct chats, online presence indicators, typing states, and persistent history.',
    image: '/projects/chat-nodejs.webp',
    gallery: ['/projects/chat-nodejs.webp'],
    features: [
      'Instant room and direct chats',
      'Online presence indicators and typing states',
      'Persistent message history',
    ],
    tags: ['Node.js', 'Socket.io', 'Express', 'MongoDB'],
  },
]

export const SERVICES = [
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      'Custom full-stack web applications engineered with React, Next.js, Node.js, ASP.NET Core, or PHP—fast, maintainable, and mobile-first.',
    deliverables: ['Responsive UI', 'Clean Architecture', 'SEO & Performance'],
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce',
    description:
      'End-to-end online stores with catalogs, cart & checkout flows, order management, and secure payment integration readiness.',
    deliverables: ['Storefront & Cart', 'Order Tracking', 'Inventory Control'],
  },
  {
    id: 'admin-dashboard',
    title: 'Admin Dashboard',
    description:
      'Internal business tools, POS screens, and reporting dashboards that turn raw operational data into clear, actionable views.',
    deliverables: ['Role-Based Access', 'KPI Reporting', 'CRUD Workflows'],
  },
  {
    id: 'api-development',
    title: 'API Development',
    description:
      'Secure, well-documented REST APIs and database integrations connecting web frontends, mobile apps, and third-party services.',
    deliverables: ['REST Endpoints', 'JWT Auth', 'SQL / NoSQL Tuning'],
  },
]
