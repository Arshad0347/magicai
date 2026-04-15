import { Scissors, Sparkles, Download, RefreshCw, Copy, Check, Image as ImageIcon, Upload, Trash2, ZoomIn, Wand2, Shield, Target, Eye, Layers, AlertCircle } from "lucide-react";
import React, { useState, useRef } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/clerk-react";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const RemoveObject = () => {
  const [object, setObject] = useState("");
  const [input, setInput] = useState(null);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const [preview, setPreview] = useState(null);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [suggestions] = useState([
    "Remove the person in the background",
    "Delete the car from the image",
    "Remove the tree on the left",
    "Delete the text overlay",
    "Remove the watermark",
    "Remove the shadow on the right",
  ]);

  const { getToken } = useAuth();
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setInput(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
      setContent("");
    } else {
      toast.error("Please select a valid image file");
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setInput(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
      setContent("");
    } else {
      toast.error("Please drop a valid image file");
    }
  };

  const useSuggestion = (suggestion) => {
    setObject(suggestion);
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    
    if (!object.trim()) {
      toast.error("Please describe the object to remove");
      return;
    }
    if (!input) {
      toast.error("Please upload an image");
      return;
    }
    
    setLoading(true);
    setContent("");
    
    try {
      const formData = new FormData();
      formData.append("image", input);
      formData.append("object", object);

      const token = await getToken();
      
      const { data } = await axios.post(
        "/api/ai/remove-image-object",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (data.success) {
        setContent(data.content);
        toast.success("Object removed successfully!");
      } else {
        toast.error(data.message || "Failed to remove object");
      }
    } catch (error) {
      console.error("API Error:", error);
      toast.error(error.response?.data?.message || "Please upgrade your plan to use this feature");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!content) {
      toast.error("No image to download");
      return;
    }

    setDownloading(true);
    try {
      // Fetch the image from the URL
      const response = await fetch(content);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      const link = document.createElement("a");
      link.href = url;
      const fileName = input 
        ? `object-removed-${input.name.split('.')[0]}.png`
        : "object-removed-image.png";
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success("Image downloaded successfully!");
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download image");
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

  const resetAll = () => {
    setInput(null);
    setPreview(null);
    setContent("");
    setObject("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg">
              <Scissors className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              AI Object Remover
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Remove unwanted objects, people, or text from your images with AI precision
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
                    <Wand2 className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Object Removal</h2>
                </div>

                {/* Drag and Drop Area */}
                <div 
                  className={`relative mb-6 transition-all duration-300 ${
                    dragActive ? 'scale-105' : ''
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <div className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer ${
                    dragActive 
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20' 
                      : 'border-gray-300 dark:border-gray-600 hover:border-purple-400 dark:hover:border-purple-500'
                  }`}>
                    <input
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept="image/*"
                      type="file"
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      {preview ? (
                        <div className="relative">
                          <img 
                            src={preview} 
                            alt="Preview" 
                            className="max-h-48 mx-auto rounded-lg object-contain"
                          />
                          <button
                            type="button"
                            onClick={resetAll}
                            className="absolute -top-2 -right-2 p-1 bg-red-500 rounded-full text-white hover:bg-red-600 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div>
                          <Upload className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                          <p className="text-gray-600 dark:text-gray-400 mb-2">
                            Drag & drop an image here
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-500">
                            or click to browse
                          </p>
                          <p className="text-xs text-gray-400 mt-3">
                            Supports JPG, PNG, WEBP (Max 10MB)
                          </p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                {/* Object Description */}
                {preview && (
                  <>
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        What to Remove?
                      </label>
                      <textarea
                        onChange={(e) => setObject(e.target.value)}
                        value={object}
                        rows={3}
                        className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                        placeholder="Describe the object you want to remove... (e.g., remove the car in the background, delete the person on the left)"
                        required
                      />
                      <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        Be specific for better results
                      </p>
                    </div>

                    {/* Suggestions */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Quick Suggestions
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
                  </>
                )}

                {/* Generate Button */}
                <button
                  type="submit"
                  disabled={loading || !input || !object.trim()}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Removing Object...</span>
                    </>
                  ) : (
                    <>
                      <Scissors className="w-5 h-5" />
                      <span>Remove Object</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Features Card */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Pro Tips for Best Results</h3>
                  <ul className="text-sm space-y-1 opacity-90">
                    <li>• <strong>Be specific</strong> - Describe exactly what to remove</li>
                    <li>• <strong>High quality</strong> - Use clear, high-res images</li>
                    <li>• <strong>One object</strong> - Focus on one object at a time</li>
                    <li>• <strong>Preview</strong> - Check before downloading</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Processed Result */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 flex flex-col h-full min-h-[500px]">
            {/* Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                    <Eye className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Processed Image</h2>
                </div>
                {content && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={resetAll}
                      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                      title="Reset"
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
                    <Target className="w-12 h-12 text-purple-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                    No Image Processed Yet
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
                    Upload an image, describe what to remove, and click "Remove Object"
                  </p>
                </div>
              ) : (
                <div className="h-full p-4">
                  <div className="relative group h-full">
                    {content && (
                      <img 
                        src={content} 
                        alt="Object removed" 
                        className="w-full h-full object-contain rounded-xl shadow-lg"
                        onError={(e) => {
                          console.error("Image failed to load:", content);
                          toast.error("Failed to load processed image");
                          e.target.style.display = 'none';
                        }}
                      />
                    )}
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
                        <ZoomIn className="w-5 h-5 text-gray-800" />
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
                    <span>✨ Object removed successfully</span>
                    <span>🖼️ High quality output</span>
                    {object && <span>🎯 Removed: {object.slice(0, 30)}{object.length > 30 ? '...' : ''}</span>}
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3 h-3 text-purple-500" />
                    <span>AI Processed</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Before & After Comparison */}
        {preview && content && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5 text-purple-500" />
              Before & After Comparison
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Original Image</p>
                <img src={preview} alt="Original" className="w-full rounded-lg object-contain max-h-64" />
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Object Removed</p>
                <img src={content} alt="Processed" className="w-full rounded-lg object-contain max-h-64" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RemoveObject;