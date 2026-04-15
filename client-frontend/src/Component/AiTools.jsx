import React, { useState, useEffect } from "react";
import { AiToolsData } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { Sparkles, ArrowRight, TrendingUp, Clock, Shield, Star, Zap, Crown, Rocket, Brain, Code, Image, Music, Video, Bot } from "lucide-react";

const AiTools = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById("ai-tools-section");
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  const stats = [
    { icon: Zap, value: "10x", label: "Faster Creation", color: "from-yellow-500 to-orange-500" },
    { icon: TrendingUp, value: "1M+", label: "Contents Generated", color: "from-green-500 to-emerald-500" },
    { icon: Clock, value: "24/7", label: "Availability", color: "from-blue-500 to-cyan-500" },
    { icon: Shield, value: "100%", label: "Data Security", color: "from-purple-500 to-pink-500" },
  ];

  const handleToolClick = (tool) => {
    if (!user) {
      alert("Please sign in to access this tool");
      return;
    }
    navigate(tool.path);
  };

  return (
    <div id="ai-tools-section" className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      {/* Premium Dark Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-purple-600/10 via-transparent to-pink-600/10 animate-pulse"></div>
        
        {/* Mesh gradient effects */}
        <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px]"></div>
        
        {/* Radial gradient overlay for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.4)_100%)]"></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              opacity: 0.2 + Math.random() * 0.4,
            }}
          />
        ))}
      </div>

      {/* Header Section */}
      <div className="relative z-10 text-center max-w-4xl mx-auto mb-12 sm:mb-16">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900/80 backdrop-blur-xl border border-purple-500/50 shadow-2xl">
              <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
              <span className="text-sm font-medium bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                ✨ Premium AI Suite ✨
              </span>
            </div>
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          <span className="bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent drop-shadow-2xl">
            Powerful AI Tools
          </span>
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-xl">
            for Every Creator
          </span>
        </h2>
        
        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Everything you need to create, enhance, and optimize your content with
          cutting-edge AI technology. Transform your workflow today.
        </p>
      </div>

      {/* Stats Section */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto mb-12 sm:mb-16">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className={`text-center p-4 sm:p-6 rounded-2xl bg-gray-800/40 backdrop-blur-md border border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:border-purple-500/50 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${stat.color} mb-3 shadow-lg`}>
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tools Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto">
        {AiToolsData.map((tool, index) => {
          const isHovered = hoveredIndex === index;
          return (
            <div
              key={index}
              className={`group relative transform transition-all duration-500 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Glow Effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 ${
                isHovered ? "opacity-40" : ""
              }`}></div>
              
              {/* Card Content */}
              <div
                className="relative p-6 sm:p-8 rounded-2xl bg-gray-800/60 backdrop-blur-md border border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group-hover:-translate-y-2 group-hover:border-purple-500/50"
                onClick={() => handleToolClick(tool)}
              >
                {/* Icon with animation */}
                <div className="relative inline-block">
                  <div className={`absolute inset-0 bg-gradient-to-r ${tool.bg.from} ${tool.bg.to} rounded-xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity duration-500`}></div>
                  <tool.Icon
                    className="relative w-14 h-14 p-3 text-white rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                    style={{
                      background: `linear-gradient(135deg, ${tool.bg.from}, ${tool.bg.to})`,
                    }}
                  />
                  
                  {/* Popular Badge */}
                  {tool.popular && (
                    <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 shadow-lg animate-pulse">
                      <Crown className="w-3 h-3" />
                      Popular
                    </div>
                  )}
                </div>

                {/* Title */}
                <h3 className="mt-6 mb-3 text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">
                  {tool.title}
                </h3>
                
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {tool.description}
                </p>

                {/* Features List */}
                {tool.features && (
                  <div className="space-y-2 mb-4">
                    {tool.features.slice(0, 2).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-gray-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* CTA Button */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-700">
                  <span className="text-xs font-medium text-purple-400">
                    {user ? "Start Creating →" : "Sign in to use →"}
                  </span>
                  <ArrowRight className={`w-4 h-4 text-purple-400 transition-transform duration-300 ${
                    isHovered ? "translate-x-1" : ""
                  }`} />
                </div>

                {/* Hover Overlay */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-600/10 to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Section */}
      <div className="relative z-10 mt-16 sm:mt-20 text-center">
        <div className="inline-flex items-center gap-2 px-8 sm:px-10 py-4 sm:py-5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer group">
          <span className="font-semibold">Explore All Tools</span>
          <Rocket className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gray-400 mt-6">
          <span className="flex items-center gap-1">⚡ No credit card required</span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-1">🎁 Free tier available</span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-1">🔄 Cancel anytime</span>
        </div>
      </div>
    </div>
  );
};

export default AiTools;