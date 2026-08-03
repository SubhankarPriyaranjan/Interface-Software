import { useState, useEffect, useRef } from 'react';

const STATS = [
  { target: 24, suffix: '+', label: 'Years of Excellence', icon: '🏆', color: 'from-[#6C63FF] to-indigo-600' },
  { target: 20000, suffix: '+', label: 'Students Trained', icon: '👨‍🎓', color: 'from-emerald-500 to-teal-600' },
  { target: 95, suffix: '%', label: 'Placement Support', icon: '💼', color: 'from-amber-500 to-orange-600' },
];

function SingleCounter({ target, suffix, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let startTime;
    const duration = 2000;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, target]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function CounterSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="bg-slate-50/80 border border-slate-200/90 rounded-3xl p-8 text-center shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:border-[#6C63FF]/40 relative overflow-hidden group"
            >
              {/* Subtle Ambient Background Gradient */}
              <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${stat.color} opacity-10 blur-2xl group-hover:opacity-25 transition-opacity`} />

              <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-3xl mx-auto mb-4 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>

              <div className={`text-4xl sm:text-5xl font-black font-heading bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                <SingleCounter target={stat.target} suffix={stat.suffix} isVisible={isVisible} />
              </div>

              <p className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
