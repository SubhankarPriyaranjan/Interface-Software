import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import ExploreGenAI from './pages/ExploreGenAI';
import ExploreWebDev from './pages/ExploreWebDev';
import ExploreDataScience from './pages/ExploreDataScience';
import ExploreCybersecurity from './pages/ExploreCybersecurity';
import ExploreCloud from './pages/ExploreCloud';
import ExploreMobile from './pages/ExploreMobile';

import Internship from './internship/InternshipPage';
import InternshipSignup from './internship/InternshipSignup';
import InternshipLogin from './internship/InternshipLogin';
import InternshipTerms from './internship/InternshipTerms';
import InternshipNavbar from './internship/InternshipNavbar';

export default function App() {
  const location = useLocation();
  const isInternship = location.pathname.startsWith('/internship');

  return (
    <div className="flex flex-col min-h-screen bg-[#0B0F19] text-[#E2E8F0] font-sans antialiased">
      <ScrollToTop />
      {isInternship ? <InternshipNavbar /> : <Navbar />}

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/internship" element={<Internship />} />
          <Route path="/internship/signup" element={<InternshipSignup />} />
          <Route path="/internship/login" element={<InternshipLogin />} />
          <Route path="/internship/terms" element={<InternshipTerms />} />
          <Route path="/explore-genai" element={<ExploreGenAI />} />
          <Route path="/explore-webdev" element={<ExploreWebDev />} />
          <Route path="/explore-datascience" element={<ExploreDataScience />} />
          <Route path="/explore-cybersecurity" element={<ExploreCybersecurity />} />
          <Route path="/explore-cloud" element={<ExploreCloud />} />
          <Route path="/explore-mobile" element={<ExploreMobile />} />
        </Routes>
      </main>

      {!isInternship && <Footer />}
    </div>
  );
}
