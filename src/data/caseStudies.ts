// Add `need` (the client's problem) and `result` (what changed) only with real facts. Empty ones stay hidden.
export interface CaseStudy { title: string; category: string; url: string; built: string; features: string[]; need?: string; result?: string }

export const caseStudies: CaseStudy[] = [
  { title: 'Elite Swim Club HSR', category: 'Sports & Academy', url: 'https://eliteswimclubhsr.com', built: 'Swimming club portal with training programmes, timetables and online membership registration.', features: ['Web design', 'Booking portal', 'Responsive UI'] },
  { title: 'Identity Physio Care', category: 'Healthcare', url: 'https://identityphysiocare.in', built: 'Healthcare website showing therapies, doctor profiles and appointment booking.', features: ['Healthcare', 'SEO optimized', 'Fast load'] },
  { title: 'RD Swim For Life', category: 'Fitness & Aquatics', url: 'https://rdswimforlife.com', built: 'Swimming academy website with training schedules, coach profiles and lead capture.', features: ['Modern layout', 'Lead capture', 'Mobile first'] },
  { title: 'Hosur Aquatic Association', category: 'Sports Association', url: 'https://hosuraquaticassociation.com/', built: 'Association platform for event registrations, tournament tracking and announcements.', features: ['Dynamic CMS', 'Event management'] },
  { title: 'Star Trading & Co', category: 'Industrial Trading', url: 'https://startradingandco.com/', built: 'B2B product catalogue with specification sheets and wholesale enquiries.', features: ['B2B catalogue', 'Clean design'] },
  { title: 'Elora Technologies', category: 'Technology', url: 'https://eloratechnologies.com/', built: 'Corporate website presenting IT infrastructure, cloud and consulting services.', features: ['Custom UI/UX', 'Cloud ready'] },
  { title: 'Ziya Traders', category: 'Trade & Distribution', url: 'https://www.ziyatraders.com/', built: 'Wholesale portal for browsing inventory and collecting partner leads.', features: ['Wholesale catalogue', 'Trading'] },
];
