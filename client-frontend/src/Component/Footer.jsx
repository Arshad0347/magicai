import React, { useState } from 'react';
import { assets } from '../assets/assets';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Github, 
  Youtube,
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Heart,
  Sparkles,
  ArrowRight,
  Shield,
  Clock,
  Award,
  Users
} from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const socialLinks = [
         
    { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61585009970305", color: "hover:text-blue-400" },
    { icon: Twitter, href: "https://x.com/Zyvocraftiq", color: "hover:text-sky-400" },
    { icon: Instagram, href: "https://www.instagram.com/zyvocraftiq/", color: "hover:text-pink-400" },
    { icon: Linkedin, href: "https://www.linkedin.com/company/zyvocraftiq/", color: "hover:text-blue-400" },
    { icon: Github, href: "#", color: "hover:text-gray-300" },
    { icon: Youtube, href: "#", color: "hover:text-red-400" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Features", href: "#" },
    { name: "Contact", href: "/contact" },
  ];

  const resources = [
    { name: "Blog", href: "/blog" },
    { name: "Documentation", href: "/documentation" },
    { name: "API Reference", href: "#" },
    { name: "Support", href: "/support" },
    { name: "Community", href: "/ai/community" },
  ];

  const legal = [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },

  ];

  const contactInfo = [
    { icon: Mail, text: "hello@magicai.com", href: "mailto:hello@magicai.com" },
    { icon: Phone, text: "+91 (750) 393-3007", href: "tel:+917503933007" },
              
    { icon: MapPin, text: "India, Delhi",href:"https://maps.app.goo.gl/N9PeFWgN6MZVX4rs8" },
  ];

  const stats = [
    { icon: Sparkles, value: "10M+", label: "Contents Generated" },
    { icon: Users, value: "50K+", label: "Active Users" },
    { icon: Clock, value: "24/7", label: "Support" },
    { icon: Award, value: "4.9/5", label: "Rating" },
  ];

  return (
    <footer className="relative overflow-hidden mt-20">
      {/* Premium Vibrant Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/40 to-slate-900">
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 via-transparent to-pink-600/20"></div>
        
        {/* Vibrant animated blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        
        {/* Grid pattern with better visibility */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:64px_64px]"></div>
        
        {/* Radial gradient overlay for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.4)_100%)]"></div>
      </div>

      {/* Floating particles - enhanced visibility */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              opacity: 0.3 + Math.random() * 0.4,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 px-6 md:px-16 lg:px-24 xl:px-32 pt-12 pb-6">
        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 pb-8 border-b border-gray-700/50">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="text-center group">
                <div className="inline-flex p-3 rounded-xl bg-gradient-to-r from-purple-600/30 to-pink-600/30 backdrop-blur-sm mb-3 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 text-purple-300" />
                </div>
                <div className="text-2xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-300 mt-1">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col lg:flex-row justify-between gap-10 pb-8 border-b border-gray-700/50">
          {/* Brand Section */}
          <div className="lg:max-w-md">
            <div className="flex items-center gap-2 mb-4">
              <img className="h-10 w-auto brightness-0 invert" src={assets.logo} alt="Logo" />
              <div className="w-1 h-1 rounded-full bg-purple-400"></div>
              <span className="text-xs text-purple-300 font-medium bg-purple-500/20 px-2 py-0.5 rounded-full">AI Powered</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Experience the power of AI with MagicAI. Transform your content creation with our suite of premium AI tools.
              Write articles, generate images, and enhance your workflow with cutting-edge technology.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-3 mb-6">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    className={`p-2.5 rounded-xl bg-gray-800/60 backdrop-blur-sm border border-gray-700 text-gray-300 ${social.color} transition-all duration-300 hover:scale-110 hover:border-purple-500/50 hover:shadow-lg`}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            {/* Contact Info */}
            <div className="space-y-2.5">
              {contactInfo.map((info, idx) => {
                const Icon = info.icon;
                return (
                  <a
                    key={idx}
                    href={info.href}
                    className="flex items-center gap-3 text-sm text-gray-300 hover:text-purple-300 transition-colors duration-300 group"
                  >
                    <Icon className="w-4 h-4 group-hover:scale-110 transition-transform text-purple-400" />
                    <span>{info.text}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Sections */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {quickLinks.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-300 hover:text-purple-300 transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 text-purple-400" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
                Resources
              </h3>
              <ul className="space-y-2.5">
                {resources.map((resource, idx) => (
                  <li key={idx}>
                    <a
                      href={resource.href}
                      className="text-sm text-gray-300 hover:text-purple-300 transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 text-purple-400" />
                      {resource.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
                Legal
              </h3>
              <ul className="space-y-2.5">
                {legal.map((item, idx) => (
                  <li key={idx}>
                    <a
                      href={item.href}
                      className="text-sm text-gray-300 hover:text-purple-300 transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 text-purple-400" />
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="lg:max-w-sm">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <div className="w-1 h-5 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
              Subscribe to Newsletter
            </h3>
            <p className="text-gray-300 text-sm mb-4">
              The latest news, articles, and resources, sent to your inbox weekly.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-gray-800/60 backdrop-blur-sm border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                  required
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 hover:scale-105"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              {isSubscribed && (
                <p className="text-xs text-green-400 animate-fade-in-up">
                  ✓ Thanks for subscribing! Check your inbox.
                </p>
              )}
            </form>

            {/* Trust Badge */}
            <div className="mt-6 p-4 rounded-xl bg-gray-800/40 backdrop-blur-sm border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-purple-400" />
                <span className="text-xs text-gray-200 font-medium">Secure & Trusted</span>
              </div>
              <p className="text-xs text-gray-400">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-gray-400">
            <span>© 2025 MagicAI</span>
            <div className="w-1 h-1 rounded-full bg-gray-600"></div>
            <span>All rights reserved</span>
            <div className="w-1 h-1 rounded-full bg-gray-600"></div>
            <span className="flex items-center gap-1">
              Designed & Developed by <Heart className="w-3 h-3 text-red-400 animate-pulse" /> by
              <a 
                href="https://zyvocraftiq.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300 transition-colors font-medium"
              >
                Zyvocraftiq
              </a>
            </span>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-400">
            <a href="/status" className="hover:text-purple-400 transition-colors">Status</a>
            <div className="w-1 h-1 rounded-full bg-gray-600"></div>
            <a href="#" className="hover:text-purple-400 transition-colors">Security</a>
            <div className="w-1 h-1 rounded-full bg-gray-600"></div>
            <a href="#" className="hover:text-purple-400 transition-colors">Sitemap</a>
            <div className="w-1 h-1 rounded-full bg-gray-600"></div>
            <a href="#" className="hover:text-purple-400 transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;