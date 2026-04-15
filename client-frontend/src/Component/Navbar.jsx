import React, { useState, useEffect } from 'react'
import { assets } from '../assets/assets'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowRight, Sparkles, Menu, X, Zap, Crown, LayoutDashboard } from 'lucide-react'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'

const Navbar = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const { user } = useUser()
    const { openSignIn } = useClerk()
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { name: 'Home', path: '/', icon: Sparkles },
        { name: 'Features', path: '/ai/community', icon: Zap },
        { name: 'Pricing', path: '#pricing', icon: Crown, },
    ]

    return (
        <>
            <div className={`fixed z-50 w-full transition-all duration-500 ${
                isScrolled 
                    ? 'bg-black/80 backdrop-blur-xl border-b border-white/10' 
                    : 'bg-gradient-to-b from-black/50 to-transparent backdrop-blur-md'
            }`}>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='flex justify-between items-center py-3 sm:py-4'>
                        {/* Logo Section */}
                        <div className='flex items-center gap-2 group cursor-pointer' onClick={() => navigate('/')}>
                            <div className='relative'>
                                <img src={assets.logo} alt="logo" className='w-28 sm:w-36 md:w-44 transition-transform duration-300 group-hover:scale-105' />
                                <div className='absolute -top-2 -right-2 w-2 h-2 sm:w-3 sm:h-3 bg-purple-500 rounded-full animate-pulse'></div>
                            </div>
                        </div>

                        {/* Desktop Navigation Links */}
                        <div className='hidden md:flex items-center gap-1 lg:gap-2'>
                            {navLinks.map((link) => {
                                const Icon = link.icon
                                const isActive = location.pathname === link.path
                                return (
                                    <button
                                        key={link.path}
                                        onClick={() => navigate(link.path)}
                                        className={`relative px-3 lg:px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 group ${
                                            isActive 
                                                ? 'text-white bg-white/10' 
                                                : 'text-gray-300 hover:text-white hover:bg-white/5'
                                        }`}
                                    >
                                        <div className='flex items-center gap-2'>
                                            <Icon className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110 ${
                                                isActive ? 'text-purple-400' : ''
                                            }`} />
                                            <span>{link.name}</span>
                                        </div>
                                        {isActive && (
                                            <div className='absolute bottom-0 left-0 right-0 h-0.5 '></div>
                                        )}
                                    </button>
                                )
                            })}
                        </div>

                        {/* Right Section */}
                        <div className='flex items-center gap-3'>
                            {user ? (
                                <div className='flex items-center gap-3'>
                                    <button 
                                        onClick={() => navigate('/ai')}
                                        className='hidden sm:flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs sm:text-sm font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300'
                                    >
                                        <LayoutDashboard className='w-3 h-3 sm:w-4 sm:h-4' />
                                        Dashboard
                                    </button>
                                    <UserButton afterSignOutUrl='/' />
                                </div>
                            ) : (
                                <button 
                                    onClick={openSignIn}
                                    className='group relative overflow-hidden rounded-full px-4 sm:px-6 py-1.5 sm:py-2.5 text-xs sm:text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25'
                                    style={{ background: 'linear-gradient(135deg, #5C5FEF 0%, #8B5CF6 100%)' }}
                                >
                                    <span className='relative z-10 flex items-center gap-2'>
                                        Get started
                                        <ArrowRight className='w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1' />
                                    </span>
                                    <div className='absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 bg-gradient-to-r from-purple-600 to-pink-600'></div>
                                </button>
                            )}

                            {/* Mobile Menu Button */}
                            <button 
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className='md:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors'
                            >
                                {isMobileMenuOpen ? <X className='w-5 h-5 text-white' /> : <Menu className='w-5 h-5 text-white' />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <>
                    <div 
                        className='fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden'
                        onClick={() => setIsMobileMenuOpen(false)}
                    ></div>
                    <div className='fixed top-16 right-4 left-4 bg-gray-900/95 backdrop-blur-xl rounded-2xl border border-white/10 z-50 md:hidden animate-in slide-in-from-top-5 duration-300'>
                        <div className='p-4 space-y-2'>
                            {navLinks.map((link) => {
                                const Icon = link.icon
                                const isActive = location.pathname === link.path
                                return (
                                    <button
                                        key={link.path}
                                        onClick={() => {
                                            navigate(link.path)
                                            setIsMobileMenuOpen(false)
                                        }}
                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                                            isActive 
                                                ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-white' 
                                                : 'text-gray-300 hover:text-white hover:bg-white/5'
                                        }`}
                                    >
                                        <Icon className={`w-5 h-5 ${isActive ? 'text-purple-400' : ''}`} />
                                        <span className='font-medium'>{link.name}</span>
                                        {isActive && (
                                            <div className='ml-auto w-1.5 h-1.5 rounded-full bg-purple-500'></div>
                                        )}
                                    </button>
                                )
                            })}
                            
                            {!user && (
                                <button
                                    onClick={() => {
                                        openSignIn()
                                        setIsMobileMenuOpen(false)
                                    }}
                                    className='w-full mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-3 text-white font-medium'
                                >
                                    Get Started
                                    <ArrowRight className='w-4 h-4' />
                                </button>
                            )}
                        </div>
                    </div>
                </>
            )}

            {/* Animated Gradient Border */}
            <div className='fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent z-50 animate-shimmer'></div>
        </>
    )
}

export default Navbar