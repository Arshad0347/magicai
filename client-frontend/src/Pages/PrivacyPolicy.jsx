import React from 'react';
import { Shield, Lock, Eye, Database, Server, Globe, Cookie, Mail, MapPin, Calendar, Users, FileText, AlertCircle, CheckCircle } from 'lucide-react';

const PrivacyPolicy = () => {
  const sections = [
    {
      id: "introduction",
      title: "Introduction",
      icon: Shield,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Welcome to Magic AI ("we," "us," or "our"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our AI-powered services.
          </p>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4 border border-purple-200 dark:border-purple-800">
            <p className="text-sm text-purple-700 dark:text-purple-300">
              <strong>Last Updated:</strong> April 6, 2025
            </p>
          </div>
        </div>
      )
    },
    {
      id: "information",
      title: "Information We Collect",
      icon: Database,
      content: (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">2.1 Personal Information You Provide</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">We collect personal information that you voluntarily provide to us when you:</p>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 ml-4">
              <li>Register for an account</li>
              <li>Use our AI tools (writing articles, generating images, etc.)</li>
              <li>Subscribe to our newsletter</li>
              <li>Contact us for support</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">2.2 Information Automatically Collected</h3>
            <p className="text-gray-600 dark:text-gray-400">When you access our Services, we automatically collect certain information about your device and usage, including:</p>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 ml-4 mt-2">
              <li>IP address</li>
              <li>Browser type and version</li>
              <li>Operating system</li>
              <li>Pages you visit and features you use</li>
              <li>Time and date of access</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: "usage",
      title: "How We Use Your Information",
      icon: Eye,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400 mb-3">We use your information to:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              "Provide, operate, and maintain our AI Services",
              "Process your transactions and manage your account",
              "Generate content based on your inputs",
              "Improve and personalize your experience",
              "Communicate with you about updates and support",
              "Detect, prevent, and address technical issues",
              "Comply with legal obligations"
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">{item}</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "gdpr",
      title: "Legal Basis for Processing (GDPR)",
      icon: Globe,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400 mb-3">If you are located in the European Economic Area (EEA), we process your personal information based on the following legal grounds:</p>
          <div className="space-y-3">
            {[
              { title: "Consent", desc: "Where you have given us permission to process your data" },
              { title: "Contract Performance", desc: "Where processing is necessary to provide our Services to you" },
              { title: "Legitimate Interests", desc: "Where processing serves our legitimate business interests without overriding your rights" },
              { title: "Legal Compliance", desc: "Where we need to comply with a legal obligation" }
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2"></div>
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">{item.title}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "sharing",
      title: "Sharing Your Information",
      icon: Users,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400 mb-3">We may share your information with:</p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2 ml-4">
            <li><strong>Service Providers:</strong> Third-party vendors who help us operate our Services (hosting, payment processing, analytics)</li>
            <li><strong>Legal Authorities:</strong> When required by law or to protect our rights</li>
            <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
          </ul>
          <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <p className="text-sm text-green-700 dark:text-green-300">✓ We do not sell your personal information to third parties.</p>
          </div>
        </div>
      )
    },
    {
      id: "security",
      title: "Data Security",
      icon: Lock,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400">
            We implement appropriate technical and organizational measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.
          </p>
          <div className="mt-4 flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <Server className="w-5 h-5 text-blue-500" />
            <p className="text-sm text-blue-700 dark:text-blue-300">All data is encrypted in transit and at rest using industry-standard protocols.</p>
          </div>
        </div>
      )
    },
    {
      id: "rights",
      title: "Your Rights",
      icon: FileText,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400 mb-3">Depending on your location, you may have the following rights regarding your personal information:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "Access: Request a copy of your data",
              "Correction: Request correction of inaccurate data",
              "Deletion: Request deletion of your data",
              "Portability: Request transfer of your data",
              "Objection: Object to certain processing activities",
              "Withdraw Consent: Withdraw consent at any time"
            ].map((right, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
                <span className="text-sm text-gray-600 dark:text-gray-400">{right}</span>
              </div>
            ))}
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 text-sm">
            To exercise these rights, please contact us at <span className="text-purple-600 dark:text-purple-400">privacy@magicai.com</span>
          </p>
        </div>
      )
    },
    {
      id: "cookies",
      title: "Cookies and Tracking Technologies",
      icon: Cookie,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400 mb-3">We use cookies and similar tracking technologies to:</p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 ml-4">
            <li>Remember your preferences</li>
            <li>Understand how you use our Services</li>
            <li>Improve our Services</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400 mt-3">You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.</p>
        </div>
      )
    },
    {
      id: "children",
      title: "Children's Privacy",
      icon: Users,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400">
            Our Services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you become aware that a child has provided us with personal information, please contact us immediately.
          </p>
        </div>
      )
    },
    {
      id: "changes",
      title: "Changes to This Privacy Policy",
      icon: Calendar,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400">
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. You are advised to review this Privacy Policy periodically for any changes.
          </p>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-xl opacity-70"></div>
              <div className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gray-900/90 backdrop-blur-xl border border-purple-500/50 shadow-2xl">
                <Shield className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Privacy Policy
                </span>
              </div>
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Your Privacy Matters
            </span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We are committed to protecting your personal information and being transparent about how we handle your data.
          </p>
        </div>

        {/* Quick Navigation */}
        <div className="mb-8 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Quick Navigation</h3>
          <div className="flex flex-wrap gap-2">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="text-xs px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-purple-100 dark:hover:bg-purple-900/30 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                {section.title}
              </a>
            ))}
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-8">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <div
                key={section.id}
                id={section.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden scroll-mt-20"
              >
                <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/10 dark:to-pink-900/10">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                      {section.title}
                    </h2>
                  </div>
                </div>
                <div className="p-6">
                  {section.content}
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact Section */}
        <div className="mt-8 p-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl text-white shadow-xl">
          <div className="flex items-start gap-4">
            <Mail className="w-6 h-6 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-lg mb-2">Contact Us</h3>
              <p className="text-sm opacity-90 mb-3">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="space-y-1 text-sm">
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>privacy@magicai.com</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>San Francisco, CA</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <AlertCircle className="w-3 h-3" />
            <span>This policy is effective as of April 6, 2025</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;