import { Link } from 'react-router-dom';

const tags = [
  { label: 'SEO', to: '/services/seo', len: 56, delay: '0s' },
  { label: 'Websites', to: '/services/website-development', len: 96, delay: '-1.2s' },
  { label: 'Apps', to: '/services/app-development', len: 40, delay: '-2.4s' },
  { label: 'ERP', to: '/services/erp-solutions', len: 84, delay: '-0.6s' },
  { label: 'CRM', to: '/services/crm-systems', len: 52, delay: '-3s' },
];

export const HangingTags = () => (
  <div className="relative z-10 flex justify-center gap-3 px-3 sm:gap-10 lg:justify-end lg:pr-[6vw]">
    {tags.map((t) => (
      <div key={t.label} className="hang flex flex-col items-center" style={{ animationDelay: t.delay }}>
        <span aria-hidden className="w-px bg-gradient-to-b from-transparent to-[#f8bd36]" style={{ height: t.len }} />
        <Link to={t.to} className="btn-gold display rounded-lg px-3 py-2 text-xs shadow-[0_0_22px_rgba(248,189,54,0.55)] sm:px-5 sm:text-base">
          {t.label}
        </Link>
      </div>
    ))}
  </div>
);
