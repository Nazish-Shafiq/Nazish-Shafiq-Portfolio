export const skills = [
  { category: 'Frontend Development', items: ['React.js', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Vite', 'Axios', 'React Router'] },
  { category: 'Backend Development', items: ['C#', 'ASP.NET', 'ASP.NET Core 8 Web API', 'Entity Framework Core', 'LINQ', 'Node.js', 'Express.js', 'REST API Development & Integration', 'JWT'] },
  { category: 'AI & Emerging Technologies', items: ['AI Chatbot Development', 'Retrieval-Augmented Generation (RAG)', 'Groq API', 'ML.NET'] },
  { category: 'Databases', items: ['Microsoft SQL Server', 'MySQL', 'PostgreSQL', 'SQL'] },
  { category: 'Tools & Design', items: ['Git', 'GitHub', 'Swagger/OpenAPI', 'Netlify', 'Figma', 'Canva'] },
  { category: 'Soft Skills', items: ['Communication', 'Problem-Solving', 'Team Collaboration', 'Time Management', 'Teaching'] },
]

export const experience = [
  {
    role: 'Software Engineer Intern',
    company: 'Astrik',
    department: 'Software Engineering',
    duration: 'September 2026 – Present',
    bullets: [
      'Engineered full-stack web applications from frontend development to backend API and database integration.',
      'Built backend services and RESTful APIs using ASP.NET and C#.',
      'Integrated React.js frontends with MySQL databases.',
      'Developed an AI-powered chatbot using RAG for context-aware responses based on custom knowledge bases.',
      'Designed relational database schemas and optimized SQL queries.',
      'Collaborated with the engineering team using Agile practices and Git workflows.',
    ],
  },
  {
    role: 'Digital Department Intern',
    company: 'JS Bank',
    duration: 'February 2026 – April 2026',
    bullets: [
      'Developed an interactive admin dashboard using React.js and Recharts.',
      'Visualized transaction data using charts and analytical graphs.',
      'Created reusable React components for dashboard widgets.',
      'Improved UI consistency and maintainability across internal pages.',
    ],
  },
]

export const projects = [
  {
    title: 'Courier Parcel Tracking System',
    featured: true,
    stack: 'React.js, ASP.NET Core 8 Web API, C#, Entity Framework Core, SQL Server, JWT, ML.NET, RAG, Groq API',
    description: 'A full-stack courier management system for parcel booking, tracking, courier assignment, shipment monitoring, and hub and route management.',
    problem: 'Coordinate parcel operations while giving different roles clear, secure workflows.',
    contribution: 'Designed and developed the full-stack application experience, API integrations, role-based workflows, AI chatbot, and machine learning delivery prediction.',
    features: ['Parcel booking and automatic tracking numbers', 'Courier assignment and shipment tracking', 'Hub and route management', 'JWT authentication and role-based access', 'RAG chatbot with Groq API', 'ML.NET on-time/delayed delivery prediction'],
    repository: 'https://github.com/Nazish-Shafiq/CourierParcelTrackingSystem',
  },
  {
    title: 'IT Helpdesk Ticketing System',
    stack: 'React.js 18, Vite, Bootstrap 5, ASP.NET Core 8 Web API, C#, Entity Framework Core 8, SQL Server, JWT, Swagger',
    description: 'A full-stack IT support platform that streamlines ticket creation, assignment, tracking, and resolution.',
    problem: 'Simplify IT support workflows across requesters and support teams.',
    contribution: 'Built a role-oriented ticketing experience and backend architecture for secure, trackable support operations.',
    features: ['Ticket creation, assignment and status tracking', 'Comments and attachments', 'Ticket history and reopening', 'Role-based dashboards', 'Secure password hashing', 'Smart category and priority recommendations'],
    repository: 'https://github.com/Nazish-Shafiq/Final-ITHELPDESK',
  },
  {
    title: 'Full-Stack E-Commerce Website',
    stack: 'React.js, Node.js, Express.js, PostgreSQL',
    description: 'A full-stack online marketplace for buying and selling pre-loved products.',
    problem: 'Provide a responsive marketplace for listing, purchasing, and managing pre-loved products.',
    contribution: 'Developed marketplace workflows, reusable React components, REST API integrations, authentication, and responsive administration.',
    features: ['Product and user management', 'Shopping cart and checkout', 'Order tracking', '10+ REST APIs', '15+ reusable React components', 'Role-based access and responsive admin panel'],
    live: 'https://buysellpreloved.netlify.app',
  },
]
