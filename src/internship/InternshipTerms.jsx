import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Terminal, ShieldCheck, CheckCircle2, FileText, ArrowRight, AlertTriangle, Scale, Lock, DollarSign, Clock, Award, Check } from 'lucide-react';
import SEO from '../components/SEO';

export default function InternshipTerms() {
  const navigate = useNavigate();
  const [readConfirmed, setReadConfirmed] = useState(false);

  const handleAcceptAndProceed = () => {
    sessionStorage.setItem('acceptedInternshipTerms', 'true');
    navigate('/internship/signup');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      <SEO
        title="Internship Terms & Policies | Interface Software Academy — Infaso Academy"
        description="Review official rules, policies, code standards, and certification criteria for Interface Software Academy (Infaso Academy) Tech Internship Program."
        keywords="internship terms, infaso academy policy, interface software terms and conditions"
        canonicalUrl="https://infasoacademy.com/internship/terms"
      />
      {/* Background Matrix/Grid Overlay matching Coming Soon & Internship Portal design */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[750px] h-[450px] bg-gradient-to-tr from-[#6C63FF]/15 via-purple-500/10 to-teal-400/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-8">
        
        {/* Header Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-slate-100 text-xs font-semibold font-mono tracking-wider shadow-sm">
            <Terminal size={14} className="text-[#6C63FF] animate-pulse" />
            <span>LEGAL & POLICY POLICIES — INTERFACE SOFTWARE ACADEMY</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 font-heading">
            Internship <span className="text-[#6C63FF]">Terms & Conditions</span>
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base font-medium">
            Please carefully read and review all operational rules, professional conduct policies, fee structures, and certification criteria before proceeding with your registration.
          </p>
        </div>

        {/* Legal Document Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-8 text-slate-800 leading-relaxed text-sm">
          
          {/* Section 1: Professional Commitment & Work Nature */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-950 font-heading flex items-center gap-2 border-b border-slate-200 pb-2">
              <Scale size={20} className="text-[#6C63FF]" />
              1. Professional Commitment & Nature of Work
            </h2>
            <p className="text-slate-600">
              The Interface Software Academy Internship Program is a structured, production-oriented training and project execution initiative designed to transition candidates into industry-ready software engineers.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
              <li><strong>Professional Standards:</strong> Interns are expected to maintain strict professional discipline, adhere to assigned project deadlines, and follow standard code quality guidelines (clean architecture, version control practices).</li>
              <li><strong>Work Environment & Mode:</strong> Internship tasks and daily standups are conducted via remote/hybrid channels specified during onboarding. Dedicated hours must be allocated as specified by your assigned project lead.</li>
              <li><strong>Project Allocation:</strong> Interns will work on real-world simulated or production-level web applications, microservices, database architectures, or DevOps pipelines assigned by Interface Software Academy.</li>
            </ul>
          </div>

          {/* Section 2: Course Fee, Payment & Non-Refundable Policy */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-950 font-heading flex items-center gap-2 border-b border-slate-200 pb-2">
              <DollarSign size={20} className="text-amber-600" />
              2. Enrollment Fee & Non-Refundable Payment Policy
            </h2>
            <p className="text-slate-600">
              To cover specialized 1-on-1 industry mentorship, cloud server infrastructure, code evaluation tooling, and administrative expenses, candidates are required to complete payment for their selected track.
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-900 text-xs sm:text-sm space-y-2">
              <p className="font-bold flex items-center gap-1.5">
                <AlertTriangle size={16} className="text-amber-600 shrink-0" />
                MANDATORY PAYMENT & NON-REFUNDABLE TERMS:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-amber-800">
                <li>Payment of the specified course/internship fee (₹ X Amount) is mandatory prior to program commencement.</li>
                <li><strong>Strict Non-Refundable Clause:</strong> Once paid, the internship enrollment fee is 100% non-refundable under any circumstances, including voluntary withdrawal, early completion, or failure to fulfill project requirements.</li>
                <li>Fee payments cannot be transferred to another individual or deferred to future unannounced batches without express written consent.</li>
              </ul>
            </div>
          </div>

          {/* Section 3: Duration & Certificate Eligibility */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-950 font-heading flex items-center gap-2 border-b border-slate-200 pb-2">
              <Award size={20} className="text-teal-600" />
              3. Program Duration & Certificate Criteria
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              <li><strong>Minimum Mandatory Tenure:</strong> The standard internship tenure is <strong>3 Months</strong>. Full participation across all 3 months is compulsory.</li>
              <li><strong>Certificate Issuance:</strong> Upon successful completion of 3 months, submission of capstone project repositories, and clearance of final technical review by senior mentors, candidates will be awarded an official <em>Accredited Internship & Experience Certificate</em>.</li>
              <li><strong>Non-Issuance Grounds:</strong> Certificates will NOT be issued to candidates who drop out prior to completing the 3-month tenure, engage in plagiarized code submissions, or fail to achieve minimum project evaluation scores.</li>
            </ul>
          </div>

          {/* Section 4: Code Ownership, Confidentiality & Compliance */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-950 font-heading flex items-center gap-2 border-b border-slate-200 pb-2">
              <Lock size={20} className="text-purple-600" />
              4. Code Intellectual Property, Confidentiality & Compliance
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
              <li><strong>Intellectual Property:</strong> All software source code, database schemas, proprietary algorithms, and documentation developed during the internship remain the exclusive property of Interface Software Academy.</li>
              <li><strong>Confidentiality (NDA):</strong> Interns shall not leak, publicly distribute, or misuse internal credentials, proprietary project APIs, or confidential student data.</li>
              <li><strong>Termination for Misconduct:</strong> Interface Software Academy reserves the right to terminate an internship without refund or certificate issuance in cases of misconduct, breach of confidentiality, or unauthorized access.</li>
            </ul>
          </div>

          {/* Confirmation Box */}
          <div className="pt-6 border-t border-slate-200 space-y-4">
            <label className="flex items-start gap-3 cursor-pointer bg-slate-50 p-4 rounded-2xl border border-slate-200 hover:border-[#6C63FF] transition-colors">
              <input
                type="checkbox"
                checked={readConfirmed}
                onChange={(e) => setReadConfirmed(e.target.checked)}
                className="mt-1 accent-[#6C63FF] w-4 h-4 rounded cursor-pointer"
              />
              <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                I confirm that I have read, understood, and fully agree to abide by all the Terms & Conditions outlined above, including the 3-month duration, non-refundable fee policy, code confidentiality rules, and certificate criteria.
              </span>
            </label>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <Link
                to="/internship/signup"
                className="text-xs sm:text-sm text-slate-500 hover:text-slate-900 font-semibold"
              >
                ← Back to Registration
              </Link>

              <button
                onClick={handleAcceptAndProceed}
                disabled={!readConfirmed}
                className={`w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg ${
                  readConfirmed
                    ? 'bg-slate-950 hover:bg-slate-800 text-white cursor-pointer shadow-xl hover:shadow-2xl border border-slate-800'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                }`}
              >
                <CheckCircle2 size={18} className={readConfirmed ? 'text-emerald-400' : 'text-slate-400'} />
                <span>Confirm & Grant Permission to Enroll</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Right Corner Developer Credit */}
        <div className="pt-4 pb-2 text-right text-xs text-slate-500">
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
