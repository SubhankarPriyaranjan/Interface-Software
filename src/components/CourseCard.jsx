import { Link } from 'react-router-dom';
import PillButton from './PillButton';

export default function CourseCard({ title, badge, desc, image, link, duration, mode, originalPrice, discountPercent, features }) {
  const finalPrice = originalPrice && discountPercent
    ? Math.round(originalPrice - (originalPrice * discountPercent) / 100)
    : originalPrice;

  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden flex flex-col justify-between group shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:border-[#6C63FF]/50">
      <div>
        {/* Banner Image */}
        <div className="relative h-52 overflow-hidden bg-slate-100">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {badge && (
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-extrabold bg-white/90 text-[#6C63FF] border border-slate-200 shadow-sm backdrop-blur-md">
              {badge}
            </span>
          )}
          {discountPercent && (
            <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-extrabold bg-rose-600 text-white shadow-md">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Card Body */}
        <div className="p-7 space-y-4">
          <h3 className="text-2xl font-extrabold font-heading text-slate-900 group-hover:text-[#6C63FF] transition-colors">
            {title}
          </h3>

          <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
            {desc}
          </p>

          {/* Pricing Row */}
          {originalPrice && (
            <div className="pt-2 flex items-baseline gap-3">
              <span className="text-3xl font-extrabold font-heading text-slate-900">
                ₹{finalPrice?.toLocaleString('en-IN')}
              </span>
              <span className="text-sm font-semibold text-slate-400 line-through">
                ₹{originalPrice?.toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                Save ₹{(originalPrice - finalPrice)?.toLocaleString('en-IN')}
              </span>
            </div>
          )}

          {/* Meta Info Pills */}
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600 pt-2">
            {duration && (
              <span className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200">
                ⏱️ {duration}
              </span>
            )}
            {mode && (
              <span className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200">
                📍 {mode}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Action */}
      <div className="p-7 pt-0">
        <PillButton to={link} variant="dark" className="w-full">
          Course Syllabus
        </PillButton>
      </div>
    </div>
  );
}
