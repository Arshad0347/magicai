import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  ChevronRight, 
  ChevronDown,
  Sparkles,
  Image,
  PenTool,
  Scissors,
  Eraser,
  FileText,
  Users,
  Settings,
  HelpCircle,
  CheckCircle,
  AlertCircle,
  Code,
  Terminal,
  Cpu,
  Zap,
  Rocket,
  Star,
  Heart,
  Shield,
  Lock,
  Globe,
  Mail,
  ArrowRight,
  Copy,
  Check
} from 'lucide-react';
import Footer from '../Component/Footer';
import Navbar from '../Component/Navbar';

const Documentation = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSections, setExpandedSections] = useState({
    gettingStarted: true,
    aiTools: true,
    apiReference: true,
    faq: true
  });
  const [copiedCode, setCopiedCode] = useState(null);

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const copyToClipboard = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const sections = [
    {
      id: "gettingStarted",
      title: "Getting Started",
      icon: Rocket,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">Create an Account</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              To start using MagicAI, you need to create an account. You can sign up using:
            </p>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 ml-4">
              <li>Email address</li>
              <li>Google account</li>
              <li>GitHub account</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">Choose Your Plan</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              MagicAI offers flexible pricing plans to suit your needs:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600">
                <h4 className="font-semibold text-gray-800 dark:text-white">Free Plan</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">10 generations/month</p>
                <p className="text-xs text-gray-400 mt-2">Perfect for trying out</p>
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800">
                <h4 className="font-semibold text-gray-800 dark:text-white">Pro Plan</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">500 generations/month</p>
                <p className="text-xs text-gray-400 mt-2">Best for professionals</p>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600">
                <h4 className="font-semibold text-gray-800 dark:text-white">Enterprise</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Unlimited generations</p>
                <p className="text-xs text-gray-400 mt-2">For large organizations</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">Quick Start Guide</h3>
            <div className="space-y-3">
              {[
                "Sign up for an account",
                "Choose your subscription plan",
                "Navigate to the Dashboard",
                "Select an AI tool from the sidebar",
                "Enter your prompt or upload an image",
                "Click Generate and wait for results",
                "Download or share your creation"
              ].map((step, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center text-xs font-bold">
                    {idx + 1}
                  </div>
                  <span className="text-gray-600 dark:text-gray-400">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      id: "aiTools",
      title: "AI Tools Guide",
      icon: Cpu,
      content: (
        <div className="space-y-8">
          {/* Write Article */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                <PenTool className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Write Article</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Generate high-quality, SEO-optimized articles in seconds.
            </p>
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tips for best results:</p>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Be specific about your topic</li>
                <li>• Include keywords for SEO</li>
                <li>• Choose appropriate article length</li>
                <li>• Review and edit generated content</li>
              </ul>
            </div>
            <div className="mt-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">Example prompt:</p>
              <div className="block mt-1 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300">
                "Write an article about the benefits of artificial intelligence in healthcare"
              </div>
            </div>
          </div>

          {/* Generate Images */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500">
                <Image className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Generate Images</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Create stunning AI-generated images from text descriptions.
            </p>
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tips for best results:</p>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Be detailed in your description</li>
                <li>• Specify art style (realistic, anime, etc.)</li>
                <li>• Mention lighting and mood</li>
                <li>• Use descriptive adjectives</li>
              </ul>
            </div>
            <div className="mt-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">Example prompt:</p>
              <div className="block mt-1 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300">
                "A majestic dragon flying over a medieval castle at sunset, realistic style, dramatic lighting"
              </div>
            </div>
          </div>

          {/* Remove Background */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-orange-500 to-red-500">
                <Eraser className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Remove Background</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Automatically remove backgrounds from any image.
            </p>
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Supported formats:</p>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• PNG, JPG, JPEG, WEBP</li>
                <li>• Max file size: 10MB</li>
                <li>• Output: PNG with transparent background</li>
              </ul>
            </div>
          </div>

          {/* Remove Object */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                <Scissors className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Remove Object</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Remove unwanted objects, people, or text from images.
            </p>
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tips:</p>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Be specific about what to remove</li>
                <li>• Use clear, high-resolution images</li>
                <li>• Focus on one object at a time</li>
              </ul>
            </div>
          </div>

          {/* Review Resume */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500">
                <FileText className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Review Resume</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Get AI-powered feedback on your resume to improve your chances of landing interviews.
            </p>
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">What we analyze:</p>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Content and structure</li>
                <li>• Keyword optimization</li>
                <li>• ATS compatibility</li>
                <li>• Grammar and style</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "apiReference",
      title: "API Reference",
      icon: Code,
      content: (
        <div className="space-y-6">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-4 border border-yellow-200 dark:border-yellow-800">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0" />
              <div>
                <p className="text-sm text-yellow-700 dark:text-yellow-300 font-medium">API Access</p>
                <p className="text-sm text-yellow-600 dark:text-yellow-400 mt-1">
                  API access is available for Enterprise plan customers. Contact sales for access.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">Authentication</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              All API requests require authentication using a Bearer token.
            </p>
            <div className="relative">
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl overflow-x-auto text-sm">
                <code>Authorization: Bearer YOUR_API_KEY</code>
              </pre>
              <button
                onClick={() => copyToClipboard('Authorization: Bearer YOUR_API_KEY', 'auth')}
                className="absolute top-2 right-2 p-1 rounded bg-gray-700 hover:bg-gray-600 transition-colors"
              >
                {copiedCode === 'auth' ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4 text-gray-400" />
                )}
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">Endpoints</h3>
            <div className="space-y-4">
              <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                <div className="bg-gray-50 text-white dark:bg-gray-800 p-3">
                  <span className="inline-block px-2 py-1 rounded bg-green-500 text-white text-xs font-mono mr-2">POST</span>
                  <code className="text-sm">/api/ai/generate-article</code>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Generate an AI article.</p>
                  <div className="mt-3 text-white">
                    <p className="text-xs font-mono text-gray-500 mb-1">Request body:</p>
                    <pre className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg text-xs overflow-x-auto">
                      <code>{`{
  "prompt": "string",
  "length": number
}`}</code>
                    </pre>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                <div className="bg-gray-50 dark:bg-gray-800 p-3 text-white">
                  <span className="inline-block px-2 py-1 rounded bg-green-500 text-white text-xs font-mono mr-2">POST</span>
                  <code className="text-sm">/api/ai/generate-image</code>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Generate an AI image.</p>
                  <div className="mt-3 text-white">
                    <p className="text-xs font-mono text-gray-500 mb-1">Request body:</p>
                    <pre className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg text-xs overflow-x-auto">
                      <code>{`{
  "prompt": "string",
  "style": "string",
  "size": "string"
}`}</code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "faq",
      title: "Frequently Asked Questions",
      icon: HelpCircle,
      content: (
        <div className="space-y-4">
          {[
            {
              q: "What is MagicAI?",
              a: "MagicAI is an AI-powered content creation platform that helps you write articles, generate images, remove backgrounds, and more using cutting-edge artificial intelligence."
            },
            {
              q: "Is there a free plan?",
              a: "Yes! We offer a free plan that includes 10 AI generations per month. This is perfect for trying out our services."
            },
            {
              q: "Can I cancel my subscription?",
              a: "Yes, you can cancel your subscription at any time from your account settings. Cancellation takes effect at the end of your current billing period."
            },
            {
              q: "What formats are supported for image uploads?",
              a: "We support PNG, JPG, JPEG, WEBP formats. Maximum file size is 10MB."
            },
            {
              q: "How accurate is the background removal?",
              a: "Our AI-powered background removal is highly accurate, but results may vary depending on image complexity. For best results, use clear, high-contrast images."
            },
            {
              q: "Is my data secure?",
              a: "Yes, we take data security seriously. All data is encrypted in transit and at rest. We never share your personal information with third parties."
            },
            {
              q: "Can I use generated content commercially?",
              a: "Yes, you own all content you create with MagicAI and can use it for commercial purposes."
            },
            {
              q: "How do I get API access?",
              a: "API access is available for Enterprise plan customers. Please contact our sales team for more information."
            }
          ].map((faq, idx) => (
            <div key={idx} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0">
              <h3 className="font-semibold text-gray-800 dark:text-white mb-2">{faq.q}</h3>
              <p className="text-gray-600 dark:text-gray-400">{faq.a}</p>
            </div>
          ))}
        </div>
      )
    }
  ];

  const filteredSections = sections.filter(section =>
    section.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
     <>
    <Navbar/>
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 py-16">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mt-7 bg-white/20 backdrop-blur-sm mb-6">
            <BookOpen className="w-4 h-4 text-white" />
            <span className="text-sm text-white">Documentation</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Welcome to MagicAI Docs
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
            Everything you need to know about using MagicAI
          </p>
          
          {/* Search Bar */}
          <div className="max-w-xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search documentation..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Documentation Content */}
        <div className="space-y-6">
          {filteredSections.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">No documentation found matching your search.</p>
            </div>
          ) : (
            filteredSections.map((section) => {
              const Icon = section.icon;
              const isExpanded = expandedSections[section.id];
              return (
                <div
                  key={section.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
                >
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full flex items-center justify-between p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                        {section.title}
                      </h2>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                  
                  {isExpanded && (
                    <div className="px-6 pb-6 pt-2 border-t border-gray-200 dark:border-gray-700">
                      {section.content}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Need Help Section */}
        <div className="mt-12 p-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl text-white shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <HelpCircle className="w-8 h-8" />
              <div>
                <h3 className="font-semibold text-lg">Still need help?</h3>
                <p className="text-white/80 text-sm">Can't find what you're looking for?</p>
              </div>
            </div>
            <div className="flex gap-3">
              <a
                href="/contact"
                className="px-6 py-2 bg-white text-purple-600 rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Contact Support
              </a>
              <a
                href="/ai/community"
                className="px-6 py-2 bg-white/20 backdrop-blur-sm rounded-lg font-semibold hover:bg-white/30 transition-all"
              >
                Join Community
              </a>
            </div>
          </div>
        </div>

        {/* Version Info */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Documentation version: v2.0.0 • Last updated: April 6, 2025
          </p>
        </div>
      </div>
    </div>
     <Footer/>
    </>
  );
};

export default Documentation;