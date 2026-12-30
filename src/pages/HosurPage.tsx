import { PageShell, Cards } from '../components/PageShell';
import { useSeo } from '../hooks/useSeo';

export const HosurPage = () => {
  useSeo('Website, App & ERP Development Company in Hosur | Sadham Solutions',
    'Website development, mobile apps, ERP, billing and SEO for businesses in Hosur and Krishnagiri. Call +91 63626 76484.',
    '/hosur', { '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Website, app and ERP development',
      areaServed: ['Hosur', 'Krishnagiri'], provider: { '@type': 'LocalBusiness', name: 'Sadham Solutions', telephone: '+91 63626 76484' } });
  return (
    <PageShell title="Website, App & ERP Development in" gold="Hosur"
      intro="We are based in Hosur. We build websites, mobile apps and business software for local manufacturers, clinics, schools, academies, traders and shops, and we can discuss your work by phone, WhatsApp or in a meeting.">
      <Cards items={[
        { title: 'Website Development', text: 'Business websites and online stores with enquiry and WhatsApp buttons.', to: '/services/website-development' },
        { title: 'Mobile Apps', text: 'Android and iOS apps for bookings, orders and field teams.', to: '/services/app-development' },
        { title: 'ERP Software', text: 'Stock, purchase, sales and accounts for factories and traders.', to: '/services/erp-solutions' },
        { title: 'Billing & Payroll', text: 'Invoices, attendance and salary processing.', to: '/services/billing-invoicing' },
        { title: 'Local SEO', text: 'Business Profile setup and pages that help nearby customers find you.', to: '/services/seo' },
        { title: 'Our Local Work', text: 'See our Hosur Aquatic Association platform and other projects.', to: '/case-studies' },
      ]} />
    </PageShell>
  );
};
