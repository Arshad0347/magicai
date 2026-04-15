import React from 'react';
import { 
  Shield, 
  FileText, 
  Scale, 
  CreditCard, 
  AlertCircle, 
  Users, 
  Lock, 
  Globe, 
  Mail, 
  Calendar, 
  CheckCircle, 
  XCircle,
  BookOpen,
  DollarSign,
  UserCheck,
  Server,
  Zap,
  HeartHandshake
} from 'lucide-react';

const TermsOfService = () => {
  const sections = [
    {
      id: "acceptance",
      title: "Acceptance of Terms",
      icon: CheckCircle,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            By accessing or using Magic AI ("we," "us," "our"), you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part of these Terms, you may not access our services.
          </p>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-4 border border-yellow-200 dark:border-yellow-800">
            <p className="text-sm text-yellow-700 dark:text-yellow-300 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span><strong>Important:</strong> These Terms contain an arbitration agreement and class action waiver that affect your rights. Please read them carefully.</span>
            </p>
          </div>
        </div>
      )
    },
    {
      id: "description",
      title: "Description of Services",
      icon: Zap,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            Magic AI provides AI-powered content creation tools including but not limited to:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "AI Article Writing",
              "Blog Title Generation",
              "AI Image Generation",
              "Background Removal",
              "Object Removal",
              "Resume Review",
              "Community Gallery",
              "And other AI-powered features"
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-purple-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">{item}</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "account",
      title: "User Accounts",
      icon: UserCheck,
      content: (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Account Registration</h3>
            <p className="text-gray-600 dark:text-gray-400">
              To use our services, you must create an account. You agree to provide accurate, current, and complete information and to maintain and update it as necessary.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Account Security</h3>
            <p className="text-gray-600 dark:text-gray-400">
              You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Age Requirement</h3>
            <p className="text-gray-600 dark:text-gray-400">
              You must be at least 13 years old to use our services. If you are between 13 and 18, you must have parental consent.
            </p>
          </div>
        </div>
      )
    },
    {
      id: "pricing",
      title: "Pricing and Subscriptions",
      icon: DollarSign,
      content: (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Free vs Paid Plans</h3>
            <p className="text-gray-600 dark:text-gray-400">
              We offer both free and paid subscription plans. Free plans have usage limitations. Paid plans provide additional features and higher usage limits.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Billing</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Paid subscriptions are billed in advance on a monthly or annual basis. All fees are non-refundable except as required by law or as specified in these Terms.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Cancellation</h3>
            <p className="text-gray-600 dark:text-gray-400">
              You may cancel your subscription at any time. Cancellation will take effect at the end of your current billing period. No refunds for partial months.
            </p>
          </div>
        </div>
      )
    },
    {
      id: "usage",
      title: "Acceptable Use Policy",
      icon: Shield,
      content: (
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">You agree NOT to use our services to:</p>
          <div className="grid grid-cols-1 gap-2">
            {[
              "Generate illegal, harmful, or offensive content",
              "Violate any applicable laws or regulations",
              "Infringe upon intellectual property rights",
              "Distribute malware or harmful code",
              "Harass, abuse, or harm others",
              "Impersonate any person or entity",
              "Attempt to gain unauthorized access to our systems",
              "Resell or redistribute our services without permission"
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-400">{item}</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "content",
      title: "User Content and Intellectual Property",
      icon: FileText,
      content: (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Your Ownership</h3>
            <p className="text-gray-600 dark:text-gray-400">
              You retain all ownership rights to the content you create using our services. We do not claim ownership over your generated content.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">License to Us</h3>
            <p className="text-gray-600 dark:text-gray-400">
              By using our services, you grant us a non-exclusive, worldwide, royalty-free license to use, reproduce, and display your content solely for the purpose of providing and improving our services.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Our Intellectual Property</h3>
            <p className="text-gray-600 dark:text-gray-400">
              All software, designs, trademarks, and other intellectual property related to Magic AI are owned by us and protected by copyright and other laws.
            </p>
          </div>
        </div>
      )
    },
    {
      id: "limitations",
      title: "Limitations of Liability",
      icon: Scale,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            To the maximum extent permitted by law:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2 ml-4">
            <li>Our services are provided "as is" without warranties of any kind</li>
            <li>We are not liable for any indirect, incidental, or consequential damages</li>
            <li>Our total liability is limited to the amount you paid us in the past 12 months</li>
            <li>We do not guarantee that our services will be uninterrupted or error-free</li>
          </ul>
          <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
            <p className="text-sm text-red-700 dark:text-red-300 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>AI-generated content may contain errors. Always review and verify AI-generated content before use.</span>
            </p>
          </div>
        </div>
      )
    },
    {
      id: "termination",
      title: "Termination",
      icon: XCircle,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            We may terminate or suspend your account immediately, without prior notice, for conduct that violates these Terms or is harmful to other users or us.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Upon termination, your right to use our services will cease immediately. You may also delete your account at any time through your account settings.
          </p>
        </div>
      )
    },
    {
      id: "changes",
      title: "Changes to Terms",
      icon: Calendar,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400">
            We reserve the right to modify these Terms at any time. We will notify you of material changes via email or through our website. Your continued use of our services after such changes constitutes your acceptance of the new Terms.
          </p>
        </div>
      )
    },
    {
      id: "governing",
      title: "Governing Law",
      icon: Globe,
      content: (
        <div>
          <p className="text-gray-600 dark:text-gray-400">
            These Terms shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions.
          </p>
        </div>
      )
    },
    {
      id: "disputes",
      title: "Dispute Resolution",
      icon: Scale,
      content: (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Arbitration Agreement</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Any dispute arising from these Terms or your use of our services shall be resolved through binding arbitration, not in court.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Class Action Waiver</h3>
            <p className="text-gray-600 dark:text-gray-400">
              You agree to resolve disputes on an individual basis and waive the right to participate in class actions or class arbitrations.
            </p>
          </div>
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
                <FileText className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Terms of Service
                </span>
              </div>
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Terms of Service
            </span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Please read these terms carefully before using Magic AI. By using our services, you agree to be bound by these terms.
          </p>
        </div>

        {/* Last Updated */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-sm text-gray-600 dark:text-gray-400">
            <Calendar className="w-4 h-4" />
            <span>Last Updated: April 6, 2025</span>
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
              <h3 className="font-semibold text-lg mb-2">Questions About These Terms?</h3>
              <p className="text-sm opacity-90 mb-3">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="space-y-1 text-sm">
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>legal@magicai.com</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>support@magicai.com</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <BookOpen className="w-3 h-3" />
            <span>Effective date: April 6, 2025</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;