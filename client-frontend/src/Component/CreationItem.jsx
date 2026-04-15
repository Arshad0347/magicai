import React, { useState, useEffect, useRef } from 'react';
import Markdown from 'react-markdown';
import { ChevronDown, ChevronUp, Copy, Trash2, Eye, Download, Share2, Calendar, Type, Image as ImageIcon, FileText, Sparkles, Check, Maximize2 } from 'lucide-react';
import toast from 'react-hot-toast';

const CreationItem = ({ item, onDelete }) => {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleCopy = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(item.content);
      setCopied(true);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy');
    }
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this creation?')) {
      toast.success('Deleted successfully');
      if (onDelete) onDelete(item.id);
    }
  };

  const handleDownload = (e) => {
    e.stopPropagation();
    if (item.type === 'image') {
      const link = document.createElement('a');
      link.href = item.content;
      link.download = `creation-${item.id}.jpg`;
      link.click();
      toast.success('Download started!');
    } else {
      const blob = new Blob([item.content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${item.prompt?.slice(0, 30) || 'creation'}.txt`;
      link.click();
      URL.revokeObjectURL(url);
      toast.success('Download started!');
    }
  };

  const getTypeIcon = () => {
    switch (item.type) {
      case 'image':
        return <ImageIcon className="w-3 h-3 sm:w-4 sm:h-4" />;
      case 'article':
      case 'write-article':
        return <FileText className="w-3 h-3 sm:w-4 sm:h-4" />;
      default:
        return <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />;
    }
  };

  const getTypeColor = () => {
    switch (item.type) {
      case 'image':
        return 'from-purple-500 to-pink-500';
      case 'article':
      case 'write-article':
        return 'from-blue-500 to-cyan-500';
      default:
        return 'from-green-500 to-emerald-500';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Recent';
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div 
      className={`group relative transition-all duration-300 ${
        expanded ? 'scale-[1.01]' : 'hover:scale-[1.01]'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glow Effect */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${getTypeColor()} rounded-xl sm:rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${
        expanded ? 'opacity-20' : ''
      }`}></div>
      
      {/* Main Card */}
      <div 
        className={`relative bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border ${
          expanded 
            ? 'border-purple-300 dark:border-purple-500' 
            : 'border-gray-200 dark:border-gray-700 hover:border-purple-200 dark:hover:border-purple-700'
        }`}
        onClick={() => setExpanded(!expanded)}
      >
        {/* Header Section */}
        <div className="p-3 sm:p-4 md:p-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
            {/* Left Section */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2 mb-2 flex-wrap">
                {/* Type Badge */}
                <div className={`inline-flex items-center gap-1 px-2 py-0.5 sm:py-1 rounded-lg bg-gradient-to-r ${getTypeColor()} text-white text-xs font-medium shadow-sm`}>
                  {getTypeIcon()}
                  <span className="capitalize text-xs">{item.type === 'write-article' ? 'Article' : item.type}</span>
                </div>
                
                {/* Date Badge */}
                <div className="inline-flex items-center gap-1 px-2 py-0.5 sm:py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs">
                  <Calendar className="w-3 h-3" />
                  <span>{formatDate(item.created_at)}</span>
                </div>
              </div>
              
              {/* Prompt */}
              <h3 className="text-sm sm:text-base font-semibold text-gray-800 dark:text-white line-clamp-2 break-words">
                {item.prompt || 'Untitled Creation'}
              </h3>
              
              {/* Preview of content */}
              {!expanded && item.type !== 'image' && item.content && (
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2 break-words">
                  {item.content.slice(0, 100)}...
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0 self-start sm:self-auto">
              {/* Copy Button */}
              <button
                onClick={handleCopy}
                className="p-1.5 sm:p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 group/btn"
                title="Copy content"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 dark:text-gray-400 group-hover/btn:scale-110 transition-transform" />
                )}
              </button>

              {/* Download Button */}
              <button
                onClick={handleDownload}
                className="p-1.5 sm:p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 group/btn"
                title="Download"
              >
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 dark:text-gray-400 group-hover/btn:scale-110 transition-transform" />
              </button>

        
              {/* Expand/Collapse Button */}
              <button
                className="p-1.5 sm:p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200"
                title={expanded ? "Collapse" : "Expand"}
              >
                {expanded ? (
                  <ChevronUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 dark:text-gray-400" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 dark:text-gray-400" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Expanded Content */}
        {expanded && (
          <div className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 rounded-b-xl sm:rounded-b-2xl overflow-hidden">
            {/* Content Preview */}
            <div className="p-3 sm:p-4 md:p-5">
              {item.type === 'image' ? (
                <div className="relative group/image">
                  <img 
                    src={item.content} 
                    alt={item.prompt || 'Generated image'} 
                    className="w-full max-h-64 sm:max-h-96 object-contain rounded-xl shadow-md"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 rounded-xl flex items-center justify-center gap-3">
                    <button 
                      onClick={handleDownload}
                      className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <Download className="w-4 h-4 sm:w-5 sm:h-5 text-gray-800" />
                    </button>
                    <button 
                      onClick={() => window.open(item.content, '_blank')}
                      className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-800" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <div 
                    ref={contentRef}
                    className="max-h-64 sm:max-h-80 md:max-h-96 text-pink-600 overflow-y-auto custom-scroll"
                  >
                    <div className="prose prose-xs sm:prose-sm dark:prose-invert max-w-none reset-tw break-words ">
                      <Markdown>{item.content || 'No content available'}</Markdown>
                    </div>
                  </div>
                  
                  {/* Floating action buttons for text content */}
                  <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={handleCopy}
                      className="p-1.5 sm:p-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      title="Copy"
                    >
                      <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 dark:text-gray-400" />
                    </button>
                    <button
                      onClick={handleDownload}
                      className="p-1.5 sm:p-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      title="Download"
                    >
                      <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 dark:text-gray-400" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Info */}
            <div className="px-3 sm:px-4 md:px-5 py-2 sm:py-3 bg-gray-100 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400">
                <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                  <span>Created: {new Date(item.created_at).toLocaleString()}</span>
                  {item.updated_at && item.updated_at !== item.created_at && (
                    <span>Updated: {new Date(item.updated_at).toLocaleString()}</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3 h-3 text-purple-500" />
                  <span>AI Generated</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreationItem;