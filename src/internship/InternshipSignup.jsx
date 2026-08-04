import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Terminal, CheckCircle2, User, Mail, Phone, Database, Github, Linkedin, ArrowRight, Sparkles, AlertCircle, FileText, Lock } from 'lucide-react';
import SEO from '../components/SEO';

export default function InternshipSignup() {
  const navigate = useNavigate();
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);

  useEffect(() => {
    const accepted = sessionStorage.getItem('acceptedInternshipTerms') === 'true';
    setHasAcceptedTerms(accepted);
  }, []);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    countryCode: '+91',
    phone: '',
    qualification: 'B.Tech / B.E.',
    passoutYear: '2025',
    track: 'java-fullstack',
    databaseChoice: 'postgresql',
    experienceLevel: 'Beginner',
    githubUrl: '',
    linkedinUrl: '',
    agreeTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const countries = [
    { code: '+91', country: 'India 🇮🇳', flag: '🇮🇳' },
  ];

  const tracks = [
    {
      id: 'java-fullstack',
      name: 'Java Full-Stack Track',
      badge: 'Popular',
      desc: 'Java 21, Spring Boot, Microservices, React, Hibernate & Database Architecture',
    },
    {
      id: 'python-fullstack',
      name: 'Python Full-Stack Track',
      badge: 'Hot',
      desc: 'Python, Django, FastAPI, Async Architecture, React & Database Engineering',
    },
    {
      id: 'devops-cicd',
      name: 'DevOps & CI/CD Track',
      badge: 'High Demand',
      desc: 'Docker, Kubernetes, Jenkins, GitHub Actions, Terraform & System Design',
    },
    {
      id: 'cloud-engineering',
      name: 'Cloud Engineering Track',
      badge: 'Enterprise',
      desc: 'AWS & Azure Multi-Cloud, Infrastructure, IAM, Serverless & DB Integration',
    },
    {
      id: 'dotnet-fullstack',
      name: '.NET Full-Stack Track',
      badge: 'Corporate',
      desc: 'C#, .NET 8 Web API, Entity Framework Core, Microservices & SQL Server',
    },
  ];

  const databases = [
    { id: 'postgresql', name: 'PostgreSQL', tag: 'Recommended for Enterprise & Cloud' },
    { id: 'mysql', name: 'MySQL', tag: 'Standard High-Performance Relational DB' },
    { id: 'sqlserver', name: 'Microsoft SQL Server', tag: 'Corporate & Enterprise Favorite' },
  ];

  // Form Validation Logic
  const validate = (values) => {
    const newErrors = {};

    // Full Name Validation
    if (!values.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    } else if (values.fullName.trim().length < 3) {
      newErrors.fullName = 'Full Name must be at least 3 characters long';
    } else if (!/^[a-zA-Z\s.]+$/.test(values.fullName)) {
      newErrors.fullName = 'Name should only contain letters and spaces';
    }

    // Email Validation
    if (!values.email.trim()) {
      newErrors.email = 'Email Address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g. name@domain.com)';
    }

    // Strict 10-Digit Mobile Number Validation for India (+91)
    const rawDigits = values.phone.replace(/\D/g, '');
    if (!rawDigits) {
      newErrors.phone = 'Mobile / WhatsApp number is required';
    } else if (rawDigits.length !== 10) {
      newErrors.phone = 'Indian mobile numbers must be exactly 10 digits';
    } else if (!/^[6-9]\d{9}$/.test(rawDigits)) {
      newErrors.phone = 'Enter a valid Indian mobile number starting with 6, 7, 8, or 9';
    }

    // Optional GitHub URL Validation
    if (values.githubUrl.trim()) {
      if (!/^https?:\/\/(www\.)?github\.com\/[a-zA-Z0-9_-]+\/?$/.test(values.githubUrl.trim())) {
        newErrors.githubUrl = 'Enter a valid GitHub URL (e.g. https://github.com/username)';
      }
    }

    // Optional LinkedIn URL Validation
    if (values.linkedinUrl.trim()) {
      if (!/^https?:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+\/?$/.test(values.linkedinUrl.trim())) {
        newErrors.linkedinUrl = 'Enter a valid LinkedIn URL (e.g. https://linkedin.com/in/username)';
      }
    }

    // Terms Agreement Validation
    if (!values.agreeTerms) {
      newErrors.agreeTerms = 'You must read & accept the official Terms & Conditions to enroll';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let updatedVal = type === 'checkbox' ? checked : value;

    // Strict restriction to max 10 numeric digits for India
    if (name === 'phone') {
      const onlyDigits = value.replace(/\D/g, '');
      updatedVal = onlyDigits.slice(0, 10);
    }

    const newFormData = {
      ...formData,
      [name]: updatedVal,
    };

    setFormData(newFormData);

    // Validate field on change if touched
    if (touched[name]) {
      const validationErrors = validate(newFormData);
      setErrors(validationErrors);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const validationErrors = validate(formData);
    setErrors(validationErrors);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mark all fields as touched
    const allTouched = {
      fullName: true,
      email: true,
      phone: true,
      githubUrl: true,
      linkedinUrl: true,
      agreeTerms: true,
    };
    setTouched(allTouched);

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log('Registration Submitted Data (Validated & Ready for Backend API):', formData);
      setSubmitted(true);
    } else {
      // Scroll to first error smoothly
      const firstErrorKey = Object.keys(validationErrors)[0];
      const element = document.getElementsByName(firstErrorKey)[0];
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      <SEO
        title="Apply for Tech Internship in Bhubaneswar (BBSR) | Interface Software Academy — Infaso Academy"
        description="Register for the #1 IT & Software Engineering Internship in Bhubaneswar, Odisha. Production projects in Java Fullstack, React, Python, DevOps & Cloud at Infaso Academy."
        keywords="apply internship bhubaneswar, best internship in bbsr, tech internship registration odisha, interface software academy signup, infaso academy internship application"
        canonicalUrl="https://infasoacademy.com/internship/signup"
      />
      {/* Background Matrix/Grid Overlay matching Coming Soon page design */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-[#6C63FF]/15 via-purple-500/10 to-teal-400/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-8">
        
        {/* Header Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-slate-100 text-xs font-semibold font-mono tracking-wider shadow-sm">
            <Terminal size={14} className="text-[#6C63FF] animate-pulse" />
            <span>INTERNSHIP ADMISSION PORTAL — COHORT 2026</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950 font-heading">
            Register for <span className="text-[#6C63FF]">Interface Tech Internship</span>
          </h1>
          <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base font-medium">
            Kickstart your software engineering career with production-level projects, 1-on-1 industry mentorship, and verified credentials.
          </p>
        </div>

        {submitted ? (
          /* Success Screen */
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl text-center space-y-6 max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 size={36} />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-950 font-heading">Registration Successfully Submitted!</h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Thank you <span className="font-bold text-slate-900">{formData.fullName}</span>! Your application for the <span className="font-bold text-[#6C63FF]">{tracks.find(t => t.id === formData.track)?.name}</span> with database choice <span className="font-bold text-slate-900 uppercase">{formData.databaseChoice}</span> has been validated.
              </p>
            </div>

            <div className="bg-slate-950 rounded-2xl p-5 text-left text-xs font-mono text-slate-300 space-y-2 border border-slate-800">
              <p className="text-emerald-400">✔ API Payload Validated: status 200</p>
              <p className="text-slate-400">❯ Applicant: {formData.email}</p>
              <p className="text-teal-400">❯ Phone: +91 {formData.phone}</p>
              <p className="text-[#6C63FF]">❯ Primary Stack: {formData.track}</p>
              <p className="text-amber-400">❯ DB Selection: {formData.databaseChoice}</p>
              <p className="text-slate-500">❯ Next step: Counseling call & onboarding link will be emailed shortly.</p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/internship"
                className="w-full sm:w-auto px-6 py-3 bg-slate-950 hover:bg-slate-800 text-white rounded-xl font-bold text-sm transition-all shadow-md"
              >
                Return to Portal Home
              </Link>
              <button
                onClick={() => setSubmitted(false)}
                className="w-full sm:w-auto px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-semibold text-sm transition-all border border-slate-300"
              >
                Edit Registration
              </button>
            </div>
          </div>
        ) : (
          /* Registration Form */
          <form onSubmit={handleSubmit} noValidate className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xl space-y-8">
            
            {/* Step 1: Personal Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-slate-900 border-b border-slate-200 pb-3">
                <div className="w-8 h-8 rounded-lg bg-[#6C63FF]/10 text-[#6C63FF] flex items-center justify-center font-bold font-mono text-sm">
                  01
                </div>
                <h2 className="text-lg font-bold font-heading">Personal & Contact Details</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User size={18} className="absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type="text"
                      name="fullName"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-slate-900 text-sm focus:outline-none transition-colors ${
                        touched.fullName && errors.fullName
                          ? 'border-red-500 bg-red-50/30 focus:ring-2 focus:ring-red-200'
                          : 'border-slate-300 focus:ring-2 focus:ring-[#6C63FF]'
                      }`}
                    />
                  </div>
                  {touched.fullName && errors.fullName && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle size={13} /> {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type="email"
                      name="email"
                      placeholder="name@domain.com"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-slate-900 text-sm focus:outline-none transition-colors ${
                        touched.email && errors.email
                          ? 'border-red-500 bg-red-50/30 focus:ring-2 focus:ring-red-200'
                          : 'border-slate-300 focus:ring-2 focus:ring-[#6C63FF]'
                      }`}
                    />
                  </div>
                  {touched.email && errors.email && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle size={13} /> {errors.email}
                    </p>
                  )}
                </div>

                {/* India Only Flag & Mobile Number Input */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Mobile / WhatsApp Number *
                  </label>
                  <div className="flex gap-2">
                    {/* Fixed India Flag & +91 Selector */}
                    <div className="relative w-28 shrink-0">
                      <select
                        name="countryCode"
                        value={formData.countryCode}
                        onChange={handleChange}
                        className="w-full px-2.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#6C63FF] bg-slate-50 cursor-pointer"
                      >
                        {countries.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.flag} {c.code}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Phone Input (Restricted strictly to 10 digits for India) */}
                    <div className="relative flex-grow">
                      <Phone size={18} className="absolute left-3.5 top-3 text-slate-400" />
                      <input
                        type="tel"
                        name="phone"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-slate-900 text-sm focus:outline-none transition-colors ${
                          touched.phone && errors.phone
                            ? 'border-red-500 bg-red-50/30 focus:ring-2 focus:ring-red-200'
                            : 'border-slate-300 focus:ring-2 focus:ring-[#6C63FF]'
                        }`}
                      />
                    </div>
                  </div>
                  {touched.phone && errors.phone && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle size={13} /> {errors.phone}
                    </p>
                  )}
                </div>

                {/* Qualification & Passout Year */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Qualification
                    </label>
                    <select
                      name="qualification"
                      value={formData.qualification}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#6C63FF] bg-white"
                    >
                      <option value="B.Tech / B.E.">B.Tech / B.E.</option>
                      <option value="BCA / MCA">BCA / MCA</option>
                      <option value="B.Sc CS / IT">B.Sc CS / IT</option>
                      <option value="Diploma Engineering">Diploma</option>
                      <option value="Other">Other Degree</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Passout Year
                    </label>
                    <select
                      name="passoutYear"
                      value={formData.passoutYear}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#6C63FF] bg-white"
                    >
                      <option value="2024">2024</option>
                      <option value="2025">2025</option>
                      <option value="2026">2026</option>
                      <option value="2027">2027</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Tech Track Selection */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2.5 text-slate-900 border-b border-slate-200 pb-3">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-600 flex items-center justify-center font-bold font-mono text-sm">
                  02
                </div>
                <div>
                  <h2 className="text-lg font-bold font-heading">Choose Your Technology Track</h2>
                  <p className="text-xs text-slate-500">Select the core stack you want to specialize in during the internship.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {tracks.map((t) => (
                  <label
                    key={t.id}
                    className={`cursor-pointer p-4 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                      formData.track === t.id
                        ? 'border-[#6C63FF] bg-[#6C63FF]/5 ring-2 ring-[#6C63FF]/20'
                        : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100/60'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="track"
                        value={t.id}
                        checked={formData.track === t.id}
                        onChange={handleChange}
                        className="mt-1 accent-[#6C63FF]"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-slate-900 text-sm">{t.name}</h3>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase font-mono bg-slate-900 text-white">
                            {t.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">{t.desc}</p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Step 3: Database Engine Preference */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2.5 text-slate-900 border-b border-slate-200 pb-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold font-mono text-sm">
                  03
                </div>
                <div>
                  <h2 className="text-lg font-bold font-heading">Database Stack Preference</h2>
                  <p className="text-xs text-slate-500">All full-stack and cloud tracks include industry-grade relational database design.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {databases.map((db) => (
                  <label
                    key={db.id}
                    className={`cursor-pointer p-3.5 rounded-2xl border transition-all text-left flex flex-col justify-between ${
                      formData.databaseChoice === db.id
                        ? 'border-amber-500 bg-amber-50/50 ring-2 ring-amber-500/20'
                        : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100/60'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="databaseChoice"
                        value={db.id}
                        checked={formData.databaseChoice === db.id}
                        onChange={handleChange}
                        className="accent-amber-600"
                      />
                      <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                        <Database size={15} className="text-amber-600" />
                        {db.name}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-2 font-mono leading-tight">{db.tag}</p>
                  </label>
                ))}
              </div>
            </div>

            {/* Step 4: Social Profiles & Portfolio */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2.5 text-slate-900 border-b border-slate-200 pb-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-600 flex items-center justify-center font-bold font-mono text-sm">
                  04
                </div>
                <h2 className="text-lg font-bold font-heading">Developer Profiles (Optional)</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    GitHub Profile Link
                  </label>
                  <div className="relative">
                    <Github size={18} className="absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type="url"
                      name="githubUrl"
                      placeholder="https://github.com/username"
                      value={formData.githubUrl}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-slate-900 text-sm focus:outline-none transition-colors ${
                        touched.githubUrl && errors.githubUrl
                          ? 'border-red-500 bg-red-50/30 focus:ring-2 focus:ring-red-200'
                          : 'border-slate-300 focus:ring-2 focus:ring-[#6C63FF]'
                      }`}
                    />
                  </div>
                  {touched.githubUrl && errors.githubUrl && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle size={13} /> {errors.githubUrl}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    LinkedIn Profile Link
                  </label>
                  <div className="relative">
                    <Linkedin size={18} className="absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type="url"
                      name="linkedinUrl"
                      placeholder="https://linkedin.com/in/username"
                      value={formData.linkedinUrl}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-slate-900 text-sm focus:outline-none transition-colors ${
                        touched.linkedinUrl && errors.linkedinUrl
                          ? 'border-red-500 bg-red-50/30 focus:ring-2 focus:ring-red-200'
                          : 'border-slate-300 focus:ring-2 focus:ring-[#6C63FF]'
                      }`}
                    />
                  </div>
                  {touched.linkedinUrl && errors.linkedinUrl && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle size={13} /> {errors.linkedinUrl}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Step 5: Terms & Conditions Verification */}
            <div className="pt-4 space-y-4 border-t border-slate-200">
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono flex items-center gap-1.5">
                    <FileText size={15} className="text-[#6C63FF]" />
                    Mandatory Policy Review:
                  </span>
                  <Link
                    to="/internship/terms"
                    className="text-xs text-[#6C63FF] hover:underline font-bold flex items-center gap-1"
                  >
                    <span>Read Full Terms & Conditions Page</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

                {!hasAcceptedTerms ? (
                  <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-amber-900 text-xs flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2">
                      <Lock size={15} className="text-amber-600 shrink-0" />
                      <span>Permission locked. You must read and accept the T&C page first.</span>
                    </span>
                    <Link
                      to="/internship/terms"
                      className="px-3 py-1.5 bg-amber-600 text-white rounded-lg font-bold hover:bg-amber-700 transition-colors shrink-0"
                    >
                      Read & Accept T&C
                    </Link>
                  </div>
                ) : (
                  <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-emerald-900 text-xs flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                    <span>Permission Granted: You have read and accepted the official 3-month tenure & non-refundable policy terms.</span>
                  </div>
                )}

                <label className="flex items-start gap-3 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    disabled={!hasAcceptedTerms}
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="mt-1 accent-[#6C63FF] rounded cursor-pointer disabled:cursor-not-allowed"
                  />
                  <span className="text-xs text-slate-700 leading-normal">
                    I confirm that I have read the <Link to="/internship/terms" className="text-[#6C63FF] font-bold underline">Official Terms & Conditions</Link> page and agree to all enrollment, 3-month tenure, fee payment, and non-refundable guidelines.
                  </span>
                </label>
                {touched.agreeTerms && errors.agreeTerms && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle size={13} /> {errors.agreeTerms}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={!hasAcceptedTerms}
                className={`w-full py-4 rounded-2xl text-base font-bold transition-all duration-300 flex items-center justify-center gap-3 shadow-xl ${
                  hasAcceptedTerms
                    ? 'bg-slate-950 hover:bg-slate-800 text-white cursor-pointer hover:shadow-2xl border border-slate-800 group'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                }`}
              >
                <Sparkles size={18} className={hasAcceptedTerms ? 'text-[#6C63FF]' : 'text-slate-400'} />
                <span>Submit Internship Registration</span>
                <ArrowRight size={18} className={hasAcceptedTerms ? 'group-hover:translate-x-1 transition-transform' : ''} />
              </button>
            </div>

          </form>
        )}

      </div>

      {/* Bottom Right Corner Developer Credit */}
      <div className="max-w-4xl mx-auto pt-6 pb-2 text-right text-xs text-slate-500 relative z-10">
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
  );
}
