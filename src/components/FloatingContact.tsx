import { Mail, MessageCircle, Phone } from 'lucide-react';

const base = 'relative grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-full shadow-lg transition-transform duration-300 hover:scale-110';

export const FloatingContact = () => (
  <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3">
    <a href="mailto:admin@sadhamsolutions.com?subject=Project%20enquiry" aria-label="Email us" title="Email us" className={`${base} btn-gold`}>
      <Mail size={24} />
    </a>
    <a href="https://wa.me/916362676484" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp" className={`${base} bg-[#1faa53] text-white`}>
      <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#1faa53]/40 [animation-duration:2.5s] motion-reduce:hidden" />
      <MessageCircle size={30} className="relative" />
      <Phone size={13} className="absolute" />
    </a>
  </div>
);
