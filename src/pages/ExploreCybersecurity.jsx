import { Link } from 'react-router-dom';

export default function ExploreCybersecurity() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-20">
      <section className="relative pt-24 pb-24 bg-cover bg-center overflow-hidden" style={{ backgroundImage: "url('/Asset/course_cybersecurity.png')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-slate-900/60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-white">
          <Link to="/" className="inline-flex items-center text-xs font-semibold text-emerald-400 hover:underline mb-2">
            ← Back to Home
          </Link>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            🛡️ 3.5 Million Unfilled Jobs Worldwide
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-heading text-white tracking-tight">
            Cybersecurity & Ethical Hacking
          </h1>
          <p className="text-slate-200 text-lg max-w-2xl leading-relaxed">
            Protect the digital world from ever-growing threats. Ethical hacking, penetration testing, and digital defense — a career with zero unemployment and explosive salary growth.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white border border-white/20">🎯 All Skill Levels</span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-emerald-300 border border-white/20">💰 ₹10–45 LPA</span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white border border-white/20">🛡️ Ethical Hacking</span>
          </div>

          <div className="pt-4">
            <Link to="/courses" className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#6C63FF] to-[#5A51E6] hover:shadow-lg hover:shadow-[#6C63FF]/30 transition-all inline-block">
              View Cybersecurity Syllabus →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
