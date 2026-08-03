import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Terminal, Code, Cpu, ArrowLeft, Send, CheckCircle2, Rocket, ShieldCheck } from 'lucide-react';

export default function InternshipPage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [typedCommand, setTypedCommand] = useState('');

  const fullCommand = 'git checkout -b feature/internship-portal-v1.0';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullCommand.length) {
        setTypedCommand(fullCommand.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 70);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden flex flex-col justify-center items-center font-mono">
      {/* Background Matrix/Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#6C63FF]/15 via-purple-500/10 to-teal-400/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl w-full mx-auto relative z-10 space-y-10 text-center">
        
        {/* Top Developer Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-slate-100 text-xs sm:text-sm font-semibold shadow-lg border border-slate-800 tracking-wider">
          <Terminal size={16} className="text-[#6C63FF] animate-pulse" />
          <span>STATUS: 200 OK — BUILD IN PROGRESS</span>
        </div>

        {/* Main Coming Soon Heading in Black Developer Text */}
        <div className="space-y-4">
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tighter text-slate-950 uppercase font-mono drop-shadow-sm">
            COM<span className="text-[#6C63FF]">I</span>NG SOON
          </h1>
          <p className="text-lg sm:text-xl text-slate-700 max-w-2xl mx-auto font-sans font-medium leading-relaxed">
            We are engineering a state-of-the-art <span className="font-mono text-slate-950 font-bold bg-slate-200/80 px-2 py-0.5 rounded">Internship & Project Hub</span> for developers, engineers, and tech pioneers.
          </p>
        </div>

        {/* Interactive Simulated Code Terminal Box */}
        <div className="max-w-2xl mx-auto bg-slate-950 rounded-2xl shadow-2xl border border-slate-800 text-left overflow-hidden text-slate-200 font-mono text-xs sm:text-sm">
          {/* Terminal Top Bar */}
          <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
            </div>
            <span className="text-slate-400 text-xs flex items-center gap-1 font-sans">
              <Code size={13} /> bash — dev@interface-academy:~
            </span>
            <div className="w-12" />
          </div>

          {/* Terminal Body */}
          <div className="p-5 sm:p-6 space-y-3 font-mono">
            <div className="flex items-center gap-2 text-emerald-400">
              <span className="text-slate-500">$</span>
              <span>{typedCommand}</span>
              <span className="w-2 h-4 bg-emerald-400 animate-ping inline-block" />
            </div>

            <div className="text-slate-400 pt-2 space-y-1.5 border-t border-slate-900 text-xs sm:text-sm">
              <p className="text-purple-400">❯ Switched to branch 'feature/internship-portal-v1.0'</p>
              <p className="text-slate-400">❯ Compiling modules: [Live Projects, Mentor Support, Certificate Engine]...</p>
              <p className="text-amber-400">❯ Internship tracks: Full-Stack Web, AI/ML, Cloud & DevOps, Mobile Apps.</p>
              <p className="text-teal-400">✔ Ready status: 85% Completed.</p>
            </div>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-3xl mx-auto pt-2 font-sans">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-[#6C63FF]/10 text-[#6C63FF]">
              <Rocket size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Real Projects</h3>
              <p className="text-xs text-slate-500 mt-1">Work on live production apps with industry tools.</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-600">
              <Cpu size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">1-on-1 Mentoring</h3>
              <p className="text-xs text-slate-500 mt-1">Direct guidance from senior developers & architects.</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Verified Certificate</h3>
              <p className="text-xs text-slate-500 mt-1">Get recognized internship credentials for your resume.</p>
            </div>
          </div>
        </div>

        {/* Subscription / Get Notified Form */}
        <div className="max-w-md mx-auto pt-4 font-sans">
          {subscribed ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center justify-center gap-3 font-semibold text-sm shadow-sm">
              <CheckCircle2 size={20} className="text-emerald-600" />
              <span>You're on the VIP launch list! We'll notify you first.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-3">
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wider font-mono">
                Get Early Access Notification:
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-[#6C63FF] font-medium shadow-sm"
                />
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-3 rounded-xl text-sm transition-all duration-300 flex items-center gap-2 shadow-md hover:shadow-lg shrink-0"
                >
                  <span>Notify Me</span>
                  <Send size={16} />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Return to Home Action */}
        <div className="pt-6 font-sans">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-950 font-semibold text-sm transition-colors py-2 px-4 rounded-full border border-slate-200 hover:border-slate-300 bg-white"
          >
            <ArrowLeft size={16} />
            <span>Back to Home Page</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
