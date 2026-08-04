import { useState } from 'react';
import { Link } from 'react-router-dom';
import { COURSES_DATA } from '../constants/data';
import CourseCard from '../components/CourseCard';
import PillButton from '../components/PillButton';
import { Check } from 'lucide-react';
import SEO from '../components/SEO';

const MODULE_TABS = [
  { id: 'core', label: 'Module 1: Core Java' },
  { id: 'adv', label: 'Module 2: Advanced Java' },
  { id: 'ai', label: 'Module 3: Java + AI' },
  { id: 'fullstack', label: 'Module 4: Full Stack' },
];

const MODULE_CONTENT = {
  core: {
    title: 'Core Java Fundamentals',
    desc: 'Master the building blocks of Java programming — OOP concepts, memory management, collections framework, and multi-threading.',
    topics: [
      'Java Syntax, Data Types & Control Flow',
      'Object-Oriented Programming (Inheritance, Polymorphism, Abstraction, Encapsulation)',
      'Exception Handling & Custom Exceptions',
      'Java Collections Framework (List, Set, Map, Queue)',
      'Multi-threading & Concurrency Utilities',
      'File I/O, Serialization & Java Streams API',
    ],
  },
  adv: {
    title: 'Advanced Java & Web Enterprise',
    desc: 'Build enterprise backend services using Servlets, JSP, Spring Boot 3, Hibernate ORM, and RESTful APIs.',
    topics: [
      'JDBC Architecture & Database Connectivity',
      'Servlets API & JSP Dynamic Web Pages',
      'Spring Boot 3 Fundamentals & Auto-Configuration',
      'Spring Data JPA & Hibernate ORM Mapping',
      'REST API Design & Swagger/OpenAPI Documentation',
      'Spring Security 6 & JWT Token Authentication',
    ],
  },
  ai: {
    title: 'Java + Artificial Intelligence Integration',
    desc: 'Integrate LLMs, OpenAI API, Spring AI, and AI-driven automation directly into Java applications.',
    topics: [
      'Introduction to Generative AI & Prompt Engineering',
      'Spring AI Framework Integration',
      'Interfacing with OpenAI GPT-4, Google Gemini & Anthropic Claude APIs',
      'Building RAG (Retrieval-Augmented Generation) with Vector Databases',
      'AI Chatbots & Intelligent Document Processing in Java',
      'Deploying AI Microservices to Cloud Infrastructure',
    ],
  },
  fullstack: {
    title: 'Full Stack Java Application Development',
    desc: 'Combine Java Spring Boot backend with React frontend to build production-grade SaaS platforms.',
    topics: [
      'Modern Frontend Development with React.js & TypeScript',
      'State Management (Redux Toolkit / Context API)',
      'Connecting React with Spring Boot REST Backend',
      'Microservices Architecture & API Gateways',
      'Docker Containerization & Kubernetes Orchestration',
      'CI/CD Pipelines (GitHub Actions & AWS Deployment)',
    ],
  },
};

export default function Courses() {
  const [activeTab, setActiveTab] = useState('core');

  return (
    <div className="min-h-screen bg-slate-50 pt-28">
      <SEO
        title="All Software Engineering Courses & IT Training Bhubaneswar | Interface Software Academy — Infaso Academy"
        description="Explore top IT training courses in Java Fullstack, Python, DevOps, Generative AI & Cloud Computing at Interface Software Academy (Infaso Academy), Bhubaneswar, Odisha."
        keywords="software courses bhubaneswar, java fullstack training bbsr, devops course odisha, infaso academy courses, interface software academy"
        canonicalUrl="https://infasoacademy.com/courses"
      />
      {/* Header Banner */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Link to="/" className="hover:text-slate-900 transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#6C63FF]">Courses</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-slate-900">
              Course Catalog & Specializations
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Explore our industry-focused programs with transparent pricing, discounts, and real-world curricula.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Cards Grid */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES_DATA.map((course) => (
              <CourseCard
                key={course.id}
                title={course.title}
                badge={course.badge}
                desc={course.desc}
                image={course.image}
                link={course.link}
                duration={course.duration}
                mode={course.mode}
                originalPrice={course.originalPrice}
                discountPercent={course.discountPercent}
                features={course.features}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Module Tabs */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-[#6C63FF]/10 text-[#6C63FF] border border-[#6C63FF]/20">
              📚 Curriculum Overview
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900">
              What You Will Learn Step-by-Step
            </h2>
          </div>

          {/* Tabs header */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {MODULE_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 rounded-2xl text-sm font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-slate-900 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content panel */}
          <div className="bg-slate-50 border border-slate-200 p-8 rounded-3xl max-w-4xl mx-auto space-y-6 shadow-sm">
            <h3 className="text-2xl font-extrabold text-slate-900 font-heading">
              {MODULE_CONTENT[activeTab].title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {MODULE_CONTENT[activeTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {MODULE_CONTENT[activeTab].topics.map((topic, tIdx) => (
                <div key={tIdx} className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-800 font-medium shadow-xs">
                  <Check className="w-4 h-4 text-[#6C63FF] shrink-0 mt-0.5" />
                  <span>{topic}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 text-center">
              <PillButton to="/#contact" variant="dark">
                Enroll in This Module
              </PillButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
