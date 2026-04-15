import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Calendar, 
  User, 
  Clock, 
  Tag, 
  Heart, 
  Share2, 
  Bookmark,
  TrendingUp,
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  MessageCircle,
  Facebook,
  Twitter,
  Linkedin,
  Link2,
  X
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import Footer from '../Component/Footer';
import Navbar from '../Component/Navbar';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const postsPerPage = 6;

  // Blog categories
  const categories = [
    { id: 'all', name: 'All Posts', icon: Sparkles, count: 12 },
    { id: 'ai-news', name: 'AI News', icon: TrendingUp, count: 4 },
    { id: 'tutorials', name: 'Tutorials', icon: Sparkles, count: 3 },
    { id: 'case-studies', name: 'Case Studies', icon: TrendingUp, count: 2 },
    { id: 'tips', name: 'Tips & Tricks', icon: Sparkles, count: 3 },
  ];

  // Blog posts data
  const blogPosts = [
    {
      id: 1,
      title: "The Future of AI Content Creation: What to Expect in 2025",
      excerpt: "Artificial intelligence is revolutionizing how we create content. From automated writing to intelligent image generation, discover the trends shaping the future of digital content.",
      content: `Artificial intelligence has come a long way in recent years, and 2025 promises to be a landmark year for AI-powered content creation. The landscape is evolving rapidly, with new models and capabilities emerging that were unimaginable just a few years ago.

## The Rise of Multimodal AI

One of the most exciting developments is the rise of multimodal AI systems that can seamlessly work with text, images, audio, and video simultaneously. These systems understand context across different media types, enabling more sophisticated content creation workflows.

## Hyper-Personalization at Scale

AI is getting better at understanding individual preferences and creating tailored content for specific audiences. This means content that resonates more deeply with readers while maintaining efficiency at scale.

## Improved Natural Language Understanding

Modern AI models demonstrate remarkable understanding of nuance, tone, and context. They can adapt their writing style to match brand voices and create content that feels genuinely human.

## Real-Time Content Optimization

AI tools now offer real-time SEO suggestions, readability improvements, and engagement predictions, helping creators optimize content before publication.

The future of AI content creation is bright, with tools becoming more sophisticated yet more accessible to creators of all skill levels. MagicAI is at the forefront of this revolution, providing cutting-edge tools that empower creators to produce exceptional content efficiently.`,
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
      author: "Sarah Johnson",
      authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
      date: "April 1, 2025",
      readTime: "5 min read",
      category: "ai-news",
      likes: 234,
      comments: 45,
      tags: ["AI", "Content Creation", "Future Trends"]
    },
    {
      id: 2,
      title: "How to Generate Stunning AI Images: A Complete Guide",
      excerpt: "Learn the art of prompt engineering to create breathtaking AI-generated images. Tips, tricks, and best practices for beginners and pros alike.",
      content: `Creating stunning AI-generated images is both an art and a science. The key lies in mastering prompt engineering—the skill of crafting effective descriptions that guide AI models to produce exactly what you envision.

## Understanding Prompt Structure

A well-structured prompt typically includes subject description, style reference, composition details, lighting information, and mood or atmosphere. Each element contributes to the final result.

## Style References Matter

Referencing specific art styles, artists, or visual aesthetics dramatically improves results. Whether you want photorealism, anime, watercolor, or cyberpunk, being specific about style yields better outcomes.

## The Power of Negative Prompts

Negative prompts tell the AI what to avoid, helping eliminate unwanted elements like distorted faces, extra limbs, or undesirable backgrounds.

## Iterative Refinement

The best AI images often come from iterative refinement—generating multiple versions, identifying what works, and adjusting prompts accordingly.

With MagicAI's image generation tools, you can explore endless creative possibilities. Start with simple prompts and gradually add complexity as you become more comfortable with the technology.`,
      image: "https://www.livescience.com/technology/artificial-intelligence/what-is-artificial-intelligence-ai",
      author: "Michael Chen",
      authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      date: "March 28, 2025",
      readTime: "7 min read",
      category: "tutorials",
      likes: 189,
      comments: 32,
      tags: ["AI Images", "Prompt Engineering", "Tutorial"]
    },
    {
      id: 3,
      title: "10 Ways AI is Transforming Digital Marketing",
      excerpt: "From personalized email campaigns to predictive analytics, discover how AI is revolutionizing the marketing landscape and driving ROI.",
      content: `Digital marketing is being transformed by artificial intelligence in ways that were science fiction just a decade ago. Marketers who embrace these technologies gain significant competitive advantages.

## Personalized Customer Journeys

AI analyzes customer behavior to create individualized experiences across touchpoints, dramatically improving engagement and conversion rates.

## Predictive Analytics for Campaign Optimization

Machine learning models predict which campaigns will perform best, allowing marketers to allocate budgets more effectively.

## Automated Content Generation

AI writing tools produce blog posts, social media content, and ad copy at scale, freeing human creators for strategic work.

## Intelligent Chatbots and Customer Service

Advanced conversational AI provides 24/7 customer support, answering questions and resolving issues instantly.

MagicAI provides the tools marketers need to leverage these capabilities, from content generation to image creation and beyond.`,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
      author: "Emily Rodriguez",
      authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
      date: "March 25, 2025",
      readTime: "6 min read",
      category: "case-studies",
      likes: 312,
      comments: 67,
      tags: ["Marketing", "Digital Transformation", "AI"]
    },
    {
      id: 4,
      title: "Mastering Prompt Engineering for Better AI Results",
      excerpt: "Unlock the full potential of AI language models with these advanced prompt engineering techniques and best practices.",
      content: `Prompt engineering is becoming one of the most valuable skills in the AI era. The quality of your prompts directly determines the quality of AI outputs, whether you're generating text, images, or code.

## Be Specific and Detailed

Vague prompts produce vague results. Include specific details about format, tone, length, and content requirements.

## Use Examples (Few-Shot Learning)

Providing examples of desired outputs dramatically improves consistency and quality, especially for complex tasks.

## Chain-of-Thought Prompting

For complex reasoning tasks, ask the AI to explain its thinking step by step, leading to more accurate results.

## Iterative Refinement

Start simple, then refine based on outputs. Treat prompt engineering as an iterative process rather than one-shot attempts.

MagicAI's tools are designed to respond beautifully to well-crafted prompts, making prompt engineering a valuable investment of your time.`,
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800",
      author: "David Kim",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
      date: "March 22, 2025",
      readTime: "8 min read",
      category: "tips",
      likes: 278,
      comments: 53,
      tags: ["Prompt Engineering", "Tips", "Best Practices"]
    },
    {
      id: 5,
      title: "Case Study: How Company X Increased Traffic by 300% with AI",
      excerpt: "See how one company leveraged AI content generation to transform their SEO strategy and achieve remarkable growth.",
      content: `Company X, a mid-sized e-commerce business, was struggling to compete in a crowded market. Their content output was limited by a small team, and their SEO rankings were stagnant. Then they discovered AI-powered content generation.

## The Challenge

Limited resources prevented Company X from producing the volume of content needed to rank for their target keywords. Their competitors were out-publishing them by a factor of 10.

## The Solution

Using MagicAI's content generation tools, Company X scaled their content production from 5 posts per month to 50 posts per month, without increasing headcount.

## The Results

Within six months, organic traffic increased by 300%, keyword rankings improved dramatically, and revenue from organic search doubled.

This case study demonstrates the transformative potential of AI when applied strategically to content marketing.`,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
      author: "Lisa Thompson",
      authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
      date: "March 20, 2025",
      readTime: "4 min read",
      category: "case-studies",
      likes: 421,
      comments: 89,
      tags: ["Case Study", "SEO", "Growth"]
    },
    {
      id: 6,
      title: "The Ethics of AI Content: What You Need to Know",
      excerpt: "Explore the ethical considerations surrounding AI-generated content, including transparency, copyright, and responsible use.",
      content: `As AI content generation becomes mainstream, ethical questions demand our attention. How transparent should we be about AI involvement? Who owns AI-generated content? What are the responsibilities of creators using AI tools?

## Transparency Is Key

Most experts agree that disclosing AI involvement in content creation is important for maintaining trust with audiences.

## Copyright Considerations

Copyright law is still catching up to AI. Currently, AI-generated content may not be copyrightable in some jurisdictions, though human-AI collaboration changes this analysis.

## Avoiding Plagiarism

Reputable AI tools are trained to generate original content, but responsible creators should always review and verify outputs.

## Maintaining Quality Standards

AI is a tool, not a replacement for human judgment. Quality content still requires human oversight, editing, and value addition.

MagicAI encourages responsible use of AI tools and provides guidance on ethical best practices for content creators.`,
      image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=800",
      author: "Robert Williams",
      authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
      date: "March 18, 2025",
      readTime: "6 min read",
      category: "ai-news",
      likes: 345,
      comments: 78,
      tags: ["Ethics", "AI", "Best Practices"]
    }
  ];

  // Filter posts
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const handleShare = (post) => {
    const url = `${window.location.origin}/blog/${post.id}`;
    setShareUrl(url);
    setSelectedPost(post);
    setShowShareModal(true);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      alert('Link copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const shareToSocial = (platform) => {
    const text = encodeURIComponent(`Check out this article: ${selectedPost?.title}`);
    const url = encodeURIComponent(shareUrl);
    
    let shareLink = '';
    switch(platform) {
      case 'facebook':
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'twitter':
        shareLink = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
        break;
      case 'linkedin':
        shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
    }
    
    window.open(shareLink, '_blank', 'width=600,height=400');
  };

  // Featured post (latest)
  const featuredPost = blogPosts[0];

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedPost || showShareModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedPost, showShareModal]);

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-6">
            <Sparkles className="w-4 h-4 text-white" />
            <span className="text-sm  text-white">Latest Insights</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            MagicAI Blog
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Insights, tutorials, and news about AI-powered content creation
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setCurrentPage(1);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                      : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{category.name}</span>
                  <span className={`text-xs ${isActive ? 'text-white/80' : 'text-gray-400'}`}>
                    ({category.count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all w-64"
            />
          </div>
        </div>

        {/* Featured Post */}
        {selectedCategory === 'all' && searchTerm === '' && (
          <div className="mb-12">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 shadow-xl">
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative z-10 p-8 md:p-12">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs mb-4">
                  <TrendingUp className="w-3 h-3" />
                  Featured Article
                </div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3">
                  {featuredPost.title}
                </h2>
                <p className="text-white/80 mb-4 max-w-2xl">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-white/70 mb-6">
                  <div className="flex items-center gap-2">
                    <img src={featuredPost.authorAvatar} alt="" className="w-6 h-6 rounded-full" />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedPost(featuredPost)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-purple-600 rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Read Article
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Blog Grid */}
        {currentPosts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">No articles found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentPosts.map((post) => (
              <article
                key={post.id}
                className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 rounded-lg bg-black/50 backdrop-blur-sm text-white text-xs">
                      {categories.find(c => c.id === post.category)?.name}
                    </span>
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2 line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src={post.authorAvatar} alt="" className="w-6 h-6 rounded-full" />
                      <span className="text-xs text-gray-600 dark:text-gray-400">{post.author}</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => handleShare(post)}
                        className="text-gray-400 hover:text-purple-500 transition-colors"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setSelectedPost(post)}
                        className="text-purple-600 dark:text-purple-400 text-sm font-medium hover:underline"
                      >
                        Read More →
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-8">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-8 h-8 rounded-lg transition-all duration-300 ${
                  currentPage === i + 1
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                {i + 1}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Article Modal - Fixed Scroll */}
      {selectedPost && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPost(null)}
        >
          <div 
            className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            {/* Image */}
            <div className="flex-shrink-0">
              <img 
                src={selectedPost.image} 
                alt={selectedPost.title} 
                className="w-full h-64 object-cover"
              />
            </div>
            
            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
                <span className="px-2 py-1 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs">
                  {categories.find(c => c.id === selectedPost.category)?.name}
                </span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {selectedPost.date}
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {selectedPost.readTime}
                </div>
              </div>
              
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4">
                {selectedPost.title}
              </h1>
              
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
                <img src={selectedPost.authorAvatar} alt="" className="w-10 h-10 rounded-full" />
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">{selectedPost.author}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Content Creator</p>
                </div>
              </div>
              
              {/* Markdown Content */}
              <div className="prose prose-sm md:prose-base lg:prose-lg dark:prose-invert max-w-none">
                <ReactMarkdown
                  components={{
                    h1: ({node, ...props}) => <h1 className="text-2xl font-bold mt-6 mb-4 text-gray-900 dark:text-white" {...props} />,
                    h2: ({node, ...props}) => <h2 className="text-xl font-semibold mt-5 mb-3 text-gray-800 dark:text-gray-200" {...props} />,
                    h3: ({node, ...props}) => <h3 className="text-lg font-semibold mt-4 mb-2 text-gray-800 dark:text-gray-200" {...props} />,
                    p: ({node, ...props}) => <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4" {...props} />,
                    ul: ({node, ...props}) => <ul className="list-disc list-inside mb-4 space-y-1 text-gray-600 dark:text-gray-400" {...props} />,
                    ol: ({node, ...props}) => <ol className="list-decimal list-inside mb-4 space-y-1 text-gray-600 dark:text-gray-400" {...props} />,
                    li: ({node, ...props}) => <li className="text-gray-600 dark:text-gray-400" {...props} />,
                    a: ({node, ...props}) => <a className="text-purple-600 dark:text-purple-400 hover:underline" {...props} />,
                    code: ({node, inline, ...props}) => 
                      inline 
                        ? <code className="bg-gray-100 dark:bg-gray-700 px-1 py-0.5 rounded text-sm" {...props} />
                        : <code className="block bg-gray-100 dark:bg-gray-700 p-3 rounded-lg overflow-x-auto text-sm" {...props} />,
                    blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-purple-500 pl-4 italic my-4 text-gray-600 dark:text-gray-400" {...props} />,
                  }}
                >
                  {selectedPost.content}
                </ReactMarkdown>
              </div>
              
              {/* Tags and Actions */}
              <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex flex-wrap gap-2">
                  {selectedPost.tags.map((tag, idx) => (
                    <span key={idx} className="px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs">
                      #{tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 mt-4">
                  <button className="flex items-center gap-1 text-gray-500 hover:text-red-500 transition-colors">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">{selectedPost.likes}</span>
                  </button>
                  <button className="flex items-center gap-1 text-gray-500 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm">{selectedPost.comments}</span>
                  </button>
                  <button 
                    onClick={() => handleShare(selectedPost)}
                    className="flex items-center gap-1 text-gray-500 hover:text-purple-500 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    <span className="text-sm">Share</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal - Fixed Scroll */}
      {showShareModal && selectedPost && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowShareModal(false)}
        >
          <div 
            className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowShareModal(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
            
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Share this article</h3>
            
            <div className="flex justify-center gap-4 mb-6">
              <button onClick={() => shareToSocial('facebook')} className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                <Facebook className="w-5 h-5" />
              </button>
              <button onClick={() => shareToSocial('twitter')} className="p-3 rounded-full bg-sky-500 text-white hover:bg-sky-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </button>
              <button onClick={() => shareToSocial('linkedin')} className="p-3 rounded-full bg-blue-700 text-white hover:bg-blue-800 transition-colors">
                <Linkedin className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex gap-2">
              <input
                type="text"
                value={shareUrl}
                readOnly
                className="flex-1 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-sm border border-gray-200 dark:border-gray-600"
              />
              <button
                onClick={copyToClipboard}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium hover:shadow-lg transition-all"
              >
                <Link2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    <Footer/>
    </>
  );
};

export default Blog;