const css = `
  @keyframes laser-sweep { 0%,100% { transform: rotate(var(--from)); opacity:.35 } 50% { transform: rotate(var(--to)); opacity:.9 } }
  @keyframes laser-shoot { 0% { transform: translateX(-100%); opacity:0 } 15%,70% { opacity:1 } 100% { transform: translateX(100vw); opacity:0 } }
  .laser-beam { animation: laser-sweep var(--time) ease-in-out infinite; }
  .laser-streak { animation: laser-shoot var(--time) linear infinite both; }
  @media (prefers-reduced-motion: reduce) { .laser-beam { animation:none; transform:rotate(var(--from)); opacity:.4 } .laser-streak { display:none } }
`;

const beams = [
  { left: '8%', from: '-48deg', to: '-18deg', time: '9s', delay: '0s' },
  { left: '8%', from: '-28deg', to: '-52deg', time: '12s', delay: '-4s' },
  { left: '92%', from: '48deg', to: '18deg', time: '10s', delay: '-2s' },
  { left: '92%', from: '26deg', to: '54deg', time: '13s', delay: '-7s' },
];
const streaks = [
  { top: '22%', time: '7s', delay: '0s' },
  { top: '58%', time: '9s', delay: '3s' },
  { top: '84%', time: '11s', delay: '5.5s' },
];

export const LaserBackground = () => (
  <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" style={{ opacity: 'var(--beam)' }}>
    <style>{css}</style>
    {beams.map((b, i) => (
      <div key={i} className="laser-beam absolute top-0 h-[900px] w-[18px] -translate-x-1/2"
        style={{ left: b.left, transformOrigin: 'top center', animationDelay: b.delay, '--from': b.from, '--to': b.to, '--time': b.time } as React.CSSProperties}>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent,rgba(248,189,54,0.24),transparent)] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#f8bd36] via-[#f8bd36]/60 to-transparent" />
      </div>
    ))}
    {streaks.map((s, i) => (
      <div key={i} className="laser-streak absolute left-0 w-full" style={{ top: s.top, animationDelay: s.delay, '--time': s.time } as React.CSSProperties}>
        <div className="h-px w-56 bg-gradient-to-r from-transparent via-[#f8bd36] to-[#e59a12] shadow-[0_0_12px_2px_rgba(248,189,54,0.55)]" />
      </div>
    ))}
  </div>
);
