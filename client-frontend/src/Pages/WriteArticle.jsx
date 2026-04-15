import React from "react";
import { Copy, Edit, Sparkles, FileText, Settings, RefreshCw, Check, Download, AlertCircle, Zap, BookOpen, PenTool, TrendingUp, Clock, Loader2 } from "lucide-react";
import axios from "axios";
import { useState } from "react";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import Markdown from "react-markdown";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const WriteArticle = () => {
  const articleLength = [
    { length: 500, text: "Short (500 words)", icon: Clock, color: "from-green-500 to-emerald-500" },
    { length: 1000, text: "Medium (1000 words)", icon: BookOpen, color: "from-blue-500 to-cyan-500" },
    { length: 1500, text: "Long (1500 words)", icon: TrendingUp, color: "from-purple-500 to-pink-500" },
    { length: 2000, text: "Extended (2000+ words)", icon: Zap, color: "from-orange-500 to-red-500" },
  ];

  const [selectedLength, setSelectedLength] = useState(articleLength[1]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const [copied, setCopied] = useState(false);
  const [suggestions, setSuggestions] = useState([
    "The Future of Artificial Intelligence",
    "How AI is Transforming Content Creation",
    "Top 10 AI Tools for Marketers",
    "The Ethics of AI in Modern Business",
    "AI vs Human Creativity: Who Wins?",
  ]);

  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!input.trim()) {
      toast.error("Please enter an article topic");
      return;
    }
    try {
      setLoading(true);
      const prompt = `Write a comprehensive, engaging, and SEO-optimized article about ${input}. The article should be ${selectedLength.text} and include an attention-grabbing headline, introduction, well-structured body paragraphs with subheadings, and a compelling conclusion. Use a professional yet conversational tone.`;
      
      const { data } = await axios.post(
        "/api/ai/generate-article",
        { prompt, length: selectedLength.length },
        {
          headers: { Authorization: `Bearer ${await getToken()}` },
        }
      );

      if (data.success) {
        setContent(data.content);
        toast.success("Article generated successfully!");
      } else {
        toast.error(data.message || "Failed to generate article");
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
      toast.success("Article copied to clipboard!");
      setTimeout(() => setCopied(false), 3000);
    } catch (error) {
      toast.error("Failed to copy to clipboard");
    }
  };

  const downloadArticle = () => {
    if (!content) return;
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `article-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Article downloaded!");
  };

  const useSuggestion = (suggestion) => {
    setInput(suggestion);
  };

  const regenerateArticle = () => {
    if (input) {
      onSubmitHandler(new Event('submit'));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg">
              <PenTool className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              AI Article Writer
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Create high-quality, SEO-optimized articles in seconds with our advanced AI
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* LEFT COLUMN - Configuration */}
          <div className="space-y-6">
            {/* Main Form */}
            <form onSubmit={onSubmitHandler} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500">
                    <Settings className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Article Configuration</h2>
                </div>

                {/* Topic Input */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Article Topic
                  </label>
                  <input
                    onChange={(e) => setInput(e.target.value)}
                    value={input}
                    type="text"
                    className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    placeholder="e.g., The Future of Artificial Intelligence in Healthcare"
                    required
                  />
                </div>

                {/* Topic Suggestions */}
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

                {/* Article Length */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Article Length
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {articleLength.map((item, index) => {
                      const Icon = item.icon;
                      const isSelected = selectedLength.text === item.text;
                      return (
                        <button
                          type="button"
                          onClick={() => setSelectedLength(item)}
                          key={index}
                          className={`flex items-center gap-2 p-3 rounded-xl border transition-all duration-300 ${
                            isSelected
                              ? `bg-gradient-to-r ${item.color} border-transparent shadow-lg scale-105`
                              : 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-purple-300'
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-gray-500'}`} />
                          <span className={`text-xs font-medium ${isSelected ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                            {item.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Generate Button */}
                <button
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Generating Article...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Generate Article</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Tips Card */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Pro Tips for Better Results</h3>
                  <ul className="text-sm space-y-1 opacity-90">
                    <li>• Be specific with your topic</li>
                    <li>• Include keywords for SEO optimization</li>
                    <li>• Choose appropriate article length</li>
                    <li>• Review and edit generated content</li>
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
                  <div className="p-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Generated Article</h2>
                </div>
                {content && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={regenerateArticle}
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
                      onClick={downloadArticle}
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
                    <PenTool className="w-10 h-10 text-purple-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                    No Article Generated Yet
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
                    Enter a topic and click "Generate Article" to create high-quality content with AI
                  </p>
                </div>
              ) : (
                <div className="h-full overflow-y-auto custom-scroll">
                  <div className="p-6">
                    <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none reset-tw">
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
                    <span>📝 {content.split(' ').length} words</span>
                    <span>📄 {Math.ceil(content.length / 1000)} min read</span>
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

export default WriteArticle;