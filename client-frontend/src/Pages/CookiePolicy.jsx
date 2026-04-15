import React, { useState } from 'react';
import { 
  Cookie, 
  Shield, 
  Info, 
  Settings, 
  CheckCircle, 
  XCircle,
  Mail, 
  Calendar, 
  AlertCircle,
  Sliders,
  Eye,
  ShoppingBag,
  BarChart3,
  Target,
  Globe,
  RefreshCw,
  HeartHandshake
} from 'lucide-react';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';

const CookiePolicy = () => {
  const [showSettings, setShowSettings] = useState(false);
  const [cookiePreferences, setCookiePreferences] = useState({
    necessary: true,
    functional: true,
    analytics: false,
    marketing: false
  });

  const handlePreferenceChange = (type) => {
    setCookiePreferences(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const savePreferences = () => {
    localStorage.setItem('cookiePreferences', JSON.stringify(cookiePreferences));
    setShowSettings(false);
    // Show success message
    alert('Cookie preferences saved!');
  };

  const cookieTypes = [
    {
      id: "necessary",
      title: "Necessary Cookies",
      icon: Shield,
      description: "These cookies are essential for the website to function properly. They enable basic features like page navigation and access to secure areas.",
      required: true,
      color: "from-red-500 to-orange-500"
    },
    {
      id: "functional",
      title: "Functional Cookies",
      icon: Settings,
      description: "These cookies enhance functionality by remembering your preferences, such as language settings and login information.",
      required: false,
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: "analytics",
      title: "Analytics Cookies",
      icon: BarChart3,
      description: "These cookies help us understand how visitors interact with our website by collecting anonymous usage data.",
      required: false,
      color: "from-green-500 to-emerald-500"
    },
    {
      id: "marketing",
      title: "Marketing Cookies",
      icon: Target,
      description: "These cookies track your browsing habits to deliver personalized advertisements and measure campaign effectiveness.",
      required: false,
      color: "from-purple-500 to-pink-500"
    }
  ];

  const sections = [
    {
      id: "what-are-cookies",
      title: "What Are Cookies?",
      icon: Cookie,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide valuable information to website owners.
          </p>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-700 dark:text-blue-300 flex items-start gap-2">
              <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Cookies do not contain personally identifiable information and cannot harm your device.</span>
            </p>
          </div>
        </div>
      )
    },
    {
      id: "how-we-use",
      title: "How We Use Cookies",
      icon: Eye,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400 mb-3">We use cookies to:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "Authenticate and identify users",
              "Remember your preferences and settings",
              "Analyze website traffic and usage patterns",
              "Improve website performance and user experience",
              "Provide personalized content and recommendations",
              "Secure our website against fraudulent activity"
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
      id: "types",
      title: "Types of Cookies We Use",
      icon: Sliders,
      content: (
        <div className="space-y-4">
          {cookieTypes.map((type) => {
            const Icon = type.icon;
            const isEnabled = cookiePreferences[type.id];
            return (
              <div key={type.id} className={`p-4 rounded-xl border transition-all duration-300 ${
                isEnabled 
                  ? 'bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/10 dark:to-pink-900/10 border-purple-200 dark:border-purple-800'
                  : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'
              }`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${type.color} shadow-lg`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white">
                        {type.title}
                        {type.required && (
                          <span className="ml-2 text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">Required</span>
                        )}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {type.description}
                      </p>
                    </div>
                  </div>
                  {!type.required && (
                    <button
                      onClick={() => handlePreferenceChange(type.id)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
                        isEnabled ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          isEnabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
          
          {showSettings && (
            <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowSettings(false)}
                  className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={savePreferences}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg transition-all"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          )}
        </div>
      )
    },
    {
      id: "third-party",
      title: "Third-Party Cookies",
      icon: Globe,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            We may also use cookies from third-party services to enhance our website functionality and analytics:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Google Analytics", purpose: "Website analytics and performance tracking" },
              { name: "Clerk Authentication", purpose: "User authentication and session management" },
              { name: "Stripe", purpose: "Payment processing" },
              { name: "Social Media Platforms", purpose: "Social sharing features" }
            ].map((service, idx) => (
              <div key={idx} className="flex items-start gap-2 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5"></div>
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{service.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{service.purpose}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "control",
      title: "How to Control Cookies",
      icon: Settings,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            You can control and manage cookies in several ways:
          </p>
          <div className="space-y-3">
            {[
              "Browser settings to block or delete cookies",
              "Our cookie preference center above",
              "Third-party opt-out tools (e.g., Google Analytics Opt-out Browser Add-on)"
            ].map((method, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-400">{method}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <p className="text-sm text-yellow-700 dark:text-yellow-300 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span><strong>Note:</strong> Disabling certain cookies may affect website functionality and user experience.</span>
            </p>
          </div>
        </div>
      )
    },
    {
      id: "updates",
      title: "Updates to This Policy",
      icon: RefreshCw,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400">
            We may update this Cookie Policy from time to time to reflect changes in technology, regulation, or our business practices. We will notify you of any material changes by posting the updated policy on this page and updating the "Last Updated" date.
          </p>
        </div>
      )
    }
  ];

  return (
    <>
 
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-xl opacity-70"></div>
              <div className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gray-900/90 backdrop-blur-xl border border-purple-500/50 shadow-2xl">
                <Cookie className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Cookie Policy
                </span>
              </div>
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Cookie Policy
            </span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Learn about how we use cookies and similar technologies to enhance your experience on Magic AI.
          </p>
        </div>

        {/* Last Updated */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-sm text-gray-600 dark:text-gray-400">
            <Calendar className="w-4 h-4" />
            <span>Last Updated: April 6, 2025</span>
          </div>
        </div>

        {/* Cookie Consent Banner Preview */}
        <div className="mb-8 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-3">
            <Cookie className="w-5 h-5 text-purple-500" />
            <h3 className="font-semibold text-gray-800 dark:text-white">Cookie Preferences</h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            We use cookies to enhance your browsing experience and analyze our traffic. You can manage your preferences below.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium hover:shadow-lg transition-all"
            >
              Manage Cookies
            </button>
            <button
              onClick={() => {
                setCookiePreferences({ necessary: true, functional: true, analytics: true, marketing: true });
                savePreferences();
              }}
              className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-200 transition-colors"
            >
              Accept All
            </button>
          </div>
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
            <HeartHandshake className="w-6 h-6 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-lg mb-2">Questions About Cookies?</h3>
              <p className="text-sm opacity-90 mb-3">
                If you have any questions about our use of cookies, please contact us:
              </p>
              <div className="space-y-1 text-sm">
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>privacy@magicai.com</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <Cookie className="w-3 h-3" />
            <span>This policy explains how we use cookies and similar technologies.</span>
          </div>
        </div>
      </div>
    </div>

    </>
  );
};

export default CookiePolicy;