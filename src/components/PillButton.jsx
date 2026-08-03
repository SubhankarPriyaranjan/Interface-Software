import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function PillButton({ to, href, onClick, children, className = '', variant = 'dark', target, rel }) {
  const baseClasses = `group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-sm transition-all duration-300 transform active:scale-95 shadow-md hover:shadow-xl ${className}`;

  const variants = {
    dark: 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-700/60 hover:border-slate-500 shadow-slate-900/20',
    primary: 'bg-[#6C63FF] hover:bg-[#5A51E6] text-white shadow-[#6C63FF]/25',
    emerald: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25',
    outline: 'bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 shadow-sm',
    glow: 'btn-glow text-white border border-white/20 transition-all duration-300 hover:scale-[1.03]',
  };

  const content = (
    <>
      <span>{children}</span>
      <ArrowUpRight
        size={18}
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-white"
      />
    </>
  );

  if (to) {
    return (
      <Link to={to} target={target} rel={rel} className={`${baseClasses} ${variants[variant] || variants.dark}`}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={`${baseClasses} ${variants[variant] || variants.dark}`}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`${baseClasses} ${variants[variant] || variants.dark}`}>
      {content}
    </button>
  );
}
