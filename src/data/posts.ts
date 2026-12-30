// To publish a new blog post, copy one block, change the slug and text, then add its URL to public/sitemap.xml.
export interface Post {
  slug: string; title: string; category: string; excerpt: string; date: string;
  sections: { heading: string; body: string[] }[];
}

export const posts: Post[] = [
  {
    "slug": "seo-guide-small-business",
    "title": "SEO Guide for Small Businesses",
    "category": "SEO",
    "excerpt": "A plain checklist to help customers find your business on Google.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "What SEO means",
        "body": [
          "SEO is the work of making your website easy for Google to read and useful for people who search. No one can promise a first position."
        ]
      },
      {
        "heading": "Start with local search",
        "body": [
          "Create and verify your Google Business Profile. Use the same business name, address and phone number everywhere.",
          "Ask real customers for honest reviews and reply to them."
        ]
      },
      {
        "heading": "Fix your pages",
        "body": [
          "Give each page its own clear title and description. Use one main heading per page.",
          "Write the words your customers type, such as the service and your town.",
          "Compress images and check the site on a phone."
        ]
      },
      {
        "heading": "Measure",
        "body": [
          "Add your site to Google Search Console and submit your sitemap. Check each month which searches bring visitors, then improve those pages."
        ]
      }
    ]
  },
  {
    "slug": "how-to-write-a-blog",
    "title": "How to Write a Clear Blog Post",
    "category": "Content",
    "excerpt": "A simple method for writing posts that answer real questions.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Pick one question",
        "body": [
          "Choose a question a customer actually asked you. One post should answer one question."
        ]
      },
      {
        "heading": "Use a simple shape",
        "body": [
          "Write the answer first. Then explain the steps under short headings. End with what the reader can do next."
        ]
      },
      {
        "heading": "Keep it readable",
        "body": [
          "Use short sentences and everyday words. Add your own examples and photos. Do not copy text from other sites."
        ]
      },
      {
        "heading": "Keep it fresh",
        "body": [
          "Read old posts now and then and update anything that has changed."
        ]
      }
    ]
  },
  {
    "slug": "website-or-web-app",
    "title": "Website or Web App: Which Do You Need?",
    "category": "Development",
    "excerpt": "How to choose before you spend money.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Website",
        "body": [
          "A website explains who you are and helps people contact you. It suits shops, clinics, academies and service businesses."
        ]
      },
      {
        "heading": "Web app",
        "body": [
          "A web app lets people log in and do work: book, order, track or manage records."
        ]
      },
      {
        "heading": "A simple test",
        "body": [
          "If visitors mostly read, start with a website. If they or your staff enter data every day, plan a web app."
        ]
      }
    ]
  },
  {
    "slug": "erp-guide",
    "title": "ERP Guide: When Spreadsheets Are Not Enough",
    "category": "ERP",
    "excerpt": "Signs your business is ready for one connected system.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Signs you need it",
        "body": [
          "Stock numbers do not match, the same data is typed twice, and reports take days to prepare."
        ]
      },
      {
        "heading": "Start small",
        "body": [
          "Begin with the module that hurts most, often billing or stock. Add accounts and payroll later."
        ]
      },
      {
        "heading": "Before you begin",
        "body": [
          "List your daily steps, clean your existing data and choose one person to own the project."
        ]
      }
    ]
  },
  {
    "slug": "crm-guide",
    "title": "CRM Guide: Stop Losing Leads",
    "category": "CRM",
    "excerpt": "Keep every enquiry and follow-up in one place.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "The problem",
        "body": [
          "Enquiries arrive by phone, WhatsApp and website, and some are forgotten."
        ]
      },
      {
        "heading": "What to record",
        "body": [
          "Name, contact, what they need, the next step and the date for it."
        ]
      },
      {
        "heading": "Make it a habit",
        "body": [
          "Check due follow-ups every morning. A simple system used daily beats a complex one nobody opens."
        ]
      }
    ]
  },
  {
    "slug": "local-seo-google-business-profile",
    "title": "Set Up Your Google Business Profile",
    "category": "SEO",
    "excerpt": "Show up when nearby customers search.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Create and verify",
        "body": [
          "Claim your business on Google and complete verification. Choose the category that matches your main work.",
          "Add opening hours, phone, website and service area, and keep them correct."
        ]
      },
      {
        "heading": "Make it useful",
        "body": [
          "Upload real photos of your team, work and premises. Describe your services in plain words."
        ]
      },
      {
        "heading": "Reviews",
        "body": [
          "Ask happy customers for an honest review. Reply politely to every review, including complaints. Never buy or invent reviews."
        ]
      }
    ]
  },
  {
    "slug": "keyword-research-basics",
    "title": "Keyword Research Without Expensive Tools",
    "category": "SEO",
    "excerpt": "Find the words your customers really type.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Start with customers",
        "body": [
          "Write down the questions people ask you by phone and WhatsApp. These are real search topics."
        ]
      },
      {
        "heading": "Use free hints",
        "body": [
          "Type a topic into Google and note the suggestions and related searches. Search Console shows words that already bring visitors."
        ]
      },
      {
        "heading": "One page, one intent",
        "body": [
          "Give each service its own page. Do not make many near-identical pages for small word changes."
        ]
      }
    ]
  },
  {
    "slug": "on-page-seo-checklist",
    "title": "On-Page SEO Checklist",
    "category": "SEO",
    "excerpt": "What to check before publishing a page.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Titles and headings",
        "body": [
          "Write a unique title that says what the page offers. Use one main heading and clear subheadings."
        ]
      },
      {
        "heading": "Content",
        "body": [
          "Answer the visitor's question early. Add examples, prices or steps that only your business can give."
        ]
      },
      {
        "heading": "Links and images",
        "body": [
          "Link to related pages with descriptive words. Give images meaningful alternative text and keep file sizes small."
        ]
      }
    ]
  },
  {
    "slug": "technical-seo-basics",
    "title": "Technical SEO in Plain Words",
    "category": "SEO",
    "excerpt": "Help search engines read your site.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Access",
        "body": [
          "Make sure important pages are not blocked in robots.txt. List them in a sitemap and submit it in Search Console."
        ]
      },
      {
        "heading": "Speed and mobile",
        "body": [
          "Compress images, remove unused scripts and test on an ordinary phone."
        ]
      },
      {
        "heading": "Clean addresses",
        "body": [
          "Use short readable URLs. When you remove a page, redirect it to the closest useful page."
        ]
      }
    ]
  },
  {
    "slug": "international-seo-guide",
    "title": "SEO for Customers in Other Countries",
    "category": "SEO",
    "excerpt": "Reach buyers outside your own market.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Pick markets",
        "body": [
          "Start with one or two countries you can actually serve. Check time zones, payment and delivery."
        ]
      },
      {
        "heading": "Speak their way",
        "body": [
          "Show prices, units and examples that make sense there. Translate properly if you target another language, with a separate URL for each."
        ]
      },
      {
        "heading": "Build trust",
        "body": [
          "Show how to contact you, what you have built and how projects run remotely."
        ]
      }
    ]
  },
  {
    "slug": "search-console-guide",
    "title": "Using Google Search Console",
    "category": "SEO",
    "excerpt": "See how people find your site.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Set up",
        "body": [
          "Add your domain, verify ownership and submit your sitemap."
        ]
      },
      {
        "heading": "Read performance",
        "body": [
          "Look at searches, clicks and pages. A page seen often but rarely clicked may need a clearer title."
        ]
      },
      {
        "heading": "Fix problems",
        "body": [
          "Check the indexing report for pages Google could not add and correct the cause."
        ]
      }
    ]
  },
  {
    "slug": "plan-business-website",
    "title": "Plan a Business Website in Five Pages",
    "category": "Development",
    "excerpt": "A simple structure that works for many small firms.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "The pages",
        "body": [
          "Home, Services, About, Portfolio or Gallery, and Contact cover most needs. Add a blog when you can maintain it."
        ]
      },
      {
        "heading": "Prepare content",
        "body": [
          "Collect your logo, photos, service list and contact details before design starts."
        ]
      },
      {
        "heading": "Set one goal",
        "body": [
          "Decide what a visitor should do, such as call or send an enquiry, and make that button easy to find."
        ]
      }
    ]
  },
  {
    "slug": "landing-page-guide",
    "title": "Landing Pages That Get Enquiries",
    "category": "Development",
    "excerpt": "One page, one offer, one action.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Headline",
        "body": [
          "Say what you offer and who it is for."
        ]
      },
      {
        "heading": "Proof",
        "body": [
          "Show real work, real customer words with permission, and clear contact details."
        ]
      },
      {
        "heading": "Short form",
        "body": [
          "Ask only for what you need to reply. Test the form yourself every month."
        ]
      }
    ]
  },
  {
    "slug": "ecommerce-launch-checklist",
    "title": "Online Store Launch Checklist",
    "category": "Development",
    "excerpt": "Check these before you sell online.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Products",
        "body": [
          "Clear photos, honest descriptions, price, stock and delivery time for every item."
        ]
      },
      {
        "heading": "Trust and rules",
        "body": [
          "Publish shipping, refund and privacy policies. Check tax and payment rules that apply to you."
        ]
      },
      {
        "heading": "Test orders",
        "body": [
          "Place a real small order, cancel one and refund one before launch."
        ]
      }
    ]
  },
  {
    "slug": "mobile-app-planning",
    "title": "Before You Build a Mobile App",
    "category": "Apps",
    "excerpt": "Questions that save time and money.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Is an app needed",
        "body": [
          "If people use it rarely, a mobile-friendly website may be enough."
        ]
      },
      {
        "heading": "Start with an MVP",
        "body": [
          "List every feature, then keep only those needed for the first real users."
        ]
      },
      {
        "heading": "Plan the running cost",
        "body": [
          "Budget for hosting, store accounts, updates and support, not just the build."
        ]
      }
    ]
  },
  {
    "slug": "android-ios-cross-platform",
    "title": "Android, iOS or Cross-Platform?",
    "category": "Apps",
    "excerpt": "Choose the right way to build your app.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Know your users",
        "body": [
          "Find out which phones your customers use."
        ]
      },
      {
        "heading": "Cross-platform",
        "body": [
          "One codebase with React Native or Flutter can serve both and suits many business apps."
        ]
      },
      {
        "heading": "Native",
        "body": [
          "Consider it when the app depends heavily on device features or demanding graphics."
        ]
      }
    ]
  },
  {
    "slug": "publish-app-stores",
    "title": "Publishing to Play Store and App Store",
    "category": "Apps",
    "excerpt": "What the stores ask for.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Accounts",
        "body": [
          "Register developer accounts in your own business name so you keep control."
        ]
      },
      {
        "heading": "Listing",
        "body": [
          "Prepare an icon, screenshots, description and a privacy policy page."
        ]
      },
      {
        "heading": "Review",
        "body": [
          "Allow time for review and fix any reason given for rejection. Check current store rules before submitting."
        ]
      }
    ]
  },
  {
    "slug": "billing-software-guide",
    "title": "Choosing Billing Software",
    "category": "ERP",
    "excerpt": "Faster invoices and fewer mistakes.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Core needs",
        "body": [
          "Quotations, invoices, tax fields, payment status and customer history."
        ]
      },
      {
        "heading": "Tax",
        "body": [
          "Confirm with your accountant which invoice and filing rules apply to you."
        ]
      },
      {
        "heading": "Your data",
        "body": [
          "Make sure you can export records and that backups run automatically."
        ]
      }
    ]
  },
  {
    "slug": "inventory-management-guide",
    "title": "Stock Control for Small Businesses",
    "category": "ERP",
    "excerpt": "Know what you have and what to reorder.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "One list",
        "body": [
          "Give every item a unique code and unit."
        ]
      },
      {
        "heading": "Record movement",
        "body": [
          "Enter purchases, sales, returns and damage when they happen."
        ]
      },
      {
        "heading": "Count and compare",
        "body": [
          "Count a few items each week and investigate differences. Set a reorder level for fast sellers."
        ]
      }
    ]
  },
  {
    "slug": "payroll-attendance-guide",
    "title": "Attendance and Payroll Without the Stress",
    "category": "ERP",
    "excerpt": "Cleaner salary processing each month.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Write the rules",
        "body": [
          "Define shifts, leave, overtime and late marks before using software."
        ]
      },
      {
        "heading": "Connect the data",
        "body": [
          "Let approved attendance feed salary calculation so nothing is typed twice."
        ]
      },
      {
        "heading": "Protect it",
        "body": [
          "Limit who can see salary data and check legal deductions with a qualified adviser."
        ]
      }
    ]
  },
  {
    "slug": "whatsapp-leads-guide",
    "title": "Turn WhatsApp Chats Into Orders",
    "category": "CRM",
    "excerpt": "Reply well and follow up.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Business profile",
        "body": [
          "Use a business account with your name, hours and website."
        ]
      },
      {
        "heading": "Quick replies",
        "body": [
          "Save answers for common questions but keep them personal."
        ]
      },
      {
        "heading": "Follow up",
        "body": [
          "Record each lead and next date. Message only people who have agreed to hear from you."
        ]
      }
    ]
  },
  {
    "slug": "social-media-plan",
    "title": "A Simple Social Media Plan",
    "category": "Marketing",
    "excerpt": "Post with purpose.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Choose platforms",
        "body": [
          "Pick one or two that your customers use."
        ]
      },
      {
        "heading": "Mix posts",
        "body": [
          "Share finished work, useful tips, behind-the-scenes moments and occasional offers."
        ]
      },
      {
        "heading": "Review monthly",
        "body": [
          "Note which posts led to messages or calls and make more like them."
        ]
      }
    ]
  },
  {
    "slug": "google-ads-basics",
    "title": "Google Ads Basics for Beginners",
    "category": "Marketing",
    "excerpt": "Spend carefully and measure.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Set a limit",
        "body": [
          "Start with a daily budget you can afford to lose while learning."
        ]
      },
      {
        "heading": "Target tightly",
        "body": [
          "Choose relevant keywords and locations, and exclude searches that do not fit."
        ]
      },
      {
        "heading": "Track results",
        "body": [
          "Measure enquiries, not only clicks. Send each ad to a matching page."
        ]
      }
    ]
  },
  {
    "slug": "logo-brand-guide",
    "title": "Build a Brand People Remember",
    "category": "Design",
    "excerpt": "Consistency matters more than decoration.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Logo",
        "body": [
          "Keep it simple enough to read when small and in one colour."
        ]
      },
      {
        "heading": "Colours and fonts",
        "body": [
          "Pick a few and use them everywhere."
        ]
      },
      {
        "heading": "Files",
        "body": [
          "Keep vector originals and confirm that you own the right to use them."
        ]
      }
    ]
  },
  {
    "slug": "ui-ux-basics",
    "title": "Design That Customers Find Easy",
    "category": "Design",
    "excerpt": "Small changes that help visitors.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Clear path",
        "body": [
          "Put the main action where people expect it and use plain button labels."
        ]
      },
      {
        "heading": "Readable",
        "body": [
          "Use good contrast, comfortable text size and short paragraphs."
        ]
      },
      {
        "heading": "Test",
        "body": [
          "Watch a few people try a task and fix where they hesitate."
        ]
      }
    ]
  },
  {
    "slug": "website-security-basics",
    "title": "Website Security Basics",
    "category": "Maintenance",
    "excerpt": "Protect your site and customers.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Access",
        "body": [
          "Use strong unique passwords and two-step login. Remove accounts no longer needed."
        ]
      },
      {
        "heading": "Updates",
        "body": [
          "Keep software and packages current and use HTTPS."
        ]
      },
      {
        "heading": "Backups",
        "body": [
          "Back up automatically and practise restoring one."
        ]
      }
    ]
  },
  {
    "slug": "website-maintenance-checklist",
    "title": "Monthly Website Maintenance Checklist",
    "category": "Maintenance",
    "excerpt": "Keep your site working.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Test",
        "body": [
          "Send a test enquiry, check phone and WhatsApp links and click the main pages."
        ]
      },
      {
        "heading": "Update",
        "body": [
          "Refresh prices, hours, projects and staff details."
        ]
      },
      {
        "heading": "Watch",
        "body": [
          "Check errors, speed, renewal dates for domain and hosting, and backups."
        ]
      }
    ]
  },
  {
    "slug": "domain-hosting-guide",
    "title": "Domains and Hosting Explained",
    "category": "Maintenance",
    "excerpt": "Own your name and keep it online.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Domain",
        "body": [
          "Register it in your business name and turn on automatic renewal."
        ]
      },
      {
        "heading": "Hosting",
        "body": [
          "Choose by reliability, support, backups and the kind of site you run."
        ]
      },
      {
        "heading": "Records",
        "body": [
          "Keep logins and renewal dates in a safe shared place."
        ]
      }
    ]
  },
  {
    "slug": "hire-web-developer",
    "title": "How to Choose a Web Developer",
    "category": "Business",
    "excerpt": "Questions to ask before you pay.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Scope",
        "body": [
          "Ask for a written list of pages, features, price, timeline and what counts as extra."
        ]
      },
      {
        "heading": "Ownership",
        "body": [
          "Confirm who owns the domain, code, design and data."
        ]
      },
      {
        "heading": "After launch",
        "body": [
          "Ask what support is included and what it costs later."
        ]
      }
    ]
  },
  {
    "slug": "api-automation-guide",
    "title": "Automate Repeat Work With APIs",
    "category": "Business",
    "excerpt": "Connect the tools you already use.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "Find repetition",
        "body": [
          "List tasks where data is copied from one place to another."
        ]
      },
      {
        "heading": "Start with one",
        "body": [
          "Automate a single clear flow such as sending a payment receipt."
        ]
      },
      {
        "heading": "Plan failures",
        "body": [
          "Keep logs and alerts so someone knows when a connection stops."
        ]
      }
    ]
  }
];
