import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Lock, Eye, UserCheck, FileText, Mail } from 'lucide-react';
import { useDarkMode } from '../context/DarkModeContext';
import Seo from '../components/common/Seo';

const PrivacyPage = () => {
  const { darkMode } = useDarkMode();

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <Seo path="/privacy" />
      {/* Header */}
      <div className={`border-b ${darkMode ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-white'}`}>
        <div className="max-w-4xl mx-auto px-6 py-8">
          <Link to="/" className={`mb-4 inline-flex items-center gap-2 text-sm font-semibold ${darkMode ? 'text-sky-400 hover:text-sky-300' : 'text-[#087cc0] hover:text-[#056ca9]'}`}>
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className={`flex h-16 w-16 items-center justify-center rounded-lg ${darkMode ? 'bg-sky-500/20' : 'bg-sky-50'}`}>
              <Shield size={32} className="text-[#087cc0]" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Privacy Policy</h1>
              <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Last updated: December 11, 2025</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <p className={`text-lg leading-relaxed mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            At Websumes, we take your privacy seriously. This Privacy Policy explains how we collect, use, protect, and share your personal information when you use our services.
          </p>
        </div>

        {/* Data Collection */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <FileText size={24} className="text-[#087cc0]" />
            <h2 className="text-2xl font-bold">Data Collection and Usage</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              Websumes collects personal data to provide and improve our services. This includes:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Information about your interactions with our AI-powered resume builder and career tools</li>
              <li>Resume content, work history, and professional information you provide</li>
              <li>Account information including email address, username, and preferences</li>
              <li>Usage data to enhance model performance and user experience</li>
            </ul>
            <p className="mt-4">
              You can manage your data preferences at any time through your account settings. Temporary sessions and deleted content are not used for model training purposes.
            </p>
          </div>
        </section>

        {/* Data Protection */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <Lock size={24} className="text-green-500" />
            <h2 className="text-2xl font-bold">Data Protection</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              We use practical security controls to protect your data, and we’re continuing to harden our systems over time.
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Transport security (in transit):</strong> Where supported, we use HTTPS/TLS to protect data sent between your browser and our services.</li>
              <li><strong>Account security:</strong> Passwords are stored using secure hashing (we don’t store plaintext passwords).</li>
              <li><strong>Access control:</strong> We limit access to systems and data to authorized personnel and services as needed to operate the product.</li>
              <li><strong>Ongoing improvements:</strong> We are working toward stronger, more formalized controls such as encryption-at-rest across all storage layers, routine vulnerability scanning, and documented compliance processes.</li>
            </ul>
            <p className="mt-4">
              Your resume data is used to provide the features you request (for example: resume analysis, formatting, and website generation). We strive to minimize access and exposure, but no system can be guaranteed 100% secure.
            </p>
          </div>
        </section>

        {/* Data Sharing */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <Eye size={24} className="text-[#087cc0]" />
            <h2 className="text-2xl font-bold">Data Sharing</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              We value your trust and are committed to responsible data practices:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Personal data may be shared with third-party service providers who assist in business operations (e.g., cloud hosting, analytics)</li>
              <li><strong>We do not share your data for marketing purposes</strong></li>
              <li>We do not sell your personal information to third parties</li>
              <li>Data may be disclosed only when required by law or to protect user rights and safety</li>
            </ul>
            <p className="mt-4">
              All third-party partners are contractually obligated to maintain the same level of data protection and confidentiality.
            </p>
          </div>
        </section>

        {/* User Rights */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <UserCheck size={24} className="text-orange-500" />
            <h2 className="text-2xl font-bold">Your Rights</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              You have the following rights regarding your personal data:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
              <li><strong>Deletion:</strong> Request deletion of your account and associated data</li>
              <li><strong>Correction:</strong> Update or correct inaccurate personal information</li>
              <li><strong>Opt-Out:</strong> Choose not to have your data used for model training or analytics</li>
              <li><strong>Portability:</strong> Export your data in a machine-readable format</li>
            </ul>
            <p className="mt-4">
              Websumes does not actively seek personal information for AI training and does not build individual profiles based on your data without consent.
            </p>
          </div>
        </section>

        {/* Cookies and Tracking */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <Eye size={24} className="text-yellow-500" />
            <h2 className="text-2xl font-bold">Cookies and Tracking</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              We use cookies and similar technologies to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Maintain your session and keep you logged in</li>
              <li>Remember your preferences and settings</li>
              <li>Analyze site traffic and user behavior</li>
              <li>Improve our services and user experience</li>
            </ul>
            <p className="mt-4">
              You can manage your cookie preferences through your browser settings or our Cookie Settings page.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <Mail size={24} className="text-red-500" />
            <h2 className="text-2xl font-bold">Contact Us</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              If you have questions about this Privacy Policy or wish to exercise your rights, please contact us:
            </p>
            <a 
              href="mailto:websumes@gmail.com"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                darkMode
                  ? "bg-[#087cc0] hover:bg-[#056ca9] text-white"
                  : "bg-[#087cc0] hover:bg-[#056ca9] text-white"
              } shadow-lg hover:shadow-xl`}
            >
              <Mail size={18} />
              websumes@gmail.com
            </a>
          </div>
        </section>

        {/* Updates */}
        <section className={`rounded-lg shadow-sm p-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <h2 className="text-2xl font-bold mb-4">Policy Updates</h2>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any significant changes by email or through a prominent notice on our website. Your continued use of Websumes after such changes constitutes acceptance of the updated policy.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPage;

