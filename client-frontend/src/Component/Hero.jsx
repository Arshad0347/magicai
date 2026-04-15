import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import Button from "./Button";
import { Sparkles, Play, ChevronRight, Zap, Star, Shield, ArrowRight, Cpu, Wand2, Globe, Brain, Rocket } from "lucide-react";

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const words = ["AI tools", "Magic", "Intelligence", "Creativity"];

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      if (charIndex > 0) {
        setTimeout(() => setCharIndex(charIndex - 1), 50);
      } else {
        setIsDeleting(false);
        setWordIndex((wordIndex + 1) % words.length);
      }
    } else {
      if (charIndex < currentWord.length) {
        setTimeout(() => setCharIndex(charIndex + 1), 100);
      } else {
        setTimeout(() => setIsDeleting(true), 2000);
      }
    }
    
    setTypedText(currentWord.substring(0, charIndex));
  }, [charIndex, isDeleting, wordIndex]);

  const features = [
    { icon: Zap, text: "Lightning Fast", color: "from-yellow-500 to-orange-500", description: "10x faster processing" },
    { icon: Shield, text: "Enterprise Grade", color: "from-green-500 to-emerald-500", description: "Bank-level security" },
    { icon: Cpu, text: "Advanced AI", color: "from-blue-500 to-cyan-500", description: "GPT-4 powered" },
    { icon: Brain, text: "Smart Learning", color: "from-purple-500 to-pink-500", description: "Adapts to you" },
    { icon: Rocket, text: "Scalable", color: "from-red-500 to-orange-500", description: "Grow with us" },
    { icon: Globe, text: "Global", color: "from-teal-500 to-green-500", description: "Multi-language" },
  ];

  return (
    <div className="relative overflow-hidden min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24">
      {/* Premium Dark Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/30 to-gray-900">
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 via-transparent to-pink-600/20 animate-pulse"></div>
        
        {/* Mesh gradient effect */}
        <div className="absolute inset-0">
          <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 -right-4 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px]"></div>
        
        {/* Radial gradient overlay for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.4)_100%)]"></div>
      </div>

      {/* Interactive Mouse Follower - Enhanced */}
      <div 
        className="fixed pointer-events-none z-50 w-[600px] h-[600px] rounded-full transition-transform duration-300 ease-out"
        style={{
          background: "radial-gradient(circle, rgba(139,92,246,0.2) 0%, rgba(236,72,153,0.1) 40%, transparent 70%)",
          transform: `translate(${mousePosition.x - 300}px, ${mousePosition.y - 300}px)`,
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              opacity: 0.3 + Math.random() * 0.5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Premium Badge */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900/80 backdrop-blur-xl border border-purple-500/50 shadow-2xl">
              <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
              <span className="text-sm font-medium bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                ✨ Powered by Advanced AI ✨
              </span>
            </div>
          </div>
        </div>

        {/* Main Heading - Enhanced visibility */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mx-auto leading-[1.2] tracking-tight">
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent drop-shadow-2xl">
              Create amazing content
            </span>
            <br />
            <span className="relative inline-block mt-3">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient drop-shadow-xl">
                with {typedText}
              </span>
              <span className="absolute -right-2 sm:-right-3 top-1/2 -translate-y-1/2 w-0.5 sm:w-1 h-6 sm:h-8 bg-gradient-to-b from-purple-400 to-pink-400 animate-blink"></span>
            </span>
          </h1>
        </div>

        {/* Description - Improved contrast */}
        <p className="mt-4 sm:mt-6 max-w-2xl mx-auto text-center text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed px-4 drop-shadow-md">
          Transform your content creation with our suite of premium AI tools.
          Write articles, generate images, and enhance your workflow with
          <span className="font-semibold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text"> next-generation technology</span>.
        </p>

        {/* Feature Tags - Glass morphism */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-8 sm:mt-10">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group relative inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gray-800/60 backdrop-blur-md border border-gray-700 hover:border-purple-500/50 shadow-lg hover:shadow-purple-500/20 transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                <Icon className={`w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r ${feature.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300`} />
                <span className="text-xs sm:text-sm font-medium text-gray-200">{feature.text}</span>
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 rounded text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  {feature.description}
                </div>
              </div>
            );
          })}
        </div>

        {/* Buttons - Premium styling */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-5 mt-10 sm:mt-12">
          <div 
            className="relative group"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <button className="relative overflow-hidden px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl font-semibold text-white transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/50 group-hover:scale-105 text-sm sm:text-base">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_100%] animate-gradient"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 flex items-center gap-2">
                Start creating for free
                <Wand2 className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform duration-300" />
              </span>
            </button>
            {isHovering && (
              <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
            )}
          </div>

          <button className="group relative px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl font-semibold bg-gray-800/80 backdrop-blur-md border-2 border-gray-700 hover:border-purple-500 transition-all duration-300 hover:shadow-xl hover:scale-105 text-sm sm:text-base">
            <span className="flex items-center gap-2 bg-gradient-to-r from-gray-200 to-white bg-clip-text text-transparent">
              Watch demo video
              <Play className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform duration-300" />
            </span>
          </button>
        </div>

        {/* Social Proof - Enhanced visibility */}
        <div className="mt-12 sm:mt-16 flex flex-col items-center justify-center gap-4">
     
        </div>

  
      </div>
    </div>
  );
};

export default Hero;