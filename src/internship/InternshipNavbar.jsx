import { Link } from 'react-router-dom';

export default function InternshipNavbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 py-4 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3.5 group">
          <img
            src="/Asset/interface_logo.png"
            alt="Interface Software Academy Logo"
            className="h-14 sm:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              INTERFACE
            </span>
            <span className="text-xs text-[#6C63FF] font-extrabold tracking-wider uppercase font-mono">
              Internship Portal
            </span>
          </div>
        </Link>
      </div>
    </nav>
  );
}
