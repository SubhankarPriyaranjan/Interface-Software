import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import CounterSection from '../components/CounterSection';
import StudentStories from '../components/StudentStories';
import FaqSection from '../components/FaqSection';
import PillButton from '../components/PillButton';
import { LEARNING_METHODOLOGY } from '../constants/data';
import { CheckCircle2, Award, Code, Users, ArrowRight, ShieldCheck, Terminal, GraduationCap } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Stats Counter Section */}
      <CounterSection />

      {/* Replaced Section: Training Methodology & Learning Ecosystem */}
      <section className="py-24 bg-white border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
            <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-[#6C63FF]/10 text-[#6C63FF] border border-[#6C63FF]/20 inline-block">
              ⚙️ Industry Learning Ecosystem
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 tracking-tight">
              How We Turn Students into Enterprise Developers
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Our proven 4-stage practical ecosystem ensures you build real-world software architecture rather than just watching tutorials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {LEARNING_METHODOLOGY.map((step) => (
              <div
                key={step.step}
                className="bg-slate-50 border border-slate-200 p-8 rounded-3xl space-y-4 relative group shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#6C63FF]/40"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{step.icon}</span>
                  <span className="text-2xl font-extrabold font-heading text-slate-300 group-hover:text-[#6C63FF] transition-colors">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-heading text-slate-900">
                  {step.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <PillButton to="/courses" variant="dark">
              Explore All Courses & Pricing
            </PillButton>
          </div>
        </div>
      </section>

      {/* Founder Highlight / Intro Banner */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Image Graphic */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-2xl bg-white">
                <img
                  src="/Asset/founder_image.png"
                  alt="Mr. P.K. Dixit"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="font-bold text-xl font-heading">Mr. Prasanna Kumar Dixit</p>
                  <p className="text-emerald-400 text-xs font-bold uppercase tracking-wider">Founder & Managing Director</p>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-[#6C63FF]/10 text-[#6C63FF] border border-[#6C63FF]/20 inline-block">
                ✨ Odisha's #1 Java & Tech Academy
              </span>

              <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 leading-tight">
                24+ Years of Nurturing Top Engineering Talent
              </h2>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-sans">
                Founded in 2001 by <strong className="text-slate-900 font-bold">Mr. P.K. Dixit</strong>, Interface Software Academy has trained over 10,000+ software engineers across Odisha and India. We focus on real-world hands-on coding, enterprise architecture, and career-ready skills.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                  <CheckCircle2 className="w-5 h-5 text-[#6C63FF] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-slate-900 font-bold text-sm">Industry Standard Curriculum</h4>
                    <p className="text-slate-500 text-xs mt-1">Updated continuously to reflect real enterprise requirements.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                  <CheckCircle2 className="w-5 h-5 text-[#6C63FF] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-slate-900 font-bold text-sm">Live Hands-on Projects</h4>
                    <p className="text-slate-500 text-xs mt-1">Build production applications from scratch with mentor guidance.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <PillButton to="/about" variant="dark">
                  Read Our Full Story
                </PillButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Stories / Marquee Testimonials */}
      <StudentStories />

      {/* FAQ Section */}
      <FaqSection />

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-[#6C63FF]/10 text-[#6C63FF] border border-[#6C63FF]/20 inline-block">
                📞 Get in Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900">
                Start Your Tech Career Today
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Have questions about batch timings, fees, syllabus, or placement opportunities? Fill in the form or call our counselor directly.
              </p>

              <div className="space-y-4 pt-4 text-sm text-slate-700 font-medium">
                <div className="flex items-start gap-3">
                  <span className="text-[#6C63FF] text-lg mt-0.5">📍</span>
                  <span>A/83, Saheed Nagar, Infront of DDCE (Utkal University), Bhubaneswar, Odisha — 751007</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#6C63FF] text-lg">📞</span>
                  <span>+91 674 329 8147</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#6C63FF] text-lg mt-0.5">✉️</span>
                  <div className="flex flex-col">
                    <a href="mailto:peopleoperation@infasoacademy.com" className="hover:text-[#6C63FF] transition-colors">peopleoperation@infasoacademy.com</a>
                    <a href="mailto:pk.dixit@infasoacademy.com" className="hover:text-[#6C63FF] transition-colors">pk.dixit@infasoacademy.com</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 p-8 rounded-3xl shadow-xl">
              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#6C63FF] font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 9876543210"
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#6C63FF] font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Course Interested In</label>
                  <select className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-[#6C63FF] font-medium">
                    <option>Generative AI Masterclass</option>
                    <option>Full Stack Web Development</option>
                    <option>Data Science & Machine Learning</option>
                    <option>Cybersecurity & Ethical Hacking</option>
                    <option>Cloud Computing & AWS</option>
                    <option>Mobile App Development</option>
                    <option>Core Java / Advanced Java</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Message (Optional)</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your background or inquiry..."
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#6C63FF] font-medium"
                  />
                </div>

                <div className="pt-2">
                  <PillButton onClick={() => alert('Inquiry submitted successfully! Our counselor will reach out to you shortly.')} variant="dark" className="w-full justify-center">
                    Submit Inquiry
                  </PillButton>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
