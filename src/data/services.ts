
// Sadham Solutions - Services & Pricing
// Edit this list to update service pages and quote estimates.

export interface Service {
  slug: string;
  title: string;
  description: string;
  image: string;
  points: string[];
  pricing: {
    title: string;
    price: string;
    details: string;
  }[];
}

export const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&h=450&q=65`;

export const services: Service[] = [
  {
    slug: "seo",
    title: "SEO Services",
    description: "Get found on Google with technical fixes, useful content and search setup for local or international markets.",
    image: "1551288049-bebda4e38f71",
    points: [
      "Technical SEO audit and fixes",
      "Keyword research and on-page SEO",
      "Local and international SEO",
      "Search Console and analytics reports"
    ],
    pricing: [
      { title: "Basic SEO", price: "Starts From ₹8,000", details: "SEO audit, keyword research and basic optimization." },
      { title: "Business SEO", price: "Starts From ₹15,000", details: "Complete on-page SEO, technical fixes and local SEO." },
      { title: "Advanced SEO", price: "Starts From ₹25,000", details: "Advanced SEO strategy, content optimization and reporting." },
      { title: "Monthly SEO", price: "Starts From ₹10,000 / Month", details: "Ongoing SEO improvements and monthly performance reports." }
    ]
  },
  {
    slug: "website-development",
    title: "Website Development",
    description: "Fast, responsive websites that look sharp on every screen and turn visitors into customers.",
    image: "1559842135-8d5e4214ae77",
    points: [
      "Custom design for your brand",
      "Mobile-first layouts",
      "SEO-friendly structure",
      "Admin panel for easy updates"
    ],
    pricing: [
      { title: "Landing Page Website", price: "Starts From ₹10,000", details: "Single-page modern responsive website for individuals and small businesses." },
      { title: "Business Website", price: "Starts From ₹18,000", details: "Professional multi-page website with contact forms and SEO setup." },
      { title: "Dynamic Website", price: "Starts From ₹25,000", details: "Database, admin panel and dynamic content management." },
      { title: "E-Commerce Website", price: "Starts From ₹35,000", details: "Product catalog, cart, checkout, payment gateway and admin dashboard." },
      { title: "Custom ERP / Software", price: "Custom Pricing", details: "Custom business software based on workflow and requirements." }
    ]
  },
  {
    slug: "web-app-development",
    title: "Web App Development",
    description: "Secure browser-based apps with dashboards, logins and workflows built around your team.",
    image: "1526628953301-3e589a6a8b74",
    points: [
      "User logins and roles",
      "Dashboards and reports",
      "REST APIs",
      "Cloud deployment"
    ],
    pricing: [
      { title: "Basic Web Application", price: "Starts From ₹20,000", details: "Basic web application with essential features." },
      { title: "Business Web Application", price: "Starts From ₹35,000", details: "User accounts, dashboards and database integration." },
      { title: "Advanced Web Application", price: "Starts From ₹60,000", details: "Advanced workflows, APIs and custom integrations." },
      { title: "Enterprise Web Application", price: "Custom Pricing", details: "Large-scale application with custom architecture." }
    ]
  },
  {
    slug: "app-development",
    title: "Mobile App Development",
    description: "Android and iOS apps with smooth performance and an interface people enjoy using.",
    image: "1758770478125-4850521fd941",
    points: [
      "Android and iOS",
      "React Native and Flutter",
      "Push notifications and backend",
      "Play Store and App Store launch"
    ],
    pricing: [
      { title: "Basic Mobile App", price: "Starts From ₹25,000", details: "Basic Android app with essential screens and features." },
      { title: "Business Mobile App", price: "Starts From ₹40,000", details: "User accounts, notifications and backend integration." },
      { title: "Advanced Mobile App", price: "Starts From ₹75,000", details: "Advanced features, API integrations and dashboards." },
      { title: "Custom Mobile App", price: "Custom Pricing", details: "Complete custom Android and iOS application." }
    ]
  },
  {
    slug: "custom-software",
    title: "Custom Software",
    description: "Software shaped to the way your business works, not the other way round.",
    image: "1509966756634-9c23dd6e6815",
    points: [
      "Requirement study",
      "Workflow automation",
      "Data migration",
      "Training and support"
    ],
    pricing: [
      { title: "Basic Business Software", price: "Starts From ₹25,000", details: "Essential business operations and data management." },
      { title: "Advanced Business Software", price: "Starts From ₹50,000", details: "Custom workflows, reports and user management." },
      { title: "Enterprise Software", price: "Custom Pricing", details: "Fully customized software for complex business requirements." }
    ]
  },
  {
    slug: "erp-solutions",
    title: "ERP Solutions",
    description: "Sales, purchase, stock and accounts connected in one system.",
    image: "1460925895917-afdab827c52f",
    points: [
      "Sales and purchase",
      "Inventory and stock",
      "Accounts and reports",
      "Role-based access"
    ],
    pricing: [
      { title: "Basic ERP", price: "Starts From ₹35,000", details: "Basic sales, purchase and inventory management." },
      { title: "Business ERP", price: "Starts From ₹60,000", details: "Inventory, accounts, sales and reports." },
      { title: "Advanced ERP", price: "Starts From ₹1,00,000", details: "Multiple modules, roles and advanced workflows." },
      { title: "Custom ERP", price: "Custom Pricing", details: "Complete ERP based on business requirements." }
    ]
  },
  {
    slug: "crm-systems",
    title: "CRM Systems",
    description: "Track every lead, follow-up and customer conversation in one place.",
    image: "1677078610072-7f11ebc4d4d7",
    points: [
      "Lead pipeline",
      "Follow-up reminders",
      "Customer history",
      "Sales reports"
    ],
    pricing: [
      { title: "Basic CRM", price: "Starts From ₹20,000", details: "Lead management and customer records." },
      { title: "Business CRM", price: "Starts From ₹35,000", details: "Lead pipeline, follow-ups and sales reports." },
      { title: "Advanced CRM", price: "Starts From ₹60,000", details: "Automation, team management and custom integrations." }
    ]
  },
  {
    slug: "payroll-attendance",
    title: "Payroll & Attendance",
    description: "Attendance, leave and salary processing that is simple and accurate.",
    image: "1707779491435-000c45820db2",
    points: [
      "Attendance capture",
      "Leave management",
      "Salary calculation",
      "Payslips and reports"
    ],
    pricing: [
      { title: "Basic Attendance System", price: "Starts From ₹15,000", details: "Employee attendance and basic reports." },
      { title: "Payroll Management", price: "Starts From ₹25,000", details: "Salary calculations, leave and payslips." },
      { title: "Complete HR Management", price: "Starts From ₹45,000", details: "Attendance, payroll, employee records and reports." }
    ]
  },
  {
    slug: "billing-invoicing",
    title: "Billing & Invoicing",
    description: "Quotations, invoices and payment tracking with clear reports.",
    image: "1761914410572-02614b575847",
    points: [
      "Quotations and invoices",
      "Tax-ready billing",
      "Payment tracking",
      "Sales reports"
    ],
    pricing: [
      { title: "Basic Billing Software", price: "Starts From ₹12,000", details: "Basic billing, customer records and invoices." },
      { title: "Business Billing Software", price: "Starts From ₹22,000", details: "Quotations, invoices, payments and reports." },
      { title: "Advanced Billing System", price: "Starts From ₹40,000", details: "Inventory, financial reports and advanced features." }
    ]
  },
  {
    slug: "ecommerce-development",
    title: "E-Commerce Development",
    description: "Online stores with product catalogs, carts and secure payments.",
    image: "1758524943857-de2839355a93",
    points: [
      "Product catalog",
      "Cart and checkout",
      "Payment gateway",
      "Order dashboard"
    ],
    pricing: [
      { title: "Starter Online Store", price: "Starts From ₹35,000", details: "Product catalog, cart and basic checkout." },
      { title: "Business E-Commerce", price: "Starts From ₹50,000", details: "Payment gateway, order management and admin panel." },
      { title: "Advanced E-Commerce", price: "Starts From ₹85,000", details: "Advanced product management, offers and integrations." },
      { title: "Custom Marketplace", price: "Custom Pricing", details: "Multi-vendor marketplace and custom business workflows." }
    ]
  },
  {
    slug: "saas-development",
    title: "SaaS Product Development",
    description: "Subscription software built from first version to launch.",
    image: "1451187580459-43490279c0fa",
    points: [
      "MVP planning",
      "Multi-tenant accounts",
      "Subscription payments",
      "Scalable hosting"
    ],
    pricing: [
      { title: "SaaS MVP", price: "Starts From ₹50,000", details: "Initial SaaS product with essential features." },
      { title: "Business SaaS", price: "Starts From ₹90,000", details: "User accounts, subscriptions and dashboard." },
      { title: "Advanced SaaS", price: "Custom Pricing", details: "Scalable multi-tenant software and advanced integrations." }
    ]
  },
  {
    slug: "admin-dashboards",
    title: "Admin Panels & Dashboards",
    description: "Manage orders, users and reports from one clear screen.",
    image: "1461749280684-dccba630e2f6",
    points: [
      "Order and user management",
      "Charts and reports",
      "Export to Excel and PDF",
      "Permissions"
    ],
    pricing: [
      { title: "Basic Admin Panel", price: "Starts From ₹12,000", details: "Basic dashboard and data management." },
      { title: "Business Admin Panel", price: "Starts From ₹25,000", details: "CRUD operations, user roles and reports." },
      { title: "Advanced Dashboard", price: "Starts From ₹45,000", details: "Advanced analytics, exports and integrations." }
    ]
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    description: "Wireframes and interfaces designed to be clear, modern and easy to use.",
    image: "1581291519195-ef11498d1cf2",
    points: [
      "User flows",
      "Wireframes",
      "Clickable prototypes",
      "Design system"
    ],
    pricing: [
      { title: "Basic UI Design", price: "Starts From ₹8,000", details: "Basic screen designs and layout planning." },
      { title: "Website UI/UX Design", price: "Starts From ₹15,000", details: "Complete website UI design and responsive layouts." },
      { title: "App UI/UX Design", price: "Starts From ₹25,000", details: "Mobile app screens and interactive prototypes." }
    ]
  },
  {
    slug: "logo-design",
    title: "Logo & Brand Design",
    description: "Memorable logos and brand identity that match who you are.",
    image: "1559028009-e2f915dc68ae",
    points: [
      "Logo concepts",
      "Colour and font guide",
      "Print and digital files",
      "Social media kit"
    ],
    pricing: [
      { title: "Basic Logo Design", price: "Starts From ₹5,000", details: "Professional logo with basic concepts." },
      { title: "Business Branding", price: "Starts From ₹10,000", details: "Logo, colours, typography and brand guidelines." },
      { title: "Complete Brand Identity", price: "Starts From ₹20,000", details: "Complete brand kit and marketing assets." }
    ]
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    description: "Social media and ad campaigns that grow your online presence.",
    image: "1516321318423-f06f85e504b3",
    points: [
      "Social media marketing",
      "Google and Meta ads",
      "Content and email",
      "Monthly reporting"
    ],
    pricing: [
      { title: "Social Media Basic", price: "Starts From ₹8,000 / Month", details: "Basic social media management and content." },
      { title: "Business Marketing", price: "Starts From ₹15,000 / Month", details: "Social media, campaign planning and reporting." },
      { title: "Performance Marketing", price: "Starts From ₹25,000 / Month", details: "Advanced campaign management and optimization." }
    ]
  },
  {
    slug: "api-integration",
    title: "API Integration",
    description: "Connect payment gateways, SMS, WhatsApp and third-party tools to your system.",
    image: "1503252947848-7338d3f92f31",
    points: [
      "Payment gateways",
      "SMS and WhatsApp",
      "Third-party services",
      "Custom APIs"
    ],
    pricing: [
      { title: "Basic API Integration", price: "Starts From ₹5,000", details: "One basic third-party API integration." },
      { title: "Business API Integration", price: "Starts From ₹12,000", details: "Multiple API integrations and testing." },
      { title: "Advanced API Integration", price: "Starts From ₹25,000", details: "Complex integrations and custom API development." }
    ]
  },
  {
    slug: "automation-chatbots",
    title: "AI Chatbots & Automation",
    description: "Automate enquiries, reminders and repeat tasks.",
    image: "1515879218367-8466d910aaa4",
    points: [
      "Website chatbots",
      "WhatsApp auto replies",
      "Task automation",
      "Lead capture"
    ],
    pricing: [
      { title: "Basic Chatbot", price: "Starts From ₹10,000", details: "Website chatbot with basic enquiry handling." },
      { title: "Business Automation", price: "Starts From ₹20,000", details: "Chatbot, lead capture and automated workflows." },
      { title: "Advanced AI Automation", price: "Starts From ₹40,000", details: "AI-powered chatbot and custom integrations." }
    ]
  },
  {
    slug: "cloud-hosting",
    title: "Cloud Hosting & Deployment",
    description: "Domain, hosting, deployment and backups set up and managed for you.",
    image: "1484557052118-f32bd25b45b5",
    points: [
      "Domain and SSL",
      "Server setup",
      "Automated deployment",
      "Backups"
    ],
    pricing: [
      { title: "Basic Deployment", price: "Starts From ₹5,000", details: "Website deployment, domain and SSL configuration." },
      { title: "Business Hosting Setup", price: "Starts From ₹10,000", details: "Hosting, server configuration and deployment." },
      { title: "Managed Hosting", price: "Starts From ₹15,000 / Year", details: "Ongoing hosting support and backups." }
    ]
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance",
    description: "Updates, fixes and performance care that keep your site running well.",
    image: "1499673610122-01c7122c5dcb",
    points: [
      "Content updates",
      "Bug fixes",
      "Speed checks",
      "Security updates"
    ],
    pricing: [
      { title: "Basic Maintenance", price: "Starts From ₹3,000 / Month", details: "Basic updates, backups and monitoring." },
      { title: "Business Maintenance", price: "Starts From ₹6,000 / Month", details: "Updates, bug fixes and performance checks." },
      { title: "Premium Maintenance", price: "Starts From ₹10,000 / Month", details: "Priority support, security and regular maintenance." }
    ]
  },
  {
    slug: "software-testing",
    title: "Software Testing",
    description: "Careful testing across devices and browsers before anything goes live.",
    image: "1640720157809-afe044d24879",
    points: [
      "Functional testing",
      "Device and browser testing",
      "Performance checks",
      "Bug reports"
    ],
    pricing: [
      { title: "Basic Testing", price: "Starts From ₹8,000", details: "Functional testing and basic bug reports." },
      { title: "Complete QA Testing", price: "Starts From ₹15,000", details: "Cross-browser, responsive and functional testing." },
      { title: "Advanced QA Testing", price: "Starts From ₹30,000", details: "Comprehensive testing and detailed QA documentation." }
    ]
  }
];
