import React, { useState, useEffect } from 'react'
import { Check, Sparkles, Zap, Crown, Rocket, Star, Shield, Users, Clock, ArrowRight, X, Heart, Coffee, Gift } from 'lucide-react'
import { PricingTable } from '@clerk/clerk-react'

const Plan = () => {
  const [isAnnual, setIsAnnual] = useState(true)
  const [hoveredPlan, setHoveredPlan] = useState(null)
  const [isVisible, setIsVisible] = useState(false)
  const [showClerkPricing, setShowClerkPricing] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const section = document.getElementById("pricing-section")
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  const plans = [
    {
      name: "Free",
      icon: Sparkles,
      price: { monthly: 0, annually: 0 },
      description: "Perfect for getting started",
      features: [
        "10 AI generations per month",
        "Basic content templates",
        "Community support",
        "1 user included",
        "Standard response time"
      ],
      notIncluded: [
        "Advanced AI models",
        "Priority support",
        "Team collaboration"
      ],
      color: "from-gray-500 to-gray-600",
      buttonColor: "from-gray-500 to-gray-600",
      popular: false,
      limit: "Up to 1,000 words/month"
    },
    {
      name: "Pro",
      icon: Zap,
      price: { monthly: 29, annually: 19 },
      description: "Best for professionals",
      features: [
        "500 AI generations per month",
        "All premium templates",
        "Priority email support",
        "5 users included",
        "Fast response time",
        "Advanced AI models (GPT-4)",
        "Image generation included",
        "SEO optimization tools"
      ],
      notIncluded: [
        "API access",
        "Custom integrations"
      ],
      color: "from-purple-500 to-pink-500",
      buttonColor: "from-purple-500 to-pink-500",
      popular: true,
      limit: "Up to 50,000 words/month",
      savings: "Save 35%"
    },
    {
      name: "Enterprise",
      icon: Crown,
      price: { monthly: 99, annually: 79 },
      description: "For large organizations",
      features: [
        "Unlimited AI generations",
        "Custom AI training",
        "24/7 priority support",
        "Unlimited users",
        "Dedicated account manager",
        "API access",
        "Custom integrations",
        "SLA guarantee",
        "Advanced analytics",
        "White-label options"
      ],
      notIncluded: [],
      color: "from-yellow-500 to-orange-500",
      buttonColor: "from-yellow-500 to-orange-500",
      popular: false,
      limit: "Unlimited words",
      savings: "Save 40%"
    }
  ]

  const comparisonFeatures = [
    { name: "AI Generations", free: "10/month", pro: "500/month", enterprise: "Unlimited" },
    { name: "Words per month", free: "1,000", pro: "50,000", enterprise: "Unlimited" },
    { name: "Team members", free: "1", pro: "5", enterprise: "Unlimited" },
    { name: "Support", free: "Community", pro: "Priority Email", enterprise: "24/7 Dedicated" },
    { name: "AI Models", free: "Basic", pro: "GPT-4", enterprise: "Custom AI" },
    { name: "API Access", free: "❌", pro: "❌", enterprise: "✅" },
    { name: "Image Generation", free: "❌", pro: "✅", enterprise: "✅" },
  ]

  return (
    <div id="pricing-section" className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      {/* Premium Vibrant Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/50 to-slate-900">
        <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 via-transparent to-pink-600/20"></div>
        
        {/* Animated blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-yellow-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-3000"></div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:64px_64px]"></div>
        
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.3)_100%)]"></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-float"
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
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="flex justify-center mb-6">
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gray-900/90 backdrop-blur-xl border border-purple-500/50 shadow-2xl">
                <Rocket className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  🚀 Pricing Plans 🚀
                </span>
              </div>
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent drop-shadow-2xl">
              Choose Your Plan
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent drop-shadow-xl">
              Start Creating Today
            </span>
          </h2>
          
          <p className="text-gray-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Start for free and scale up as you grow. Find the perfect plan for your content creation needs.
          </p>
        </div>

        {/* Toggle between Custom and Clerk Pricing */}
        <div className="flex justify-center items-center gap-4 mb-8">
          <button
            onClick={() => setShowClerkPricing(false)}
            className={`px-6 py-2 rounded-full transition-all duration-300 ${
              !showClerkPricing 
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Custom Plans
          </button>
          <button
            onClick={() => setShowClerkPricing(true)}
            className={`px-6 py-2 rounded-full transition-all duration-300 ${
              showClerkPricing 
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Clerk Pricing
          </button>
        </div>

        {/* Billing Toggle (only for custom plans) */}
        {!showClerkPricing && (
          <div className="flex justify-center items-center gap-4 mb-12">
            <span className={`text-sm font-medium transition-colors duration-300 ${!isAnnual ? 'text-white' : 'text-gray-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-16 h-8 rounded-full bg-gray-700 p-1 transition-colors duration-300 focus:outline-none shadow-lg"
            >
              <div
                className={`absolute top-1 w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-transform duration-300 shadow-md ${
                  isAnnual ? 'translate-x-8' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-sm font-medium transition-colors duration-300 ${isAnnual ? 'text-white' : 'text-gray-400'}`}>
              Annually
              <span className="ml-2 text-xs bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent font-bold">
                Save 35%
              </span>
            </span>
          </div>
        )}

        {/* Clerk Pricing Table */}
        {showClerkPricing && (
          <div className="mb-16">
            <div className="bg-gray-900/60 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-700">
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-white mb-2">Secure Payment with Clerk</h3>
                <p className="text-gray-400 text-sm">Choose a plan that works for you</p>
              </div>
              <PricingTable />
            </div>
          </div>
        )}

        {/* Custom Pricing Cards */}
        {!showClerkPricing && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
              {plans.map((plan, index) => {
                const Icon = plan.icon
                const isHovered = hoveredPlan === index
                const price = isAnnual ? plan.price.annually : plan.price.monthly

                return (
                  <div
                    key={index}
                    className={`group relative transform transition-all duration-500 ${
                      isVisible ? "animate-fade-in-up" : "opacity-0"
                    }`}
                    style={{ animationDelay: `${index * 150}ms` }}
                    onMouseEnter={() => setHoveredPlan(index)}
                    onMouseLeave={() => setHoveredPlan(null)}
                  >
                    {/* Glow Effect for Popular Plan */}
                    {plan.popular && (
                      <>
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl opacity-20"></div>
                      </>
                    )}

                    {/* Card */}
                    <div className={`relative h-full rounded-2xl bg-gray-900/80 backdrop-blur-xl border transition-all duration-300 ${
                      plan.popular 
                        ? 'border-purple-500/50 shadow-2xl shadow-purple-500/20' 
                        : 'border-gray-700 hover:border-purple-500/30'
                    } ${isHovered ? 'transform -translate-y-2' : ''}`}>
                      
                      {/* Popular Badge */}
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold shadow-lg">
                            <Star className="w-3 h-3 fill-current" />
                            Most Popular
                          </div>
                        </div>
                      )}

                      <div className="p-6 sm:p-8">
                        {/* Icon */}
                        <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${plan.color} mb-4 shadow-lg`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>

                        {/* Plan Name */}
                        <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                        <p className="text-gray-400 text-sm mb-4">{plan.description}</p>

                        {/* Price */}
                        <div className="mb-4">
                          <div className="flex items-baseline gap-1">
                            <span className="text-5xl font-bold text-white">
                              ${price}
                            </span>
                            <span className="text-gray-400">/month</span>
                          </div>
                          {isAnnual && plan.price.annually > 0 && (
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-sm text-green-400">
                                Billed annually (${plan.price.annually * 12}/year)
                              </span>
                              <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 font-medium">
                                Save {plan.savings}
                              </span>
                            </div>
                          )}
                          {plan.name === "Free" && (
                            <p className="text-sm text-gray-400 mt-1">Forever free</p>
                          )}
                        </div>

                        {/* Limit Info */}
                        <div className="mb-6 p-3 rounded-lg bg-gray-800/50 border border-gray-700">
                          <p className="text-xs text-gray-300">
                            📝 {plan.limit}
                          </p>
                        </div>

                        {/* Features */}
                        <div className="space-y-3 mb-6">
                          {plan.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-300">{feature}</span>
                            </div>
                          ))}
                          {plan.notIncluded.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-2 opacity-60">
                              <X className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-500">{feature}</span>
                            </div>
                          ))}
                        </div>

                        {/* CTA Button */}
                        <button className={`w-full py-3 rounded-xl bg-gradient-to-r ${plan.buttonColor} text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                          plan.popular ? 'shadow-lg shadow-purple-500/30' : ''
                        }`}>
                          {plan.name === "Free" ? "Get Started Free" : `Start ${plan.name} Plan`}
                          <ArrowRight className="inline-block w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Comparison Table */}
            <div className="mt-16 bg-gray-900/40 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-700">
              <div className="text-center mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  Compare All Features
                </h3>
                <p className="text-gray-400">
                  See what each plan offers in detail
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px]">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left py-4 px-4 text-gray-300 font-medium">Feature</th>
                      <th className="text-center py-4 px-4 text-white font-semibold">Free</th>
                      <th className="text-center py-4 px-4 text-white font-semibold bg-purple-500/10">Pro</th>
                      <th className="text-center py-4 px-4 text-white font-semibold">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFeatures.map((feature, idx) => (
                      <tr key={idx} className="border-b border-gray-800 hover:bg-white/5 transition-colors">
                        <td className="py-3 px-4 text-gray-300 font-medium">{feature.name}</td>
                        <td className="text-center py-3 px-4 text-gray-400">{feature.free}</td>
                        <td className="text-center py-3 px-4 text-purple-400 font-medium bg-purple-500/5">{feature.pro}</td>
                        <td className="text-center py-3 px-4 text-yellow-400 font-medium">{feature.enterprise}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Trust Section */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-gray-400 mb-4">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-purple-400" />
              <span className="text-sm">30-day money-back guarantee</span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-gray-600 rounded-full"></div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-400" />
              <span className="text-sm">Cancel anytime</span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-gray-600 rounded-full"></div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-400" />
              <span className="text-sm">Team plans available</span>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-500">
            <span>🔒 SSL encryption</span>
            <span>💾 Daily backups</span>
            <span>⚡ 99.9% uptime</span>
            <span>🎁 Free updates</span>
            <span>💬 24/7 support</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Plan