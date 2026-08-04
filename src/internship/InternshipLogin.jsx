import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Terminal, Mail, Lock, LogIn, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';

export default function InternshipLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [loggedIn, setLoggedIn] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login Submitted Data (Ready for Backend API):', formData);
    setLoggedIn(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans flex items-center justify-center">
      <SEO
        title="Intern Portal Sign In | Interface Software Academy — Infaso Academy"
        description="Sign in to your tech internship portal at Interface Software Academy (Infaso Academy), Bhubaneswar."
        keywords="intern login, infaso academy login, interface software portal login, bhubaneswar tech internship portal"
        canonicalUrl="https://infasoacademy.com/internship/login"
      />
      {/* Background Matrix/Grid Overlay matching Coming Soon page design */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#6C63FF]/15 via-purple-500/10 to-teal-400/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full mx-auto relative z-10 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 text-slate-100 text-xs font-semibold font-mono tracking-wider shadow-sm">
            <Terminal size={14} className="text-[#6C63FF] animate-pulse" />
            <span>INTERN PORTAL SIGN IN</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-950 font-heading">
            Welcome Back, <span className="text-[#6C63FF]">Intern</span>
          </h1>
          <p className="text-xs text-slate-600 font-medium">
            Sign in to access your projects, mentor assignments, and submission dashboard.
          </p>
        </div>

        {loggedIn ? (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-5">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 size={32} />
            </div>
            <h2 className="text-xl font-bold text-slate-950 font-heading">Authentication Successful!</h2>
            <p className="text-xs text-slate-600">
              Welcome back <span className="font-bold text-slate-900">{formData.email}</span>. Dashboard integration is pending backend API hookup.
            </p>
            <div className="bg-slate-950 rounded-xl p-4 text-left text-xs font-mono text-emerald-400 border border-slate-800">
              <p>✔ Session status: Active Token</p>
              <p className="text-slate-400">❯ Role: Registered Intern</p>
            </div>
            <div className="pt-2 flex flex-col gap-2">
              <Link
                to="/internship"
                className="w-full py-3 bg-slate-950 hover:bg-slate-800 text-white rounded-xl font-bold text-sm transition-all"
              >
                Go to Internship Home
              </Link>
              <button
                onClick={() => setLoggedIn(false)}
                className="w-full py-2.5 bg-slate-100 text-slate-700 rounded-xl font-semibold text-xs hover:bg-slate-200"
              >
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-5">
            
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Registered Email *
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="intern@interface-academy.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#6C63FF]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Password *
                </label>
                <a href="#" className="text-xs text-[#6C63FF] hover:underline font-semibold">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  name="password"
                  required
                  placeholder="••••••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#6C63FF]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="accent-[#6C63FF] rounded"
                />
                <span className="text-slate-600 font-medium">Keep me logged in</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-slate-950 hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl border border-slate-800 group"
            >
              <LogIn size={16} />
              <span>Sign In to Intern Portal</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="pt-3 border-t border-slate-200 text-center text-xs text-slate-600">
              Not registered yet?{' '}
              <Link to="/internship/signup" className="text-[#6C63FF] font-bold hover:underline">
                Apply for Internship Here
              </Link>
            </div>

          </form>
        )}

      </div>

      {/* Bottom Right Corner Developer Credit */}
      <div className="absolute bottom-4 right-6 z-10 text-right text-xs text-slate-500">
        <span>
          Develop solely by{' '}
          <a
            href="https://www.linkedin.com/in/subhankar-priyaranjan-rout-606a211a2"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6C63FF] hover:text-[#5b52e0] font-semibold underline underline-offset-2 transition-colors"
          >
            Subhankar Priyaranjan
          </a>
        </span>
      </div>
    </div>
  );
}
