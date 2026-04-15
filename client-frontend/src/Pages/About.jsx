import React, { useState, useEffect } from 'react';
import { 
  Rocket, 
  Sparkles, 
  Heart, 
  Users, 
  Target, 
  Globe, 
  Award, 
  Zap,
  Star,
  Shield,
  Clock,
  TrendingUp,
  CheckCircle,
  Quote,
  Mail,
  MapPin,
  Twitter,
  Linkedin,
  Github,
  Instagram,
  ChevronRight,
  Briefcase,
  GraduationCap,
  Code,
  Coffee
} from 'lucide-react';
import  Navbar  from "../Component/Navbar.jsx";
import Footer from '../Component/Footer';

function About() {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Users, value: "50,000+", label: "Active Users", color: "from-blue-500 to-cyan-500" },
    { icon: Sparkles, value: "10M+", label: "Contents Generated", color: "from-purple-500 to-pink-500" },
    { icon: Star, value: "4.9/5", label: "User Rating", color: "from-yellow-500 to-orange-500" },
    { icon: Globe, value: "150+", label: "Countries", color: "from-green-500 to-emerald-500" },
    { icon: Clock, value: "24/7", label: "Support Available", color: "from-red-500 to-pink-500" },
    { icon: TrendingUp, value: "300%", label: "Growth Rate", color: "from-indigo-500 to-purple-500" }
  ];

  const values = [
    {
      icon: Heart,
      title: "User-Centric",
      description: "We put our users first in everything we do, building tools that solve real problems.",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Constantly pushing boundaries to bring you the latest AI advancements.",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Shield,
      title: "Trust & Security",
      description: "Your data security is our top priority with enterprise-grade protection.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Users,
      title: "Community",
      description: "Building a global community of creators who inspire each other.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Rocket,
      title: "Excellence",
      description: "Striving for perfection in every feature we release.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Globe,
      title: "Accessibility",
      description: "Making AI tools accessible to creators worldwide.",
      color: "from-teal-500 to-cyan-500"
    }
  ];
const team = [
  {
    name: "Priya Sharma",
    role: "CEO & Founder",
    bio: "Former AI researcher at IIT Bombay with 10+ years of experience in machine learning.",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150",
    social: { twitter: "#", linkedin: "#", github: "#" }
  },
  {
    name: "Arjun Mehta",
    role: "CTO",
    bio: "AI architect specializing in generative models and large language systems, previously at Google India.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150",
    social: { twitter: "#", linkedin: "#", github: "#" }
  },
  {
    name: "Ananya Desai",
    role: "Head of Product",
    bio: "Product strategist passionate about creating intuitive user experiences for Indian startups.",
    avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150",
    social: { twitter: "#", linkedin: "#", github: "#" }
  },
  {
    name: "Rahul Nair",
    role: "Lead Engineer",
    bio: "Full-stack developer with expertise in scalable AI infrastructure and cloud solutions.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    social: { twitter: "#", linkedin: "#", github: "#" }
  }
];


  const milestones = [
    { year: "2022", title: "Company Founded", description: "MagicAI was founded with a vision to democratize AI content creation" },
    { year: "2023", title: "First Product Launch", description: "Launched our AI Writer and Image Generator tools" },
    { year: "2024", title: "10K Users", description: "Reached 10,000 active users milestone" },
    { year: "2025", title: "Global Expansion", description: "Expanded to serve users in 150+ countries worldwide" }
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-20 sm:pt-24 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 py-20">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }} />
            ))}
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-6">
              <Rocket className="w-4 h-4 text-white" />
              <span className="text-sm text-white">Our Story</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              Democratizing AI for
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
                Everyone, Everywhere
              </span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              We're on a mission to make powerful AI tools accessible to creators, businesses, and dreamers worldwide.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="text-center group animate-on-scroll"
                  id={`stat-${idx}`}
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${stat.color} mb-3 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-gray-800 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-white dark:bg-gray-800 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-on-scroll" id="mission">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-sm mb-4">
                  <Target className="w-4 h-4" />
                  Our Mission
                </div>
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
                  Empowering Creativity Through AI
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  At MagicAI, we believe that creativity should have no boundaries. Our mission is to democratize access to cutting-edge AI technology, enabling everyone—from individual creators to large enterprises—to bring their ideas to life with unprecedented ease and speed.
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  We're building a future where AI augments human creativity rather than replacing it, providing tools that enhance productivity while preserving the unique touch of human imagination.
                </p>
                <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
                  <span className="font-medium">Learn more about our vision</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
              <div className="relative animate-on-scroll" id="mission-image">
                <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-30"></div>
                <div className="relative bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
                  <Quote className="w-12 h-12 mb-4 opacity-50" />
                  <p className="text-xl font-medium leading-relaxed mb-4">
                    "The future of content creation is collaborative—humans and AI working together to produce extraordinary results."
                  </p>
                  <p className="font-semibold">— Sarah Johnson, CEO & Founder</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-sm mb-4">
              <Heart className="w-4 h-4" />
              Our Values
            </div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              What Drives Us
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Our core values guide every decision we make and every feature we build.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-on-scroll"
                  id={`value-${idx}`}
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${value.color} mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Journey Section */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-sm mb-4">
                <Clock className="w-4 h-4" />
                Our Journey
              </div>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
                Milestones That Matter
              </h2>
            </div>

            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-purple-500 to-pink-500 hidden md:block"></div>
              <div className="space-y-8">
                {milestones.map((milestone, idx) => (
                  <div key={idx} className={`flex flex-col md:flex-row items-center gap-6 animate-on-scroll ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`} id={`milestone-${idx}`}>
                    <div className="flex-1 md:text-right">
                      <div className={`bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 ${idx % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm mb-3">
                          {milestone.year}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                    <div className="relative z-10">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 border-4 border-white dark:border-gray-900"></div>
                    </div>
                    <div className="flex-1"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-sm mb-4">
              <Users className="w-4 h-4" />
              Meet the Team
            </div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              The People Behind MagicAI
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A diverse team of AI experts, engineers, and creatives passionate about building the future of content creation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-on-scroll"
                id={`team-${idx}`}
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-48 object-cover" />
                <div className="p-5">
                  <h3 className="font-semibold text-gray-800 dark:text-white">
                    {member.name}
                  </h3>
                  <p className="text-sm text-purple-600 dark:text-purple-400 mb-2">
                    {member.role}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {member.bio}
                  </p>
                  <div className="flex gap-3">
                    <a href={member.social.twitter} className="text-gray-400 hover:text-purple-500 transition-colors">
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a href={member.social.linkedin} className="text-gray-400 hover:text-purple-500 transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href={member.social.github} className="text-gray-400 hover:text-purple-500 transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default About;