import { Link } from 'react-router-dom';

export default function ExploreWebDev() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-20">
      {/* Hero Banner */}
      <section className="relative pt-24 pb-24 bg-cover bg-center overflow-hidden" style={{ backgroundImage: "url('/Asset/course_webdev.png')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-slate-900/60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-white">
          <Link to="/" className="inline-flex items-center text-xs font-semibold text-emerald-400 hover:underline mb-2">
            ← Back to Home
          </Link>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            💻 Most Hired Tech Role Globally
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-heading text-white tracking-tight">
            Full Stack Web Development
          </h1>
          <p className="text-slate-200 text-lg max-w-2xl leading-relaxed">
            Build complete web applications from frontend to database. React, Spring Boot, Node.js — own the entire product and become the developer every company wants to hire.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white border border-white/20">🎯 Beginner to Pro</span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-emerald-300 border border-white/20">💰 ₹8–35 LPA Avg Salary</span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white border border-white/20">💻 Frontend + Backend</span>
          </div>

          <div className="pt-4">
            <Link to="/courses" className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#6C63FF] to-[#5A51E6] hover:shadow-lg hover:shadow-[#6C63FF]/30 transition-all inline-block">
              View Java Full Stack Course →
            </Link>
          </div>
        </div>
      </section>

      {/* Overview Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <span className="text-xs font-semibold text-[#6C63FF] uppercase tracking-wider">💻 Why Full Stack?</span>
              <h2 className="text-3xl font-bold font-heading text-slate-900">Own the Entire Product — Frontend to Database</h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                A Full Stack Developer can build an entire web application independently — from the user interface that users see to the server logic that processes data, to the database that stores everything. This versatility makes full stack developers among the most valued and best-compensated professionals in tech.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center space-y-1 shadow-sm">
                <span className="text-3xl font-bold text-[#6C63FF]">#1</span>
                <p className="text-xs text-slate-600">Most Hired Role in IT</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center space-y-1 shadow-sm">
                <span className="text-3xl font-bold text-[#6C63FF]">1.4B</span>
                <p className="text-xs text-slate-600">Websites Worldwide</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center space-y-1 shadow-sm">
                <span className="text-3xl font-bold text-[#6C63FF]">25%</span>
                <p className="text-xs text-slate-600">Salary Premium</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center space-y-1 shadow-sm">
                <span className="text-3xl font-bold text-[#6C63FF]">500K+</span>
                <p className="text-xs text-slate-600">Active Job Openings</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
