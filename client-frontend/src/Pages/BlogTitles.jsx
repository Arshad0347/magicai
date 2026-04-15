import { useAuth } from "@clerk/clerk-react";
import { Heart, Book, Map, Coffee, Briefcase } from 'lucide-react';
import { Edit, Hash, Sparkles, Copy, Download, RefreshCw, Check, TrendingUp, Tag, Award, Lightbulb, Zap, Star, Rocket } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import Markdown from "react-markdown";
import axios from "axios";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const BlogTitles = () => {
  const blogCategories = [
    { name: 'Technology', icon: Zap, color: 'from-blue-500 to-cyan-500' },
    { name: 'Business', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
    { name: 'Health', icon: Heart, color: 'from-red-500 to-pink-500' },
    { name: 'Lifestyle', icon: Sparkles, color: 'from-purple-500 to-pink-500' },
    { name: 'Education', icon: Book, color: 'from-yellow-500 to-orange-500' },
    { name: 'Travel', icon: Map, color: 'from-teal-500 to-cyan-500' },
    { name: 'Food', icon: Coffee, color: 'from-orange-500 to-red-500' },
    { name: 'Marketing', icon: TrendingUp, color: 'from-indigo-500 to-purple-500' },
    { name: 'AI', icon: Sparkles, color: 'from-purple-600 to-pink-600' },
  ];

  const [selectedCategory, setSelectedCategory] = useState(blogCategories[0]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const [copied, setCopied] = useState(false);
  const [tone, setTone] = useState("professional");
  const [titleCount, setTitleCount] = useState(5);

  const { getToken } = useAuth();

  const tones = [
    { value: "professional", label: "Professional", icon: Briefcase },
    { value: "creative", label: "Creative", icon: Lightbulb },
    { value: "catchy", label: "Catchy", icon: Star },
    { value: "seo", label: "SEO Optimized", icon: TrendingUp },
  ];

  const suggestions = [
    "The Future of Artificial Intelligence",
    "How to Start a Successful Blog",
    "Top 10 Marketing Strategies",
    "Healthy Eating Habits",
    "Digital Transformation in Business",
  ];

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!input.trim()) {
      toast.error("Please enter a keyword or topic");
      return;
    }
    try {
      setLoading(true);
      const prompt = `Generate ${titleCount} unique, engaging, and ${tone} blog titles for the keyword "${input}" in the ${selectedCategory.name} category. 
      Make them SEO-friendly, click-worthy, and varied in style. Return as a numbered list.`;

      const { data } = await axios.post('/api/ai/generate-blog-title', { prompt },
        { headers: { Authorization: `Bearer ${await getToken()}` } });

      if (data.success) {
        setContent(data.content);
        toast.success(`${titleCount} titles generated successfully!`);
      } else {
        toast.error(data.message || "Failed to generate titles");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      toast.success("Titles copied to clipboard!");
      setTimeout(() => setCopied(false), 3000);
    } catch (error) {
      toast.error("Failed to copy to clipboard");
    }
  };

  const downloadTitles = () => {
    if (!content) return;
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `blog-titles-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Titles downloaded!");
  };

  const regenerateTitles = () => {
    if (input) {
      onSubmitHandler(new Event('submit'));
    }
  };

  const useSuggestion = (suggestion) => {
    setInput(suggestion);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg">
              <Hash className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              AI Blog Title Generator
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Generate catchy, SEO-optimized blog titles that grab attention and drive traffic
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* LEFT COLUMN - Configuration */}
          <div className="space-y-6">
            {/* Main Form */}
            <form onSubmit={onSubmitHandler} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Title Configuration</h2>
                </div>

                {/* Keyword Input */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Keyword / Topic
                  </label>
                  <input
                    onChange={(e) => setInput(e.target.value)}
                    value={input}
                    type="text"
                    placeholder="e.g., The Future of Artificial Intelligence"
                    className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    required
                  />
                </div>

                {/* Suggestions */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Popular Topics
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((suggestion, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => useSuggestion(suggestion)}
                        className="text-xs px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-900/30 hover:text-purple-700 dark:hover:text-purple-300 transition-all"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Category Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Category
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {blogCategories.map((category) => {
                      const Icon = category.icon;
                      const isSelected = selectedCategory.name === category.name;
                      return (
                        <button
                          type="button"
                          onClick={() => setSelectedCategory(category)}
                          key={category.name}
                          className={`flex items-center gap-2 p-2.5 rounded-xl border transition-all duration-300 ${
                            isSelected
                              ? `bg-gradient-to-r ${category.color} border-transparent shadow-lg scale-105`
                              : 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-purple-300'
                          }`}
                        >
                          <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-gray-500'}`} />
                          <span className={`text-xs font-medium ${isSelected ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                            {category.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Tone Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Tone
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {tones.map((t) => {
                      const Icon = t.icon;
                      const isSelected = tone === t.value;
                      return (
                        <button
                          type="button"
                          onClick={() => setTone(t.value)}
                          key={t.value}
                          className={`flex items-center gap-2 p-2.5 rounded-xl border transition-all duration-300 ${
                            isSelected
                              ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-transparent shadow-lg'
                              : 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-purple-300'
                          }`}
                        >
                          <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-gray-500'}`} />
                          <span className={`text-xs font-medium ${isSelected ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                            {t.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Title Count */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Number of Titles: {titleCount}
                  </label>
                  <input
                    type="range"
                    min="3"
                    max="10"
                    value={titleCount}
                    onChange={(e) => setTitleCount(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>3</span>
                    <span>5</span>
                    <span>7</span>
                    <span>10</span>
                  </div>
                </div>

                {/* Generate Button */}
                <button
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Generating Titles...</span>
                    </>
                  ) : (
                    <>
                      <Hash className="w-5 h-5" />
                      <span>Generate Titles</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Tips Card */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Pro Tips for Better Titles</h3>
                  <ul className="text-sm space-y-1 opacity-90">
                    <li>• Use numbers and power words</li>
                    <li>• Keep titles under 60 characters</li>
                    <li>• Include primary keywords early</li>
                    <li>• Create curiosity gaps</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Generated Content */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 flex flex-col h-full min-h-[500px]">
            {/* Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                    <Tag className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Generated Titles</h2>
                </div>
                {content && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={regenerateTitles}
                      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                      title="Regenerate"
                    >
                      <RefreshCw className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </button>
                    <button
                      onClick={copyToClipboard}
                      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                      title="Copy"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      )}
                    </button>
                    <button
                      onClick={downloadTitles}
                      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                      title="Download"
                    >
                      <Download className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-hidden text-pink-500">
              {!content ? (
                <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 flex items-center justify-center mb-4">
                    <Hash className="w-10 h-10 text-purple-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                    No Titles Generated Yet
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
                    Enter a keyword and click "Generate Titles" to create catchy, SEO-optimized blog titles
                  </p>
                </div>
              ) : (
                <div className="h-full overflow-y-auto custom-scroll">
                  <div className="p-6">
                    <div className="prose prose-sm dark:prose-invert max-w-none reset-tw">
                      <Markdown>{content}</Markdown>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Stats */}
            {content && (
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-4">
                    <span>🏷️ {content.split('\n').filter(line => line.match(/^\d+\./)).length} titles generated</span>
                    <span>🎨 {tone} tone</span>
                    <span>📂 {selectedCategory.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3 h-3 text-purple-500" />
                    <span>AI Generated</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogTitles;

// Missing imports