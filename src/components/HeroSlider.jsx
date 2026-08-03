import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PillButton from './PillButton';

const SLIDES = [
  {
    id: 'genai',
    tag: '🔥 Trending Technology',
    title: 'Generative AI Masterclass',
    desc: 'Build intelligent apps with LLMs, ChatGPT, Google Gemini & Stable Diffusion. The most in-demand skill of the decade — start learning today.',
    bg: '/Asset/course_genai.png',
    link: '/explore-genai',
  },
  {
    id: 'mobile',
    tag: '📱 4 Billion Users — Build for Them',
    title: 'Mobile App Development',
    desc: 'Create stunning Android & iOS apps with Kotlin, Flutter & React Native. One skill, two platforms, millions of potential users.',
    bg: '/Asset/course_mobile.png',
    link: '/explore-mobile',
  },
  {
    id: 'cloud',
    tag: '☁️ 94% of Enterprises Use Cloud',
    title: 'Cloud Computing & DevOps',
    desc: 'Master AWS, Azure & Google Cloud. Deploy scalable applications that serve millions with real enterprise DevOps pipelines.',
    bg: '/Asset/course_cloud.png',
    link: '/explore-cloud',
  },
  {
    id: 'cybersecurity',
    tag: '🛡️ 3.5 Million Unfilled Jobs',
    title: 'Cybersecurity & Ethical Hacking',
    desc: 'Protect the digital world from ever-growing threats. Penetration testing, ethical hacking, and defense strategies.',
    bg: '/Asset/course_cybersecurity.png',
    link: '/explore-cybersecurity',
  },
  {
    id: 'datascience',
    tag: '📊 #1 Job of the 21st Century',
    title: 'Data Science & Machine Learning',
    desc: 'Turn raw data into powerful decisions. Python, Machine Learning, and AI analytics driving modern business intelligence.',
    bg: '/Asset/course_datascience.png',
    link: '/explore-datascience',
  },
  {
    id: 'webdev',
    tag: '💻 Most Hired Tech Role Globally',
    title: 'Full Stack Web Development',
    desc: 'Build complete web applications from frontend to database. React, Spring Boot, Node.js — own the entire product stack.',
    bg: '/Asset/course_webdev.png',
    link: '/explore-webdev',
  },
];

const DURATION = 4500;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const touchStartX = useRef(0);

  const goTo = (index) => {
    setCurrent((index + SLIDES.length) % SLIDES.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, DURATION);
    return () => clearInterval(timer);
  }, [current]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') goTo(current - 1);
      if (e.key === 'ArrowRight') goTo(current + 1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [current]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goTo(current + 1);
      else goTo(current - 1);
    }
  };

  return (
    <section className="relative w-full h-[650px] md:h-[720px] overflow-hidden bg-slate-950 pt-20">
      {/* Slider Track */}
      <div
        className="flex h-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {SLIDES.map((slide) => (
          <div
            key={slide.id}
            onClick={(e) => {
              if (!e.target.closest('a') && !e.target.closest('button')) {
                navigate(slide.link);
              }
            }}
            className="min-w-full h-full relative flex items-center cursor-pointer select-none"
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
              style={{ backgroundImage: `url(${slide.bg})` }}
            />
            {/* Overlay Gradients */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/30 z-10" />

            {/* Slide Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-2xl space-y-6">
                <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 backdrop-blur-md">
                  {slide.tag}
                </span>

                <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white tracking-tight leading-tight">
                  {slide.title}
                </h1>

                <p className="text-lg text-slate-200 leading-relaxed font-sans">
                  {slide.desc}
                </p>

                <div className="pt-2 flex items-center gap-4">
                  <PillButton to={slide.link} variant="dark">
                    Explore Details
                  </PillButton>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Slider Controls */}
      <button
        onClick={() => goTo(current - 1)}
        aria-label="Previous Slide"
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md border border-white/10 transition-all"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={() => goTo(current + 1)}
        aria-label="Next Slide"
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md border border-white/10 transition-all"
      >
        <ChevronRight size={24} />
      </button>

      {/* Progress Line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-30">
        <div
          key={current}
          className="h-full bg-gradient-to-r from-[#6C63FF] to-emerald-400 transition-all"
          style={{
            width: '100%',
            animation: `progressTimer ${DURATION}ms linear`,
          }}
        />
      </div>

      {/* Indicator Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              current === idx ? 'w-8 bg-emerald-400' : 'w-2.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
