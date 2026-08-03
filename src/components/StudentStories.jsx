import { STUDENT_STORIES } from '../constants/data';
import { Star } from 'lucide-react';

export default function StudentStories() {
  // Duplicate array to achieve seamless infinite continuous loop scrolling
  const marqueeItems = [...STUDENT_STORIES, ...STUDENT_STORIES];

  return (
    <section className="py-24 bg-white border-t border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center space-y-4">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-[#6C63FF]/10 text-[#6C63FF] border border-[#6C63FF]/20 inline-block">
          💬 Student Stories
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 tracking-tight">
          What Our Students Say
        </h2>
        <p className="text-slate-600 text-base max-w-2xl mx-auto leading-relaxed">
          Don't just take our word for it — hear from students who transformed their careers with us.
        </p>
      </div>

      {/* Infinite Auto-Scrolling Marquee Track */}
      <div className="relative w-full overflow-hidden group">
        {/* Gradient Fades on Left & Right Edges */}
        <div className="absolute top-0 bottom-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex gap-6 w-max animate-marquee group-hover:[animation-play-state:paused]">
          {marqueeItems.map((story, idx) => (
            <div
              key={`${story.id}-${idx}`}
              className="w-80 sm:w-96 bg-slate-50 border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-sm hover:shadow-xl hover:border-[#6C63FF]/50 transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Rating & Header */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(story.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                    {story.salary}
                  </span>
                </div>

                <p className="text-slate-700 text-sm leading-relaxed italic">
                  "{story.quote}"
                </p>
              </div>

              {/* Student Details */}
              <div className="pt-4 border-t border-slate-200 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#6C63FF]/10 border border-[#6C63FF]/20 flex items-center justify-center text-xl shrink-0">
                  {story.avatar}
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 truncate">
                    {story.name}
                  </h4>
                  <p className="text-xs text-slate-500 truncate font-medium">
                    {story.role} @ <strong className="text-[#6C63FF] font-bold">{story.company}</strong>
                  </p>
                  <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">
                    Course: {story.course}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </section>
  );
}
