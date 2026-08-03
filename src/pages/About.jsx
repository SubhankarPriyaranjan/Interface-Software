import { Link } from 'react-router-dom';

const TIMELINE = [
  {
    year: 'December 2001',
    title: 'The Foundation',
    desc: 'Mr. P.K. Dixit founded Interface Software as a software development & training centre in Bhubaneswar, Odisha with a vision to provide world-class tech education.',
  },
  {
    year: '2005',
    title: 'Expanding Horizons',
    desc: 'Introduced advanced training programs in Java, .NET, and database technologies. Student enrollment crossed 500+ annually.',
  },
  {
    year: '2010',
    title: 'Software Development Wing',
    desc: 'Launched custom software development services — building web and mobile applications for clients across India.',
  },
  {
    year: '2018',
    title: 'Corporate Training Partnership',
    desc: 'Partnered with leading organizations for corporate training and upskilling programs. Recognized as the best app development company in Odisha.',
  },
  {
    year: '2024',
    title: 'Java + AI Revolution',
    desc: 'Launched cutting-edge Java+AI program, integrating machine learning and artificial intelligence into our curriculum for the modern developer.',
  },
  {
    year: '2025–Present',
    title: 'New Era, New Identity',
    desc: 'Rebranded as Interface Software Academy with a premium, student-first approach. 10,000+ students trained and counting.',
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 pt-28">
      {/* Header Banner */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Link to="/" className="hover:text-slate-900 transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#6C63FF]">About Us</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-slate-900">
              About Interface Software Academy
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              24+ years of transforming aspiring developers into industry-ready professionals — our story, our mission, our promise.
            </p>
          </div>
        </div>
      </section>

      {/* Story Timeline */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#6C63FF]/10 text-[#6C63FF] border border-[#6C63FF]/20">
              📖 Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900">
              A Legacy of Excellence
            </h2>
            <p className="text-slate-600 text-sm max-w-xl mx-auto">
              From a small training center to Odisha's most trusted software academy — here's how we got here.
            </p>
          </div>

          <div className="max-w-3xl mx-auto relative border-l-2 border-[#6C63FF]/30 ml-4 md:ml-auto space-y-12 pl-6 md:pl-8">
            {TIMELINE.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline Dot */}
                <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#6C63FF] border-4 border-slate-50 group-hover:scale-125 transition-transform" />

                <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-2 shadow-sm hover:border-[#6C63FF]/50 transition-colors">
                  <span className="text-xs font-bold text-[#6C63FF] tracking-wider uppercase">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 font-heading">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#6C63FF]/10 text-[#6C63FF] border border-[#6C63FF]/20">
              🎯 Our Purpose
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900">
              Mission & Vision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 space-y-4 shadow-sm">
              <div className="text-4xl">🚀</div>
              <h3 className="text-2xl font-bold text-slate-900 font-heading">Our Mission</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                To empower students with deep, practical knowledge of Java and modern software technologies. We aim to bridge the gap between academic learning and industry requirements, ensuring every student who walks through our doors leaves as a confident, job-ready professional.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 space-y-4 shadow-sm">
              <div className="text-4xl">🔭</div>
              <h3 className="text-2xl font-bold text-slate-900 font-heading">Our Vision</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                To be India's most trusted Java training institution — a place where innovation meets education. We envision a future where every aspiring developer has access to world-class mentorship and the skills to build technologies that shape tomorrow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-white">
                <img
                  src="/Asset/founder_image.png"
                  alt="Mr. P.K. Dixit"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#6C63FF]/10 text-[#6C63FF] border border-[#6C63FF]/20">
                👨‍🏫 Our Founder
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900">
                Mr. Prasanna Kumar Dixit
              </h2>
              <p className="text-[#6C63FF] font-semibold text-sm">Founder & Managing Director</p>

              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Mr. P.K. Dixit is a seasoned software engineer, educator, and entrepreneur with over 24 years of experience in software development and technology training. He founded Interface Software in December 2001 with a singular mission: to provide world-class, practical software training to students in Odisha.
                </p>
                <p>
                  Under his leadership, the academy has grown from a small training center to one of the most respected software training institutions in Eastern India. He has personally mentored thousands of students, many of whom now hold senior positions at top tech companies across India and abroad.
                </p>
              </div>

              <blockquote className="p-6 rounded-2xl bg-white border-l-4 border-[#6C63FF] italic text-slate-700 text-sm leading-relaxed shadow-sm">
                "A great developer is not someone who memorizes syntax — it's someone who can break down complex problems and build elegant solutions. That's what we teach here."
                <span className="block mt-2 not-italic font-bold text-slate-900">— Mr. P.K. Dixit</span>
              </blockquote>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
