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
  }
];
