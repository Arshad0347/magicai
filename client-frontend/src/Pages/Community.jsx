import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { toast } from "react-hot-toast";
import { Heart, MessageCircle, Share2, Download, Eye, Sparkles, Users, TrendingUp, Image as ImageIcon, Loader2, Grid3x3, LayoutGrid, List, Award, Flame } from "lucide-react";
import { useAuth } from "@clerk/clerk-react";
import axios from "axios";
import Loader from "../Component/Loader";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Community = () => {
  const [creations, setCreations] = useState([]);
  const { user } = useUser();
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid");
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("all");

  const { getToken } = useAuth();

  const fetchCreations = async () => {
    try {
      const { data } = await axios.get("/api/user/get-published-creations", {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });

      if (data.success) {
        setCreations(data.creations);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const imageLikeToggle = async (id) => {
    try {
      const { data } = await axios.post(
        "/api/user/toggle-like-creation",
        { id },
        {
          headers: { Authorization: `Bearer ${await getToken()}` },
        }
      );
      if (data.success) {
        toast.success(data.message);
        await fetchCreations();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDownload = async (imageUrl, prompt) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `community-${prompt.slice(0, 30)}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success("Image downloaded!");
    } catch (error) {
      toast.error("Failed to download image");
    }
  };

  const shareImage = async (imageUrl, prompt) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Check out this AI creation!',
          text: prompt,
          url: imageUrl,
        });
      } else {
        await navigator.clipboard.writeText(imageUrl);
        toast.success("Image URL copied to clipboard!");
      }
    } catch (error) {
      toast.error("Failed to share");
    }
  };

  const filteredCreations = filter === "all" 
    ? creations 
    : creations.filter(c => c.type === filter);

  const stats = [
    { icon: Users, value: creations.length, label: "Total Creations", color: "from-blue-500 to-cyan-500" },
    { icon: Heart, value: creations.reduce((sum, c) => sum + c.likes.length, 0), label: "Total Likes", color: "from-red-500 to-pink-500" },
    { icon: TrendingUp, value: "24/7", label: "Active Community", color: "from-green-500 to-emerald-500" },
    { icon: Award, value: "AI", label: "Generated Art", color: "from-purple-500 to-pink-500" },
  ];

  const categories = [
    { value: "all", label: "All", icon: Grid3x3 },
    { value: "image", label: "Images", icon: ImageIcon },
    { value: "article", label: "Articles", icon: Sparkles },
  ];

  useEffect(() => {
    if (user) {
      fetchCreations();
    }
  }, [user]);

  return !loading ? (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                  Community Gallery
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                Explore and get inspired by amazing AI creations from our community
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {creations.length} creations shared
              </span>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className={`inline-flex p-2 rounded-lg bg-gradient-to-r ${stat.color} mb-2`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <p className="text-xl font-bold text-gray-800 dark:text-white">{stat.value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Filters & View Options */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex gap-2">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = filter === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => setFilter(cat.value)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                      : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg transition-all duration-300 ${
                viewMode === "grid"
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400'
              }`}
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition-all duration-300 ${
                viewMode === "list"
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredCreations.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center border border-gray-200 dark:border-gray-700">
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 flex items-center justify-center mx-auto mb-4">
              <ImageIcon className="w-10 h-10 text-purple-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
              No Creations Yet
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Be the first to share your AI-generated artwork with the community!
            </p>
          </div>
        ) : (
          <div className={`grid gap-4 ${
            viewMode === "grid" 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            {filteredCreations.map((creation, index) => (
              <div
                key={index}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="relative aspect-square">
                  <img
                    src={creation.content}
                    alt={creation.prompt}
                    className="w-full h-full object-cover cursor-pointer"
                    onClick={() => setSelectedImage(creation)}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-white text-sm line-clamp-2 mb-3">
                        {creation.prompt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => imageLikeToggle(creation.id)}
                            className="flex items-center gap-1 text-white hover:scale-110 transition-transform"
                          >
                            <Heart
                              className={`w-5 h-5 ${
                                creation.likes.includes(user?.id)
                                  ? "fill-red-500 text-red-500"
                                  : "text-white"
                              }`}
                            />
                            <span className="text-xs">{creation.likes.length}</span>
                          </button>
                          <button
                            onClick={() => handleDownload(creation.content, creation.prompt)}
                            className="flex items-center gap-1 text-white hover:scale-110 transition-transform"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => shareImage(creation.content, creation.prompt)}
                            className="flex items-center gap-1 text-white hover:scale-110 transition-transform"
                          >
                            <Share2 className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => setSelectedImage(creation)}
                          className="text-white text-xs hover:underline"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Type Badge */}
                  <div className="absolute top-3 left-3">
                    <div className="px-2 py-1 rounded-lg bg-black/50 backdrop-blur-sm text-white text-xs flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      {creation.type || 'Image'}
                    </div>
                  </div>

                  {/* Likes Count Badge */}
                  <div className="absolute top-3 right-3">
                    <div className="px-2 py-1 rounded-lg bg-black/50 backdrop-blur-sm text-white text-xs flex items-center gap-1">
                      <Heart className="w-3 h-3 fill-red-500 text-red-500" />
                      {creation.likes.length}
                    </div>
                  </div>
                </div>

                {/* Info for list view */}
                {viewMode === "list" && (
                  <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-gray-800 dark:text-white font-medium line-clamp-2">
                      {creation.prompt}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => imageLikeToggle(creation.id)}
                          className="flex items-center gap-1 text-gray-500 hover:text-red-500 transition-colors"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              creation.likes.includes(user?.id)
                                ? "fill-red-500 text-red-500"
                                : ""
                            }`}
                          />
                          <span className="text-xs">{creation.likes.length}</span>
                        </button>
                        <button
                          onClick={() => handleDownload(creation.content, creation.prompt)}
                          className="text-gray-500 hover:text-purple-500 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="text-xs text-gray-400">
                        {new Date(creation.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal for full image view */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white dark:bg-gray-800 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <img
              src={selectedImage.content}
              alt={selectedImage.prompt}
              className="w-full h-auto max-h-[80vh] object-contain"
            />
            
            <div className="p-6 border-t border-gray-200 dark:border-gray-700">
              <p className="text-gray-800 dark:text-white font-medium mb-3">
                {selectedImage.prompt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => imageLikeToggle(selectedImage.id)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-pink-500 text-white hover:shadow-lg transition-all"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        selectedImage.likes.includes(user?.id)
                          ? "fill-white"
                          : ""
                      }`}
                    />
                    {selectedImage.likes.length} Likes
                  </button>
                  <button
                    onClick={() => handleDownload(selectedImage.content, selectedImage.prompt)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
                <span className="text-xs text-gray-400">
                  {new Date(selectedImage.created_at).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  ) : (
   <div className="flex justify-center items-center h-screen">
  <Loader />
</div>

  );
};

export default Community;