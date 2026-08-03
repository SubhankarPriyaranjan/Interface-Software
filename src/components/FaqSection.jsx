import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Who can enroll in Interface Software Academy courses?',
    a: 'Our courses are designed for students from all backgrounds — B.Tech, BCA, MCA, B.Sc, non-IT graduates, and working professionals looking to upskill or switch careers to IT.',
  },
  {
    q: 'Are classes available both Online and Offline?',
    a: 'Yes! We offer live interactive online classes as well as classroom training at our Bhubaneswar center. Offline batch sizes are kept small for personalized attention.',
  },
  {
    q: 'Does Interface Software Academy provide placement assistance?',
    a: 'Absolutely. We provide 100% placement support including mock interviews, resume building, soft skills training, and direct placement drives with partner IT companies.',
  },
  {
    q: 'What makes Java + AI course different from standard Java courses?',
    a: 'Java + AI integrates machine learning, OpenAI APIs, Spring AI, and intelligent application design into full-stack Java development — preparing you for the AI-driven tech landscape.',
  },
  {
    q: 'What is the background & experience of the main trainer?',
    a: 'Mr. P.K. Dixit, founder & lead trainer, has 24+ years of industry experience in software development and training, having mentored over 10,000+ engineers since 2001.',
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  const toggleFaq = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#6C63FF]/10 text-[#6C63FF] border border-[#6C63FF]/20">
            ❓ FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-base max-w-xl mx-auto">
            Got questions? We've got answers. Here is everything you need to know before starting.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm transition-colors"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 text-base md:text-lg focus:outline-none"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#6C63FF] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-slate-600 text-sm md:text-base leading-relaxed border-t border-slate-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
