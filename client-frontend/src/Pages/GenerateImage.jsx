import { Image, Sparkles, Download, RefreshCw, Copy, Camera, User, Brush, Smile, Check, Zap, Palette, Clock, Heart, Share2, Star, Wand2 } from "lucide-react";
import React, { useState, useRef } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const GenerateImage = () => {
  const imageStyles = [
    { name: "Realistic", icon: Camera, color: "from-blue-500 to-cyan-500" },
    { name: "Ghibli style", icon: Sparkles, color: "from-green-500 to-emerald-500" },
    { name: "Anime style", icon: Star, color: "from-pink-500 to-rose-500" },
    { name: "Cartoon style", icon: Smile, color: "from-yellow-500 to-orange-500" },
    { name: "Fantasy style", icon: Wand2, color: "from-purple-500 to-indigo-500" },
    { name: "Portrait style", icon: User, color: "from-orange-500 to-red-500" },
    { name: "Cyberpunk", icon: Zap, color: "from-purple-600 to-pink-600" },
    { name: "Watercolor", icon: Palette, color: "from-teal-500 to-green-500" },
    { name: "Oil Painting", icon: Brush, color: "from-amber-500 to-yellow-500" },
  ];

  const [selectedStyle, setSelectedStyle] = useState(imageStyles[0]);
  const [input, setInput] = useState("");
  const [publish, setPublish] = useState(false);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const [copied, setCopied] = useState(false);
  const [quality, setQuality] = useState("high");
  const [imageSize, setImageSize] = useState("1024x1024");
  const [downloading, setDownloading] = useState(false);

  const { getToken } = useAuth();
  const imageRef = useRef(null);

  const qualities = [
    { value: "standard", label: "Standard", icon: Clock },
    { value: "high", label: "High Quality", icon: Star },
    { value: "hd", label: "HD", icon: Sparkles },
  ];

  const sizes = [
    { value: "512x512", label: "Square (512x512)" },
    { value: "1024x1024", label: "HD Square (1024x1024)" },
    { value: "1024x1792", label: "Portrait (1024x1792)" },
    { value: "1792x1024", label: "Landscape (1792x1024)" },
  ];

  const suggestions = [
    "A serene mountain landscape at sunset",
    "Futuristic city with flying cars",
    "Cute cat wearing a wizard hat",
    "Underwater coral reef with colorful fish",
    "Magical forest with glowing mushrooms",
    "Space station orbiting Earth",
  ];

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!input.trim()) {
      toast.error("Please describe the image you want to generate");
      return;
    }
    try {
      setLoading(true);
      setContent(""); // Clear previous content
      const prompt = `Generate a ${quality} quality ${imageSize} image of ${input} in ${selectedStyle.name}. Make it detailed, vibrant, and visually stunning.`;

      const { data } = await axios.post(
        "/api/ai/generate-image",
        { prompt, publish, size: imageSize, quality },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );

      if (data.success) {
        setContent(data.content);
        toast.success("Image generated successfully!");
      } else {
        toast.error(data.message || "Failed to generate image");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Please upgrade your plan to generate more images");
    } finally {
      setLoading(false);
    }
  };

  // Fixed download function
  const handleDownload = async () => {
    if (!content) {
      toast.error("No image to download");
      return;
    }

    setDownloading(true);
    try {
      // Method 1: Fetch the image as blob and download
      const response = await fetch(content);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      const link = document.createElement("a");
      link.href = url;
      const fileName = input.trim() !== ""
        ? `ai-generated-${input.replace(/\s+/g, "-").toLowerCase().slice(0, 50)}.png`
        : "ai-generated-image.png";
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success("Image downloaded successfully!");
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download image. Trying alternative method...");
      
      // Method 2: Alternative download method using canvas
      try {
        const img = new Image();
        img.crossOrigin = "Anonymous";
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0);
          canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            const fileName = input.trim() !== ""
              ? `ai-generated-${input.replace(/\s+/g, "-").toLowerCase().slice(0, 50)}.png`
              : "ai-generated-image.png";
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            toast.success("Image downloaded!");
          });
        };
        img.onerror = () => {
          toast.error("Unable to download image");
        };
        img.src = content;
      } catch (err) {
        toast.error("Failed to download image");
      }
    } finally {
      setDownloading(false);
    }
  };

  const copyToClipboard = async () => {
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      toast.success("Image URL copied to clipboard!");
      setTimeout(() => setCopied(false), 3000);
    } catch (error) {
      toast.error("Failed to copy URL");
    }
  };

  const regenerateImage = () => {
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
              <Image className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              AI Image Generator
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Transform your imagination into stunning visuals with our advanced AI
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* LEFT COLUMN - Configuration */}
          <div className="space-y-6">
            {/* Main Form */}
            <form onSubmit={onSubmitHandler} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500">
                    <Wand2 className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Image Configuration</h2>
                </div>

                {/* Image Description */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Describe Your Image
                  </label>
                  <textarea
                    onChange={(e) => setInput(e.target.value)}
                    value={input}
                    rows={4}
                    placeholder="Describe what you want to see in the image... (e.g., A majestic dragon flying over a medieval castle at sunset)"
                    className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                    required
                  />
                </div>

                {/* Suggestions */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Popular Prompts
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

                {/* Image Style */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Style
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto custom-scroll p-1">
                    {imageStyles.map((style) => {
                      const Icon = style.icon;
                      const isSelected = selectedStyle.name === style.name;
                      return (
                        <button
                          type="button"
                          onClick={() => setSelectedStyle(style)}
                          key={style.name}
                          className={`flex items-center gap-2 p-2.5 rounded-xl border transition-all duration-300 ${
                            isSelected
                              ? `bg-gradient-to-r ${style.color} border-transparent shadow-lg scale-105`
                              : 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-purple-300'
                          }`}
                        >
                          <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-gray-500'}`} />
                          <span className={`text-xs font-medium ${isSelected ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                            {style.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Image Quality */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Quality
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {qualities.map((q) => {
                      const Icon = q.icon;
                      const isSelected = quality === q.value;
                      return (
                        <button
                          type="button"
                          onClick={() => setQuality(q.value)}
                          key={q.value}
                          className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border transition-all duration-300 ${
                            isSelected
                              ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-transparent shadow-lg'
                              : 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-purple-300'
                          }`}
                        >
                          <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-gray-500'}`} />
                          <span className={`text-xs font-medium ${isSelected ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                            {q.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Image Size */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Image Size
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {sizes.map((size) => {
                      const isSelected = imageSize === size.value;
                      return (
                        <button
                          type="button"
                          onClick={() => setImageSize(size.value)}
                          key={size.value}
                          className={`p-2.5 rounded-xl border transition-all duration-300 text-xs font-medium ${
                            isSelected
                              ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-transparent text-white shadow-lg'
                              : 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-purple-300'
                          }`}
                        >
                          {size.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Public Toggle */}
                <div className="mb-6 flex items-center gap-3">
                  <label className="relative cursor-pointer">
                    <input
                      type="checkbox"
                      onChange={(e) => setPublish(e.target.checked)}
                      checked={publish}
                      className="sr-only peer"
                    />
                    <div className="w-10 h-5 bg-gray-300 dark:bg-gray-600 rounded-full peer-checked:bg-gradient-to-r peer-checked:from-purple-500 peer-checked:to-pink-500 transition-all duration-300"></div>
                    <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-all duration-300 peer-checked:translate-x-5"></span>
                  </label>
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Make this image public</p>
                    <p className="text-xs text-gray-500">Share with the community</p>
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
                      <span>Generating Image...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Generate Image</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Tips Card */}
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Pro Tips for Better Images</h3>
                  <ul className="text-sm space-y-1 opacity-90">
                    <li>• Be specific and detailed in your description</li>
                    <li>• Include art style references</li>
                    <li>• Mention lighting and mood</li>
                    <li>• Use descriptive adjectives</li>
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
                    <Image className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Generated Image</h2>
                </div>
                {content && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={regenerateImage}
                      disabled={loading}
                      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all disabled:opacity-50"
                      title="Regenerate"
                    >
                      <RefreshCw className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </button>
                    <button
                      onClick={copyToClipboard}
                      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                      title="Copy URL"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      )}
                    </button>
                    <button
                      onClick={handleDownload}
                      disabled={downloading}
                      className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                      title="Download"
                    >
                      {downloading ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <Download className="w-4 h-4 text-white" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-hidden">
              {!content ? (
                <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 flex items-center justify-center mb-4">
                    <Image className="w-12 h-12 text-purple-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                    No Image Generated Yet
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
                    Describe your vision and click "Generate Image" to create stunning AI artwork
                  </p>
                </div>
              ) : (
                <div className="h-full p-4">
                  <div className="relative group h-full">
                    <img 
                      ref={imageRef}
                      src={content} 
                      alt={input || "Generated image"} 
                      className="w-full h-full object-contain rounded-xl shadow-lg"
                      crossOrigin="anonymous"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-center justify-center gap-3">
                      <button 
                        onClick={handleDownload}
                        disabled={downloading}
                        className="p-3 bg-white rounded-xl hover:bg-gray-100 transition-colors shadow-lg disabled:opacity-50"
                      >
                        <Download className="w-5 h-5 text-gray-800" />
                      </button>
                      <button 
                        onClick={() => window.open(content, '_blank')}
                        className="p-3 bg-white rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
                      >
                        <Image className="w-5 h-5 text-gray-800" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Stats */}
            {content && (
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-4 flex-wrap">
                    <span>🎨 {selectedStyle.name}</span>
                    <span>📐 {imageSize}</span>
                    <span>✨ {quality} quality</span>
                    {publish && <span>🌍 Public</span>}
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

export default GenerateImage;