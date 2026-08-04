import { useState } from 'react';
import HeroSlider from '../components/HeroSlider';
import CourseCard from '../components/CourseCard';
import CounterSection from '../components/CounterSection';
import StudentStories from '../components/StudentStories';
import FaqSection from '../components/FaqSection';
import PillButton from '../components/PillButton';
import { Send } from 'lucide-react';
import SEO from '../components/SEO';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: 'Generative AI Masterclass',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();

    const targetEmail = 'peopleoperation@infasoacademy.com';

    // Subject is strictly the Course Name
    const emailSubject = formData.course;

    // Professional email body layout as requested
    const emailBody = `Hi, I am ${formData.name || '[Your Name]'}

I want to access your course and want to know more about the details for "${formData.course}".

${formData.message}

Thanks & Regards,
Name: ${formData.name || '[Your Name]'}
Mobile: ${formData.phone || '[Your Mobile Number]'}`;

    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    if (isMobile) {
      // Mobile: Open native mail app using mailto protocol
      const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      window.location.href = mailtoUrl;
    } else {
      // Desktop: Open Gmail web composer directly
      const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(targetEmail)}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      window.open(gmailWebUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="space-y-0">
      <SEO
        title="Interface Software Academy — Infaso Academy | Java Fullstack, DevOps & Tech Internship Bhubaneswar"
        description="Interface Software Academy (Infaso Academy), founded by P.K. Dixit in 2001, is Bhubaneswar Odisha's premier software training institute & IT internship portal. Master Java Fullstack, Python, DevOps, Cloud Computing, and Generative AI."
        keywords="infasoacademy, infaso academy, interface software, interface software academy, interface software react, java fullstack internship bhubaneswar, devops training odisha, python fullstack course, pk dixit java academy, best internship in bbsr"
        canonicalUrl="https://infasoacademy.com/"
      />
      {/* Hero Section */}
      <HeroSlider />

      {/* Counter Statistics */}
      <CounterSection />

      {/* Student Stories */}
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
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#6C63FF] font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#6C63FF] font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Course Interested In</label>
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-[#6C63FF] font-medium cursor-pointer"
                  >
                    <option value="Generative AI Masterclass">Generative AI Masterclass</option>
                    <option value="Full Stack Web Development">Full Stack Web Development</option>
                    <option value="Data Science & Machine Learning">Data Science & Machine Learning</option>
                    <option value="Cybersecurity & Ethical Hacking">Cybersecurity & Ethical Hacking</option>
                    <option value="Cloud Computing & AWS">Cloud Computing & AWS</option>
                    <option value="Mobile App Development">Mobile App Development</option>
                    <option value="Core Java / Advanced Java">Core Java / Advanced Java</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us about your background or specific questions..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#6C63FF] font-medium"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 bg-slate-950 hover:bg-slate-800 text-white font-bold rounded-2xl text-base transition-all duration-300 flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl border border-slate-800 group cursor-pointer"
                  >
                    <span>Send Inquiry</span>
                    <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
