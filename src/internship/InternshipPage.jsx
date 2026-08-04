import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Terminal, Code2, Cpu, ArrowRight, CheckCircle2, Rocket, ShieldCheck, 
  Layers, Database, Cloud, GitBranch, Sparkles, Award, Users, BookOpen, ChevronRight, HelpCircle
} from 'lucide-react';

import SEO from '../components/SEO';

export default function InternshipPage() {
  const [typedCommand, setTypedCommand] = useState('');
  const [selectedTrack, setSelectedTrack] = useState('java');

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
    }, 60);
    return () => clearInterval(interval);
  }, []);

  const internshipSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name: 'Best Software & IT Internship Program in Bhubaneswar (BBSR)',
    description: 'Top software engineering internship in Bhubaneswar, Odisha by Interface Software Academy (Infaso Academy). Production-level hands-on training in Java Fullstack, React, Python, DevOps & Cloud Computing.',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Interface Software Academy (Infaso Academy)',
      url: 'https://infasoacademy.com'
    },
    educationalProgramMode: 'Hybrid / On-site / Remote',
    offers: {
      '@type': 'Offer',
      category: 'Technology Internship & Training',
      availability: 'https://schema.org/InStock',
      url: 'https://infasoacademy.com/internship'
    },
    location: {
      '@type': 'Place',
      name: 'Interface Software Academy',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'A/83, Saheed Nagar, Infront of DDCE (Utkal University)',
        addressLocality: 'Bhubaneswar',
        addressRegion: 'Odisha',
        postalCode: '751007',
        addressCountry: 'IN'
      }
    }
  };

  const tracks = [
    {
      id: 'java',
      name: 'Java Full Stack',
      badge: 'Popular',
      icon: <Code2 className="text-[#6C63FF]" />,
      desc: 'Master enterprise application development with modern Java, Spring Boot microservices, and React frontend.',
      highlights: ['Java 21 & Spring Boot 3', 'RESTful API & Hibernate ORM', 'Microservices Architecture', 'React 18 & State Management'],
      databases: ['PostgreSQL', 'MySQL', 'Microsoft SQL Server']
    },
    {
      id: 'python',
      name: 'Python Full Stack',
      badge: 'Hot Track',
      icon: <Layers className="text-emerald-500" />,
      desc: 'Build high-performance web systems and AI-integrated applications with Python, Django, FastAPI & React.',
      highlights: ['Python 3.12 & Django Framework', 'FastAPI & Async Programming', 'ORMs & System Design', 'Frontend Integration with React'],
      databases: ['PostgreSQL', 'MySQL']
    },
    {
      id: 'devops',
      name: 'DevOps & CI/CD',
      badge: 'High Demand',
      icon: <GitBranch className="text-purple-500" />,
      desc: 'Automate build pipelines, containerize applications, and manage production cloud infrastructure.',
      highlights: ['Docker Containerization', 'Kubernetes Cluster Orchestration', 'Jenkins & GitHub Actions CI/CD', 'Terraform & Infrastructure as Code'],
      databases: ['PostgreSQL', 'MySQL', 'SQL Server Integration']
    },
    {
      id: 'cloud',
      name: 'Cloud Engineering',
      badge: 'Enterprise',
      icon: <Cloud className="text-sky-500" />,
      desc: 'Design resilient, scalable cloud architecture on AWS and Azure with zero-downtime deployment strategies.',
      highlights: ['AWS Core Services & Azure Cloud', 'Serverless Computing (Lambda/Functions)', 'Cloud IAM & Security Policies', 'Cloud Relational DB Architectures'],
      databases: ['AWS RDS (PostgreSQL/MySQL)', 'Azure SQL Server']
    },
    {
      id: 'dotnet',
      name: '.NET Full Stack',
      badge: 'Corporate',
      desc: 'Develop robust corporate software suites powered by C#, .NET 8 Web APIs, and Microsoft ecosystem.',
      icon: <Cpu className="text-amber-500" />,
      highlights: ['C# & .NET 8 Web API', 'Entity Framework Core', 'Dependency Injection & Clean Architecture', 'Single Page App Frontend'],
      databases: ['Microsoft SQL Server (Primary)', 'PostgreSQL']
    }
  ];

  const faqs = [
    {
      q: 'Who is eligible for the Interface Software Academy Internship?',
      a: 'Students, fresh graduates (B.Tech, BCA, MCA, B.Sc CS/IT, Diploma), and early-stage developers seeking real industry project experience are welcome to apply.'
    },
    {
      q: 'Can I choose my database stack during registration?',
      a: 'Yes! Depending on your chosen track, you can select PostgreSQL, MySQL, or Microsoft SQL Server as your core database stack.'
    },
    {
      q: 'Will I receive an Internship Certificate & Experience Letter?',
      a: 'Yes, upon successful completion of your assigned capstone projects and mentor code reviews, you will receive a verified certificate and credential link.'
    },
    {
      q: 'Is this internship program remote or hybrid?',
      a: 'We offer flexible remote and hybrid slots with scheduled 1-on-1 live mentoring and daily standup sessions.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-24 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      <SEO
        title="Best Tech & Software Internship in Bhubaneswar (BBSR), Odisha | Interface Software Academy (Infaso Academy)"
        description="Join the top software engineering & IT internship program in Bhubaneswar, BBSR, Odisha. Master Java Fullstack, React, Python, DevOps & Cloud with hands-on live industry projects at Interface Software Academy (Infaso Academy)."
        keywords="best internship in bbsr, best internship in bhubaneswar, best tech internship in odisha, best software internship in bhubaneswar, infaso academy, infasoacademy, interface software academy, java fullstack internship bhubaneswar, devops training odisha"
        canonicalUrl="https://infasoacademy.com/internship"
        jsonLd={internshipSchema}
      />
      
      {/* Background Matrix/Grid Overlay matching Coming Soon page design */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[750px] h-[450px] bg-gradient-to-tr from-[#6C63FF]/15 via-purple-500/10 to-teal-400/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-20">
        
        {/* HERO SECTION */}
        <section className="text-center space-y-8 pt-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-slate-100 text-xs sm:text-sm font-semibold shadow-lg border border-slate-800 tracking-wider font-mono">
            <Terminal size={16} className="text-[#6C63FF] animate-pulse" />
            <span>STATUS: 200 OK — ADMISSIONS OPEN FOR 2026 COHORT</span>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-950 font-heading leading-tight">
              Build Real Production Apps. <br />
              <span className="text-[#6C63FF]">Launch Your Software Career.</span>
            </h1>
            <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed">
              Interface Software Academy’s flagship internship portal connects passionate developers with hands-on full-stack, DevOps, and cloud engineering projects mentored by tech architects.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/internship/signup"
              className="w-full sm:w-auto bg-slate-950 hover:bg-slate-800 text-white font-bold px-8 py-4 rounded-2xl text-base transition-all duration-300 flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl border border-slate-800 group"
            >
              <Sparkles size={18} className="text-[#6C63FF]" />
              <span>Apply for Internship Now</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="#tracks"
              className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-900 font-bold px-8 py-4 rounded-2xl text-base transition-all border border-slate-300 shadow-sm flex items-center justify-center gap-2"
            >
              <span>Explore Tech Tracks</span>
              <ChevronRight size={18} />
            </a>
          </div>

          {/* Developer Code Terminal Card */}
          <div className="max-w-3xl mx-auto bg-slate-950 rounded-2xl shadow-2xl border border-slate-800 text-left overflow-hidden text-slate-200 font-mono text-xs sm:text-sm mt-8">
            <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
              </div>
              <span className="text-slate-400 text-xs flex items-center gap-1">
                <Code2 size={13} /> bash — dev@interface-academy:~
              </span>
              <div className="w-12" />
            </div>

            <div className="p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400">
                <span className="text-slate-500">$</span>
                <span>{typedCommand}</span>
                <span className="w-2 h-4 bg-emerald-400 animate-ping inline-block" />
              </div>

              <div className="text-slate-400 pt-2 space-y-1.5 border-t border-slate-900 text-xs sm:text-sm">
                <p className="text-purple-400">❯ Switched to branch 'feature/internship-portal-v1.0'</p>
                <p className="text-slate-400">❯ Loading Stacks: [Java Full Stack, Python Full Stack, DevOps, Cloud, .NET]</p>
                <p className="text-amber-400">❯ Relational DB Support: SQL Server | MySQL | PostgreSQL</p>
                <p className="text-teal-400">✔ Status: Admissions Open for Student Registration.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED TECH TRACKS SECTION */}
        <section id="tracks" className="space-y-10 pt-10">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6C63FF]/10 text-[#6C63FF] text-xs font-extrabold uppercase tracking-wider font-mono">
              CURATED SPECIALIZATIONS
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 font-heading">
              Industry-Driven Technology Tracks
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
              Choose your path and build real production grade microservices, frontends, and cloud infrastructure.
            </p>
          </div>

          {/* Interactive Track Selector Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tracks.map((track) => (
              <div
                key={track.id}
                onClick={() => setSelectedTrack(track.id)}
                className={`cursor-pointer bg-white rounded-3xl p-6 border transition-all duration-300 shadow-md flex flex-col justify-between hover:shadow-xl ${
                  selectedTrack === track.id
                    ? 'border-[#6C63FF] ring-2 ring-[#6C63FF]/30 scale-[1.02]'
                    : 'border-slate-200/90 hover:border-slate-300'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-slate-100 border border-slate-200">
                      {track.icon}
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-slate-950 text-white">
                      {track.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-950 font-heading">{track.name}</h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{track.desc}</p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                      Key Syllabus Highlights:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {track.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 size={14} className="text-[#6C63FF] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 space-y-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono block mb-1">
                      Supported Relational DB Options:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {track.databases.map((db, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-mono text-slate-700 font-semibold">
                          {db}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    to="/internship/signup"
                    className="w-full py-2.5 bg-slate-950 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow"
                  >
                    <span>Register for {track.name}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROGRAM PERKS & STRUCTURE */}
        <section id="benefits" className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl border border-slate-800">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#6C63FF]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-10">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-[#6C63FF] text-xs font-mono font-bold tracking-wider uppercase">
                WHY INTERFACE ACADEMY PORTAL?
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
                Engineered for Real Career Outcomes
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Move beyond theoretical courses. Build, test, and deploy production software under guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-3">
                <div className="p-3 w-fit rounded-xl bg-[#6C63FF]/20 text-[#6C63FF]">
                  <Rocket size={24} />
                </div>
                <h3 className="font-bold text-lg text-white">Live Production Code</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Submit pull requests to real GitHub repositories with clean code & review cycles.
                </p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-3">
                <div className="p-3 w-fit rounded-xl bg-teal-500/20 text-teal-400">
                  <Users size={24} />
                </div>
                <h3 className="font-bold text-lg text-white">1-on-1 Mentorship</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Regular code reviews and architectural guidance from senior developers.
                </p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-3">
                <div className="p-3 w-fit rounded-xl bg-amber-500/20 text-amber-400">
                  <Award size={24} />
                </div>
                <h3 className="font-bold text-lg text-white">Verified Certificate</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Earn an accredited experience certificate & referral letter for your resume.
                </p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-3">
                <div className="p-3 w-fit rounded-xl bg-purple-500/20 text-purple-400">
                  <Database size={24} />
                </div>
                <h3 className="font-bold text-lg text-white">Full DB Architecture</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Gain hands-on mastery in SQL Server, MySQL, and PostgreSQL query tuning.
                </p>
              </div>
            </div>

            <div className="pt-4 text-center">
              <Link
                to="/internship/signup"
                className="inline-flex items-center gap-2 bg-[#6C63FF] hover:bg-[#5b52e0] text-white font-bold px-8 py-4 rounded-2xl text-sm transition-all shadow-lg"
              >
                <span>Register & Reserve Your Seat</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section id="faq" className="space-y-8 pt-6">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-950 font-heading">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm max-w-xl mx-auto">
              Everything you need to know about joining the Interface Software Academy Internship Portal.
            </p>
          </div>

          <div className="max-w-3xl mx-auto grid grid-cols-1 gap-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <HelpCircle size={18} className="text-[#6C63FF] shrink-0" />
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 pl-6 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 border border-slate-800 shadow-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading">
            Ready to Build Your Engineering Legacy?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Take the first step toward becoming a full-stack engineer, DevOps specialist, or cloud architect.
          </p>
          <div className="pt-2 flex justify-center">
            <Link
              to="/internship/signup"
              className="bg-white text-slate-950 hover:bg-slate-100 font-bold px-8 py-4 rounded-2xl text-base transition-all shadow-lg flex items-center gap-2"
            >
              <Sparkles size={18} className="text-[#6C63FF]" />
              <span>Register Now for Free Counseling</span>
            </Link>
          </div>
        </section>

        {/* Bottom Right Corner Developer Credit */}
        <div className="pt-6 pb-2 text-right text-xs text-slate-500">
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
    </div>
  );
}
