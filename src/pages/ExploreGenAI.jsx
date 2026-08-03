import { Link } from 'react-router-dom';

export default function ExploreGenAI() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-20">
      {/* Hero Banner */}
      <section className="relative pt-24 pb-24 bg-cover bg-center overflow-hidden" style={{ backgroundImage: "url('/Asset/course_genai.png')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-slate-900/60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-white">
          <Link to="/" className="inline-flex items-center text-xs font-semibold text-emerald-400 hover:underline mb-2">
            ← Back to Home
          </Link>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            🔥 Trending Technology
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-heading text-white tracking-tight">
            Generative AI Masterclass
          </h1>
          <p className="text-slate-200 text-lg max-w-2xl leading-relaxed">
            Build intelligent apps with LLMs, ChatGPT, Google Gemini & Stable Diffusion. The most in-demand skill of the decade — and you can start learning it today.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white border border-white/20">🎯 Advanced Level</span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-emerald-300 border border-white/20">💰 ₹12–40 LPA</span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white border border-white/20">⚡ Extremely High Demand</span>
          </div>

          <div className="pt-4">
            <Link to="/courses" className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#6C63FF] to-[#5A51E6] hover:shadow-lg hover:shadow-[#6C63FF]/30 transition-all inline-block">
              View Java + AI Course Syllabus →
            </Link>
          </div>
        </div>
      </section>

      {/* Curriculum Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold font-heading text-slate-900">What You'll Learn in GenAI</h2>
            <p className="text-slate-600 text-sm max-w-xl mx-auto">Master modern AI architecture and deploy intelligent applications.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
              <span className="text-3xl">🤖</span>
              <h3 className="text-xl font-bold text-slate-900">Large Language Models (LLMs)</h3>
              <p className="text-slate-600 text-sm">Understand GPT-4, Gemini, Claude, and open-source models like Llama 3.</p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
              <span className="text-3xl">⚙️</span>
              <h3 className="text-xl font-bold text-slate-900">Prompt Engineering & LangChain</h3>
              <p className="text-slate-600 text-sm">Build chain-of-thought workflows, autonomous agents, and tool calling.</p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
              <span className="text-3xl">🗄️</span>
              <h3 className="text-xl font-bold text-slate-900">Vector DBs & RAG Architecture</h3>
              <p className="text-slate-600 text-sm">Store embeddings in Pinecone/ChromaDB and query private documents with AI.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
