import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Terminal, Menu, X, ArrowRight, Sparkles } from 'lucide-react';

export default function InternshipNavbar() {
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

  const isSignup = location.pathname === '/internship/signup';
  const isLogin = location.pathname === '/internship/login';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 py-3.5 shadow-md'
            : 'bg-white/90 backdrop-blur-sm py-4 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Title - Matched EXACTLY with Main Navbar dimensions */}
            <Link to="/internship" className="flex items-center gap-3.5 group">
              <img
                src="/Asset/interface_logo.png"
                alt="Interface Software Academy Logo"
                className="h-14 sm:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div className="flex flex-col leading-tight border-l border-slate-200 pl-3">
                <span className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
                  INTERFACE
                </span>
                <span className="text-xs text-[#6C63FF] font-extrabold tracking-wider uppercase font-mono flex items-center gap-1">
                  <Terminal size={12} className="inline" /> Internship Portal
                </span>
              </div>
            </Link>

            {/* Action Buttons: Login / Signup */}
            <div className="hidden md:flex items-center gap-3">
              {!isLogin && (
                <Link
                  to="/internship/login"
                  className="px-5 py-2.5 text-sm font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-xl transition-all border border-slate-200"
                >
                  Sign In
                </Link>
              )}

              {!isSignup && (
                <Link
                  to="/internship/signup"
                  className="bg-slate-950 hover:bg-slate-800 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-all duration-300 flex items-center gap-2 shadow-md hover:shadow-lg border border-slate-800 group"
                >
                  <Sparkles size={15} className="text-[#6C63FF]" />
                  <span>Apply for Internship</span>
                  <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              )}
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden p-2.5 text-slate-800 hover:text-slate-950 focus:outline-none"
              aria-label="Toggle Menu"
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
        className={`fixed top-0 right-0 bottom-0 z-40 w-72 bg-white border-l border-slate-200 p-6 pt-24 transform transition-transform duration-300 ease-in-out md:hidden shadow-2xl ${
          isMobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-4">
          <Link
            to="/internship"
            onClick={() => setIsMobileOpen(false)}
            className="text-lg font-semibold py-2.5 px-4 rounded-xl text-slate-800 hover:bg-slate-100"
          >
            Portal Home
          </Link>

          <div className="pt-4 border-t border-slate-200 flex flex-col gap-3">
            {!isLogin && (
              <Link
                to="/internship/login"
                onClick={() => setIsMobileOpen(false)}
                className="w-full text-center py-2.5 rounded-xl font-semibold text-slate-800 bg-slate-100 border border-slate-200"
              >
                Sign In
              </Link>
            )}
            {!isSignup && (
              <Link
                to="/internship/signup"
                onClick={() => setIsMobileOpen(false)}
                className="w-full text-center py-2.5 rounded-xl font-bold text-white bg-slate-950 shadow-md flex items-center justify-center gap-2"
              >
                <span>Apply for Internship</span>
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
