import React from 'react';
import { Route, Routes } from 'react-router-dom';
import AnalyticsTracker from './components/common/AnalyticsTracker';
import AboutMe from './pages/aboutPage/aboutMe';
import Help from './pages/helpPage';
import LoginPage from './pages/loginPage';
import NotFoundPage from './pages/notFoundPage';
import PrivacyPage from './pages/privacyPage';
import PublicHomePage from './pages/publichomePage';
import { WebsiteFlowPage } from './pages/publicFlowPages';
import ResumePage from './pages/resumePage';
import SignUpPage from './pages/signUpPage';
import TermsPage from './pages/termsPage';

function App() {
  return (
    <div className="min-h-screen bg-[#f7f9fd] text-slate-900">
      <AnalyticsTracker />
      <Routes>
        <Route path="/" element={<PublicHomePage />} />
        <Route path="/help" element={<Help />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/portfolio" element={<WebsiteFlowPage />} />
        <Route path="/about" element={<AboutMe />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;
