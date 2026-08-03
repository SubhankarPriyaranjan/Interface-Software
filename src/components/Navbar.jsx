import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import PillButton from './PillButton';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isMobileOpen]);

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname === path) return true;
    return false;
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Courses', path: '/courses' },
    { label: 'Contact', path: '/#contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 py-3.5 shadow-md'
          : 'bg-white/90 backdrop-blur-sm py-4 border-b border-slate-100'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Bigger Brand Logo */}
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
                <span className="text-xs text-[#6C63FF] font-extrabold tracking-wider uppercase">
                  Software Academy
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.label}
                    to={link.path}
                    className={`text-base font-semibold transition-colors relative py-1 ${active
                      ? 'text-[#6C63FF]'
                      : 'text-slate-700 hover:text-slate-900'
                      }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#6C63FF] to-emerald-500 rounded-full" />
                    )}
                  </Link>
                );
              })}

              <PillButton to="/internship" variant="glow" target="_blank" rel="noopener noreferrer">
                Internship
              </PillButton>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden p-2.5 text-slate-800 hover:text-slate-950 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm md:hidden transition-opacity"
        />
      )}

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-40 w-72 bg-white border-l border-slate-200 p-6 pt-24 transform transition-transform duration-300 ease-in-out md:hidden shadow-2xl ${isMobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex flex-col gap-6">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.label}
                to={link.path}
                onClick={() => setIsMobileOpen(false)}
                className={`text-lg font-semibold py-2.5 px-4 rounded-xl transition-colors ${active
                  ? 'bg-[#6C63FF]/10 text-[#6C63FF] font-bold'
                  : 'text-slate-800 hover:bg-slate-100'
                  }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="pt-4">
            <PillButton to="/internship" variant="glow" target="_blank" rel="noopener noreferrer" className="w-full">
              Internship
            </PillButton>
          </div>
        </div>
      </div>
    </>
  );
}
