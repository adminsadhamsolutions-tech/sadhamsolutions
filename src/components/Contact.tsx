import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { LaserBackground } from './LaserBackground';
import { services } from '../data/services';

const PHONE = '+91 63626 76484';
const EMAIL = 'admin@sadhamsolutions.com';
const WHATSAPP = 'https://wa.me/916362676484';

const contactInfo = [
  { icon: Phone, label: 'Phone', value: PHONE, link: 'tel:+916362676484' },
  { icon: Mail, label: 'Email', value: EMAIL, link: `mailto:${EMAIL}` },
  { icon: MapPin, label: 'Address', value: 'Hosur, India. Serving clients worldwide.', link: 'https://www.google.com/maps/search/?api=1&query=Hosur' },
];

const empty = { name: '', email: '', phone: '', service: '', message: '' };
const ease = [0.22, 1, 0.36, 1] as const;
const field =
  'w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-base  text-[var(--ink)] placeholder:text-[#6f7685] transition focus:border-[#f8bd36] focus:outline-none focus:ring-4 focus:ring-[#f8bd36]/15';
const label = 'mb-2 block text-sm font-semibold text-[var(--soft)]';
const heading = "display";

export const Contact: React.FC = () => {
  const [form, setForm] = useState(empty);
  const [opened, setOpened] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setOpened(false);
  };

  // Opens WhatsApp with the enquiry filled in. The visitor presses send there.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      'New enquiry from the website',
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      `Message: ${form.message}`,
    ].join('\n');
    window.open(`${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setOpened(true);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-[var(--bg)] px-4 py-16 text-[var(--ink)] sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-20 xl:px-[5vw]"
    >
      <LaserBackground />

      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="mb-12 text-center"
        >
          <p className="inline-flex items-center gap-3 rounded-full border border-[#f8bd36]/30 bg-[var(--glass)] px-5 py-2 text-sm font-semibold tracking-[0.16em]">
            <span className="h-2 w-2 rounded-full bg-[#f8bd36]" />
            CONTACT US
          </p>
          <h2 className={`${heading} mt-6 text-4xl font-bold leading-[1.1] sm:text-4xl lg:text-5xl`}>
            Get In{' '}
            <span className="gold-text">
              Touch
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-[var(--muted)]">
            Have questions or ready to start your next project? We'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, ease }}
            className="rounded-3xl border border-[#f8bd36]/30 bg-[var(--surface)] p-5 shadow-[0_30px_80px_-40px_rgba(248,189,54,0.6)] sm:p-8"
          >
            <h3 className={`${heading} mb-6 text-2xl font-semibold text-[var(--accent)]`}>Send us a Message</h3>

            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className={label}>Full Name</label>
                <input id="c-name" name="name" type="text" autoComplete="name" required value={form.name} onChange={handleChange} placeholder="Your name" className={field} />
              </div>
              <div>
                <label htmlFor="c-phone" className={label}>Phone Number</label>
                <input id="c-phone" name="phone" type="tel" autoComplete="tel" required value={form.phone} onChange={handleChange} placeholder="Your phone number" className={field} />
              </div>
              <div>
                <label htmlFor="c-email" className={label}>Email Address</label>
                <input id="c-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" className={field} />
              </div>
              <div>
                <label htmlFor="c-service" className={label}>Service Interested In</label>
                <select id="c-service" name="service" required value={form.service} onChange={handleChange} className={`${field} `}>
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-message" className={label}>Message</label>
                <textarea id="c-message" name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Tell us about your project..." className={`${field} resize-none`} />
              </div>

              <button
                type="submit"
                className="flex h-14 items-center justify-center gap-3 bg-gradient-to-b from-[#ffc845] to-[#f3b12a] text-lg font-bold text-[#0b0d10] transition duration-300 [clip-path:polygon(14px_0,100%_0,calc(100%-14px)_100%,0_100%)] hover:brightness-110 sm:col-span-2"
              >
                <Send size={20} />
                Send on WhatsApp
              </button>

              {opened && (
                <p role="status" className="rounded-xl border border-[#f8bd36]/40 bg-[#f8bd36]/10 p-4 text-center font-semibold text-[var(--accent)] sm:col-span-2">
                  WhatsApp is opening. Press send there to reach us.
                </p>
              )}
            </form>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="flex flex-col gap-4"
          >
            {contactInfo.map(({ icon: Icon, label: title, value, link }) => (
              <a
                key={title}
                href={link}
                target={title === 'Address' ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition duration-300 hover:translate-x-2 hover:border-[#f8bd36]/60"
              >
                <span className="shrink-0 rounded-xl bg-[#f8bd36]/10 p-3 text-[var(--accent)] transition-colors group-hover:bg-[#f8bd36] group-hover:text-[#0b0d10]">
                  <Icon size={24} />
                </span>
                <span className="min-w-0">
                  <span className={`${heading} block text-lg font-semibold`}>{title}</span>
                  <span className="block break-words text-[var(--muted)]">{value}</span>
                </span>
              </a>
            ))}

            <div className="grid grid-cols-2 gap-3">
              <a href="tel:+916362676484" className="flex items-center justify-center gap-2 rounded-xl border border-[#f8bd36]/60 px-4 py-4 font-bold text-[var(--accent)] transition hover:bg-[#f8bd36]/10">
                <Phone size={18} /> Call Us
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-[#1faa53] px-4 py-4 font-bold transition hover:brightness-110">
                <MessageCircle size={18} /> WhatsApp
              </a>
            </div>

            <div className="flex-1 rounded-3xl bg-gradient-to-br from-[#ffd25e] to-[#eda71e] p-7 text-[#0b0d10]">
              <h4 className={`${heading} text-2xl font-bold`}>Available 24/7</h4>
              <p className="mt-3 text-lg font-medium">
                Our team is ready to assist you with any inquiries or project requirements. We
                typically respond within 2 hours.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};