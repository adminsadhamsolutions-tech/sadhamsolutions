// Edit this list to add, change or remove a service. Menus and pages update from it.
export interface Service {
  slug: string; title: string; description: string; image: string; points: string[];
  pricing: { title: string; price: string; details: string }[];
}

export const photo = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&h=450&q=65`;

export const services: Service[] = [
  {
    "slug": "seo",
    "title": "SEO Services",
    "description": "Get found on Google with technical fixes, useful content and search setup for local or international markets.",
    "image": "1551288049-bebda4e38f71",
    "points": [
      "Technical SEO audit and fixes",
      "Keyword research and on-page SEO",
      "Local and international SEO",
      "Search Console and analytics reports"
    ],
    "pricing": []
  },
  {
    "slug": "website-development",
    "title": "Website Development",
    "description": "Fast, responsive websites that look sharp on every screen and turn visitors into customers.",
    "image": "1559842135-8d5e4214ae77",
    "points": [
      "Custom design for your brand",
      "Mobile-first layouts",
      "SEO-friendly structure",
      "Admin panel for easy updates"
    ],
    "pricing": [
      {
        "title": "Landing Page Website",
        "price": "Starts From ₹3000",
        "details": "1 Page Modern Responsive Website"
      },
      {
        "title": "Dynamic Website",
        "price": "Starts From ₹6000",
        "details": "Database + Admin Panel + Dynamic Features"
      },
      {
        "title": "E-Commerce Website",
        "price": "Starts From ₹12000",
        "details": "Products, Payment Gateway & Admin Dashboard"
      },
      {
        "title": "Custom ERP / Software",
        "price": "Custom Pricing",
        "details": "Based on Business Workflow & Requirements"
      }
    ]
  },
  {
    "slug": "web-app-development",
    "title": "Web App Development",
    "description": "Secure browser-based apps with dashboards, logins and workflows built around your team.",
    "image": "1526628953301-3e589a6a8b74",
    "points": [
      "User logins and roles",
      "Dashboards and reports",
      "REST APIs",
      "Cloud deployment"
    ],
    "pricing": []
  },
  {
    "slug": "app-development",
    "title": "Mobile App Development",
    "description": "Android and iOS apps with smooth performance and an interface people enjoy using.",
    "image": "1758770478125-4850521fd941",
    "points": [
      "Android and iOS",
      "React Native and Flutter",
      "Push notifications and backend",
      "Play Store and App Store launch"
    ],
    "pricing": [
      {
        "title": "MVP Mobile App",
        "price": "Starts From ₹8000",
        "details": "Basic app features, onboarding, and analytics integration."
      },
      {
        "title": "Business App",
        "price": "Starts From ₹15000",
        "details": "User accounts, payments, notifications, and admin dashboard."
      },
      {
        "title": "Enterprise App",
        "price": "Starts From ₹25000",
        "details": "Advanced workflows, cloud sync, and multi-platform architecture."
      },
      {
        "title": "Custom App Solution",
        "price": "Custom Pricing",
        "details": "Tailored mobile app built around your exact business requirements."
      }
    ]
  },
  {
    "slug": "custom-software",
    "title": "Custom Software",
    "description": "Software shaped to the way your business works, not the other way round.",
    "image": "1509966756634-9c23dd6e6815",
    "points": [
      "Requirement study",
      "Workflow automation",
      "Data migration",
      "Training and support"
    ],
    "pricing": []
  },
  {
    "slug": "erp-solutions",
    "title": "ERP Solutions",
    "description": "Sales, purchase, stock and accounts connected in one system.",
    "image": "1460925895917-afdab827c52f",
    "points": [
      "Sales and purchase",
      "Inventory and stock",
      "Accounts and reports",
      "Role-based access"
    ],
    "pricing": []
  },
  {
    "slug": "crm-systems",
    "title": "CRM Systems",
    "description": "Track every lead, follow-up and customer conversation in one place.",
    "image": "1677078610072-7f11ebc4d4d7",
    "points": [
      "Lead pipeline",
      "Follow-up reminders",
      "Customer history",
      "Sales reports"
    ],
    "pricing": []
  },
  {
    "slug": "payroll-attendance",
    "title": "Payroll & Attendance",
    "description": "Attendance, leave and salary processing that is simple and accurate.",
    "image": "1707779491435-000c45820db2",
    "points": [
      "Attendance capture",
      "Leave management",
      "Salary calculation",
      "Payslips and reports"
    ],
    "pricing": []
  },
  {
    "slug": "billing-invoicing",
    "title": "Billing & Invoicing",
    "description": "Quotations, invoices and payment tracking with clear reports.",
    "image": "1761914410572-02614b575847",
    "points": [
      "Quotations and invoices",
      "Tax-ready billing",
      "Payment tracking",
      "Sales reports"
    ],
    "pricing": []
  },
  {
    "slug": "ecommerce-development",
    "title": "E-Commerce Development",
    "description": "Online stores with product catalogs, carts and secure payments.",
    "image": "1758524943857-de2839355a93",
    "points": [
      "Product catalog",
      "Cart and checkout",
      "Payment gateway",
      "Order dashboard"
    ],
    "pricing": []
  },
  {
    "slug": "saas-development",
    "title": "SaaS Product Development",
    "description": "Subscription software built from first version to launch.",
    "image": "1451187580459-43490279c0fa",
    "points": [
      "MVP planning",
      "Multi-tenant accounts",
      "Subscription payments",
      "Scalable hosting"
    ],
    "pricing": []
  },
  {
    "slug": "admin-dashboards",
    "title": "Admin Panels & Dashboards",
    "description": "Manage orders, users and reports from one clear screen.",
    "image": "1461749280684-dccba630e2f6",
    "points": [
      "Order and user management",
      "Charts and reports",
      "Export to Excel and PDF",
      "Permissions"
    ],
    "pricing": []
  },
  {
    "slug": "ui-ux-design",
    "title": "UI/UX Design",
    "description": "Wireframes and interfaces designed to be clear, modern and easy to use.",
    "image": "1581291519195-ef11498d1cf2",
    "points": [
      "User flows",
      "Wireframes",
      "Clickable prototypes",
      "Design system"
    ],
    "pricing": []
  },
  {
    "slug": "logo-design",
    "title": "Logo & Brand Design",
    "description": "Memorable logos and brand identity that match who you are.",
    "image": "1559028009-e2f915dc68ae",
    "points": [
      "Logo concepts",
      "Colour and font guide",
      "Print and digital files",
      "Social media kit"
    ],
    "pricing": []
  },
  {
    "slug": "digital-marketing",
    "title": "Digital Marketing",
    "description": "Social media and ad campaigns that grow your online presence.",
    "image": "1516321318423-f06f85e504b3",
    "points": [
      "Social media marketing",
      "Google and Meta ads",
      "Content and email",
      "Monthly reporting"
    ],
    "pricing": []
  },
  {
    "slug": "api-integration",
    "title": "API Integration",
    "description": "Connect payment gateways, SMS, WhatsApp and third-party tools to your system.",
    "image": "1503252947848-7338d3f92f31",
    "points": [
      "Payment gateways",
      "SMS and WhatsApp",
      "Third-party services",
      "Custom APIs"
    ],
    "pricing": []
  },
  {
    "slug": "automation-chatbots",
    "title": "AI Chatbots & Automation",
    "description": "Automate enquiries, reminders and repeat tasks.",
    "image": "1515879218367-8466d910aaa4",
    "points": [
      "Website chatbots",
      "WhatsApp auto replies",
      "Task automation",
      "Lead capture"
    ],
    "pricing": []
  },
  {
    "slug": "cloud-hosting",
    "title": "Cloud Hosting & Deployment",
    "description": "Domain, hosting, deployment and backups set up and managed for you.",
    "image": "1484557052118-f32bd25b45b5",
    "points": [
      "Domain and SSL",
      "Server setup",
      "Automated deployment",
      "Backups"
    ],
    "pricing": []
  },
  {
    "slug": "website-maintenance",
    "title": "Website Maintenance",
    "description": "Updates, fixes and performance care that keep your site running well.",
    "image": "1499673610122-01c7122c5dcb",
    "points": [
      "Content updates",
      "Bug fixes",
      "Speed checks",
      "Security updates"
    ],
    "pricing": []
  },
  {
    "slug": "software-testing",
    "title": "Software Testing",
    "description": "Careful testing across devices and browsers before anything goes live.",
    "image": "1640720157809-afe044d24879",
    "points": [
      "Functional testing",
      "Device and browser testing",
      "Performance checks",
      "Bug reports"
    ],
    "pricing": []
  }
];
