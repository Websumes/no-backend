import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, AlertCircle, CheckCircle, XCircle, Scale, Mail, UserCheck } from 'lucide-react';
import { useDarkMode } from '../context/DarkModeContext';
import Seo from '../components/common/Seo';

const TermsPage = () => {
  const { darkMode } = useDarkMode();

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <Seo path="/terms" />
      {/* Header */}
      <div className={`border-b ${darkMode ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-white'}`}>
        <div className="max-w-4xl mx-auto px-6 py-8">
          <Link to="/" className={`mb-4 inline-flex items-center gap-2 text-sm font-semibold ${darkMode ? 'text-sky-400 hover:text-sky-300' : 'text-[#087cc0] hover:text-[#056ca9]'}`}>
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className={`flex h-16 w-16 items-center justify-center rounded-lg ${darkMode ? 'bg-sky-500/20' : 'bg-sky-50'}`}>
              <FileText size={32} className="text-[#087cc0]" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Terms of Service</h1>
              <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Last updated: December 11, 2025</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <p className={`text-lg leading-relaxed mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Welcome to Websumes! By accessing or using our services, you agree to be bound by these Terms of Service. Please read them carefully.
          </p>
        </div>

        {/* Acceptance of Terms */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle size={24} className="text-green-500" />
            <h2 className="text-2xl font-bold">Acceptance of Terms</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              By creating an account or using Websumes services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service and our Privacy Policy.
            </p>
            <p>
              If you do not agree with any part of these terms, you may not access or use our services.
            </p>
          </div>
        </section>

        {/* Account Sign-Up Agreement */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <UserCheck size={24} className="text-[#087cc0]" />
            <h2 className="text-2xl font-bold">Account Sign-Up Agreement</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              Before creating a Websumes account, you must confirm that you acknowledge the following items:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>You have read, understood, and agree to be bound by these Terms of Service</li>
              <li>You have reviewed our Privacy Policy and understand how your account and resume data may be processed</li>
              <li>You will provide a required username, a valid email address, and accurate account information</li>
              <li>You are responsible for activity under your account and for keeping your login credentials secure</li>
            </ul>
            <p className="mt-4">
              This agreement is required when signing up through the Websumes account form or through supported third-party authentication providers.
            </p>
          </div>
        </section>

        {/* Service Description */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <FileText size={24} className="text-[#087cc0]" />
            <h2 className="text-2xl font-bold">Service Description</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              Websumes provides AI-powered tools for:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Resume generation and optimization</li>
              <li>Portfolio website creation</li>
            </ul>
            <p className="mt-4">
              We reserve the right to modify, suspend, or discontinue any aspect of our services at any time, with or without notice.
            </p>
          </div>
        </section>

        {/* User Obligations */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle size={24} className="text-yellow-500" />
            <h2 className="text-2xl font-bold">User Obligations</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              As a user of Websumes, you agree to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Provide accurate and truthful information in your profile and resumes</li>
              <li>Maintain the security of your account credentials</li>
              <li>Use the services only for lawful purposes</li>
              <li>Not attempt to hack, reverse engineer, or compromise our systems</li>
              <li>Not use automated tools (bots, scrapers) without permission</li>
              <li>Not upload malicious code, viruses, or harmful content</li>
              <li>Respect the intellectual property rights of others</li>
            </ul>
          </div>
        </section>

        {/* Intellectual Property */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <Scale size={24} className="text-[#c30c0c]" />
            <h2 className="text-2xl font-bold">Intellectual Property</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              <strong>Your Content:</strong> You retain ownership of the content you create using Websumes (resumes, portfolios, etc.). By using our services, you grant us a limited license to process and store this content to provide our services.
            </p>
            <p>
              <strong>Our Content:</strong> Websumes, including its logo, design, features, and underlying technology, is protected by copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, or create derivative works without explicit permission.
            </p>
            <p>
              <strong>AI-Generated Content:</strong> Content generated by our AI tools is provided to you for your use. However, we cannot guarantee that AI-generated content is unique or error-free. You are responsible for reviewing and verifying all content before use.
            </p>
          </div>
        </section>

        {/* Payment and Subscriptions */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle size={24} className="text-green-500" />
            <h2 className="text-2xl font-bold">Payment and Subscriptions</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              Some features of Websumes may require a paid subscription:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Subscriptions are billed on a recurring basis (monthly or annually)</li>
              <li>You can cancel your subscription at any time through your account settings</li>
              <li>Refunds are provided in accordance with our refund policy</li>
              <li>We reserve the right to change pricing with 30 days notice</li>
              <li>Failed payments may result in service suspension</li>
            </ul>
          </div>
        </section>

        {/* Disclaimers */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle size={24} className="text-orange-500" />
            <h2 className="text-2xl font-bold">Disclaimers and Limitations</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              <strong>No Guarantee of Results:</strong> While Websumes provides tools to enhance your job search, we do not guarantee employment, interviews, or specific outcomes.
            </p>
            <p>
              <strong>AI Limitations:</strong> AI-generated content may contain errors, biases, or inaccuracies. You are solely responsible for reviewing and verifying all content before use.
            </p>
            <p>
              <strong>Service Availability:</strong> We strive for 99.9% uptime but cannot guarantee uninterrupted service. Maintenance, updates, or technical issues may cause temporary disruptions.
            </p>
            <p>
              <strong>Third-Party Services:</strong> We may integrate with third-party services (job boards, APIs, etc.). We are not responsible for their availability, accuracy, or policies.
            </p>
          </div>
        </section>

        {/* Limitation of Liability */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <XCircle size={24} className="text-red-500" />
            <h2 className="text-2xl font-bold">Limitation of Liability</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              To the maximum extent permitted by law, Websumes and its affiliates, officers, employees, and partners shall not be liable for:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Indirect, incidental, special, or consequential damages</li>
              <li>Loss of profits, revenue, data, or business opportunities</li>
              <li>Damages resulting from unauthorized access to your account</li>
              <li>Errors or omissions in AI-generated content</li>
              <li>Service interruptions or technical failures</li>
            </ul>
            <p className="mt-4">
              Our total liability shall not exceed the amount you paid for services in the 12 months preceding the claim.
            </p>
          </div>
        </section>

        {/* Termination */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <XCircle size={24} className="text-red-500" />
            <h2 className="text-2xl font-bold">Account Termination</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              You may delete your account at any time through your account settings. Upon termination:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Your access to services will be immediately revoked</li>
              <li>Your data will be deleted in accordance with our Privacy Policy</li>
              <li>No refunds will be provided for partial subscription periods</li>
            </ul>
            <p className="mt-4">
              We reserve the right to suspend or terminate accounts that violate these terms, without notice or refund.
            </p>
          </div>
        </section>

        {/* Governing Law */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <Scale size={24} className="text-[#087cc0]" />
            <h2 className="text-2xl font-bold">Governing Law</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              These Terms of Service shall be governed by and construed in accordance with the laws of the United States, without regard to conflict of law principles.
            </p>
            <p>
              Any disputes arising from these terms or your use of Websumes shall be resolved through binding arbitration, except where prohibited by law.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section className={`rounded-lg shadow-sm p-8 mb-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <Mail size={24} className="text-green-500" />
            <h2 className="text-2xl font-bold">Questions?</h2>
          </div>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              If you have questions about these Terms of Service, please contact us:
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

        {/* Changes to Terms */}
        <section className={`rounded-lg shadow-sm p-8 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
          <h2 className="text-2xl font-bold mb-4">Changes to Terms</h2>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <p>
              We may update these Terms of Service from time to time. Significant changes will be communicated via email or a notice on our website. Your continued use of Websumes after such changes constitutes acceptance of the updated terms.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TermsPage;

