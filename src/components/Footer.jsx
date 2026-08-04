import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/Asset/interface_logo.png"
                alt="Interface Software Logo"
                className="h-10 w-auto"
              />
              <span className="text-xl font-bold font-heading text-white">
                Interface<span className="text-[#0D9488] text-sm block font-sans font-medium">Software Academy</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Odisha's premier tech training institute since 2001. Mentored by Mr. P.K. Dixit, empowering developers with Java, Full Stack, and AI.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold font-heading text-base tracking-wide">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-[#0D9488] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#0D9488] transition-colors">About Us</Link></li>
              <li><Link to="/courses" className="hover:text-[#0D9488] transition-colors">All Courses</Link></li>
              <li><Link to="/#contact" className="hover:text-[#0D9488] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Popular Courses */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold font-heading text-base tracking-wide">Popular Courses</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/explore-genai" className="hover:text-[#0D9488] transition-colors">Generative AI</Link></li>
              <li><Link to="/explore-webdev" className="hover:text-[#0D9488] transition-colors">Full Stack Web Dev</Link></li>
              <li><Link to="/explore-datascience" className="hover:text-[#0D9488] transition-colors">Data Science</Link></li>
              <li><Link to="/explore-cybersecurity" className="hover:text-[#0D9488] transition-colors">Cybersecurity</Link></li>
              <li><Link to="/explore-cloud" className="hover:text-[#0D9488] transition-colors">Cloud Computing</Link></li>
              <li><Link to="/explore-mobile" className="hover:text-[#0D9488] transition-colors">Mobile App Dev</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold font-heading text-base tracking-wide">Contact Us</h4>
            <div className="text-sm leading-relaxed space-y-2">
              <p className="flex items-start gap-2">
                <span>📍</span>
                <span>A/83, Saheed Nagar, Infront of DDCE (Utkal University), Bhubaneswar, Odisha — 751007</span>
              </p>
              <p className="flex items-center gap-2">
                <span>📞</span>
                <span>+91 674 329 8147</span>
              </p>
              <div className="flex items-start gap-2">
                <span>✉️</span>
                <div className="flex flex-col">
                  <a href="mailto:peopleoperation@infasoacademy.com" className="hover:text-[#0D9488] transition-colors">peopleoperation@infasoacademy.com</a>
                  <a href="mailto:pk.dixit@infasoacademy.com" className="hover:text-[#0D9488] transition-colors">pk.dixit@infasoacademy.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2001–{currentYear} Interface Software Academy (Infaso Academy — infasoacademy.com). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <span className="text-slate-400">
              Develop solely by{' '}
              <a
                href="https://www.linkedin.com/in/subhankar-priyaranjan-rout-606a211a2"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0D9488] hover:text-teal-300 font-semibold underline underline-offset-2 transition-colors"
              >
                Subhankar Priyaranjan
              </a>
            </span>
            <Link to="/internship/terms" className="hover:text-slate-300 transition-colors">Privacy Policy & Terms</Link>
            <Link to="/internship" className="hover:text-slate-300 transition-colors">Tech Internship Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
