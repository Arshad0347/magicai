import { assets } from '../assets/assets'
import { Quote, ChevronLeft, ChevronRight, Star, Users, ThumbsUp, Award, Sparkles } from 'lucide-react'
import { useState, useEffect } from 'react'

const Testimonial = () => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isAutoPlaying, setIsAutoPlaying] = useState(true)
    
    const dummyTestimonialData = [
        {
            image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
            name: 'John Doe',
            title: 'Marketing Director',
            company: 'TechCorp',
            content: 'ContentAI has revolutionized our content workflow. The quality of the articles is outstanding, and it saves us hours of work every week.',
            rating: 5,
            date: '2 weeks ago',
            role: 'Enterprise Customer'
        },
        {
            image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
            name: 'Jane Smith',
            title: 'Content Creator',
            company: 'Creative Studios',
            content: 'The AI tools have helped us produce high-quality content faster than ever before. This is a game-changer for our team!',
            rating: 5,
            date: '1 month ago',
            role: 'Pro Plan User'
        },
        {
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop",
            name: 'David Lee',
            title: 'Content Strategist',
            company: 'Media Group',
            content: 'ContentAI has transformed our content creation process. The AI tools are incredibly intuitive and powerful.',
            rating: 4,
            date: '3 weeks ago',
            role: 'Team Plan User'
        },
        {
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
            name: 'Sarah Johnson',
            title: 'SEO Specialist',
            company: 'Digital Agency',
            content: 'The SEO optimization features are incredible. Our organic traffic has increased by 150% since using ContentAI.',
            rating: 5,
            date: '1 week ago',
            role: 'Enterprise Customer'
        },
        {
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
            name: 'Emily Chen',
            title: 'Social Media Manager',
            company: 'BrandCo',
            content: 'Best investment we made this year. The image generation and content creation tools are top-notch!',
            rating: 5,
            date: '5 days ago',
            role: 'Pro Plan User'
        },
    ]

    const stats = [
        { icon: Users, value: "10,000+", label: "Happy Customers", color: "from-blue-500 to-cyan-500" },
        { icon: Star, value: "4.9", label: "Average Rating", color: "from-yellow-500 to-orange-500" },
        { icon: ThumbsUp, value: "98%", label: "Satisfaction Rate", color: "from-green-500 to-emerald-500" },
        { icon: Award, value: "5+", label: "Industry Awards", color: "from-purple-500 to-pink-500" },
    ]

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % dummyTestimonialData.length)
    }

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + dummyTestimonialData.length) % dummyTestimonialData.length)
    }

    useEffect(() => {
        let interval
        if (isAutoPlaying) {
            interval = setInterval(nextSlide, 5000)
        }
        return () => clearInterval(interval)
    }, [isAutoPlaying, currentIndex])

    const currentTestimonial = dummyTestimonialData[currentIndex]

    return (
        <div className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
            {/* Premium Dark Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
                <div className="absolute inset-0 bg-gradient-to-t from-purple-600/10 via-transparent to-pink-600/10 animate-pulse"></div>
                
                {/* Animated blobs */}
                <div className="absolute top-20 left-10 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
                
                {/* Grid pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px]"></div>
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

            <div className="relative z-10 max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="text-center mb-12 sm:mb-16">
                    <div className="flex justify-center mb-6">
                        <div className="group relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900/80 backdrop-blur-xl border border-purple-500/50 shadow-2xl">
                                <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
                                <span className="text-sm font-medium bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                    ✨ Testimonials ✨
                                </span>
                            </div>
                        </div>
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent drop-shadow-2xl">
                            Loved by Creators
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-xl">
                            Worldwide
                        </span>
                    </h2>
                    
                    <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
                        Don't just take our word for it. Here's what our amazing users are saying about their experience.
                    </p>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
                    {stats.map((stat, idx) => {
                        const Icon = stat.icon
                        return (
                            <div
                                key={idx}
                                className="text-center p-4 sm:p-6 rounded-2xl bg-gray-800/40 backdrop-blur-md border border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:border-purple-500/50"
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
                        )
                    })}
                </div>

                {/* Main Testimonial Slider */}
                <div className="relative max-w-4xl mx-auto">
                    {/* Navigation Buttons */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-12 z-10 p-2 rounded-full bg-gray-800/80 backdrop-blur-md border border-gray-700 hover:border-purple-500 text-white transition-all duration-300 hover:scale-110"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    
                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-12 z-10 p-2 rounded-full bg-gray-800/80 backdrop-blur-md border border-gray-700 hover:border-purple-500 text-white transition-all duration-300 hover:scale-110"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>

                    {/* Testimonial Card */}
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                        
                        <div className="relative p-6 sm:p-8 md:p-10 rounded-2xl bg-gray-800/60 backdrop-blur-md border border-gray-700 shadow-2xl">
                            {/* Quote Icon */}
                            <div className="absolute top-6 right-6 opacity-10">
                                <Quote className="w-16 h-16 text-white" />
                            </div>
                            
                            {/* Rating Stars */}
                            <div className="flex items-center gap-1 mb-6">
                                {Array(5).fill(0).map((_, starIndex) => (
                                    <Star
                                        key={starIndex}
                                        className={`w-5 h-5 ${
                                            starIndex < currentTestimonial.rating 
                                                ? 'fill-yellow-500 text-yellow-500' 
                                                : 'text-gray-600'
                                        }`}
                                    />
                                ))}
                                <span className="ml-2 text-sm text-gray-400">
                                    {currentTestimonial.rating}.0 rating
                                </span>
                            </div>

                            {/* Testimonial Content */}
                            <p className="text-gray-200 text-base sm:text-lg md:text-xl leading-relaxed mb-6">
                                "{currentTestimonial.content}"
                            </p>

                            {/* Divider */}
                            <hr className="mb-6 border-gray-700" />

                            {/* User Info */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-md"></div>
                                        <img 
                                            src={currentTestimonial.image} 
                                            className="relative w-14 h-14 object-cover rounded-full border-2 border-purple-500" 
                                            alt={currentTestimonial.name}
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold text-lg">
                                            {currentTestimonial.name}
                                        </h3>
                                        <p className="text-gray-400 text-sm">
                                            {currentTestimonial.title} at {currentTestimonial.company}
                                        </p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                                                {currentTestimonial.role}
                                            </span>
                                            <span className="text-xs text-gray-500">
                                                {currentTestimonial.date}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Trust Badge */}
                                <div className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/30">
                                    <ThumbsUp className="w-3 h-3 text-green-400" />
                                    <span className="text-xs text-green-400">Verified Review</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Slide Indicators */}
                    <div className="flex justify-center gap-2 mt-8">
                        {dummyTestimonialData.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => {
                                    setCurrentIndex(idx)
                                    setIsAutoPlaying(false)
                                    setTimeout(() => setIsAutoPlaying(true), 5000)
                                }}
                                className={`transition-all duration-300 rounded-full ${
                                    idx === currentIndex
                                        ? 'w-8 h-2 bg-gradient-to-r from-purple-500 to-pink-500'
                                        : 'w-2 h-2 bg-gray-600 hover:bg-gray-500'
                                }`}
                            />
                        ))}
                    </div>

                    {/* Auto-play indicator */}
                    {isAutoPlaying && (
                        <div className="flex justify-center mt-4">
                            <div className="text-xs text-gray-500 animate-pulse">
                                Auto-playing • Click navigation to pause
                            </div>
                        </div>
                    )}
                </div>

                {/* Additional Testimonials Grid (Smaller cards) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
                    {dummyTestimonialData.slice(0, 3).map((testimonial, idx) => (
                        <div
                            key={idx}
                            className="group p-6 rounded-xl bg-gray-800/40 backdrop-blur-md border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            <div className="flex items-center gap-1 mb-4">
                                {Array(5).fill(0).map((_, starIdx) => (
                                    <Star
                                        key={starIdx}
                                        className={`w-4 h-4 ${
                                            starIdx < testimonial.rating 
                                                ? 'fill-yellow-500 text-yellow-500' 
                                                : 'text-gray-600'
                                        }`}
                                    />
                                ))}
                            </div>
                            <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
                                "{testimonial.content}"
                            </p>
                            <div className="flex items-center gap-3">
                                <img
                                    src={testimonial.image}
                                    className="w-10 h-10 rounded-full object-cover"
                                    alt={testimonial.name}
                                />
                                <div>
                                    <h4 className="text-white text-sm font-medium">{testimonial.name}</h4>
                                    <p className="text-gray-500 text-xs">{testimonial.title}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="text-center mt-16">
                    <div className="inline-flex items-center gap-2 px-8 sm:px-10 py-4 sm:py-5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer group">
                        <span className="font-semibold">Join 10,000+ Happy Creators</span>
                        <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform duration-300" />
                    </div>
                    <p className="text-gray-400 text-sm mt-4">
                        Start your free trial today • No credit card required
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Testimonial