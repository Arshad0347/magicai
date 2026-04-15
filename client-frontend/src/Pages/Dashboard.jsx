import React, { useEffect, useState } from "react";
import { Sparkles, Gem, TrendingUp, Clock, Calendar, Star, Award, Zap, FileText, Image, PenTool, Trash2, Eye, Download, Share2, MoreVertical } from "lucide-react";
import { useAuth, useUser } from "@clerk/clerk-react";
import CreationItem from "../Component/CreationItem";
import axios from "axios";
import toast from "react-hot-toast";

// Set default API base URL
axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Dashboard = () => {
  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalCreations: 0,
    thisMonth: 0,
    thisWeek: 0,
    popularType: "Article",
  });
  const { getToken } = useAuth(); // Use useAuth for getToken
  const { user } = useUser();

  // Fetch user dashboard data
  const getDashboardData = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get("/api/user/creations/user", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        setCreations(data.creations);
        
        // Calculate stats
        const now = new Date();
        const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const thisWeekStart = new Date(now);
        thisWeekStart.setDate(now.getDate() - now.getDay());
        
        const thisMonthCount = data.creations.filter(c => new Date(c.createdAt) >= thisMonthStart).length;
        const thisWeekCount = data.creations.filter(c => new Date(c.createdAt) >= thisWeekStart).length;
        
        // Find most popular creation type
        const typeCount = {};
        data.creations.forEach(c => {
          typeCount[c.type] = (typeCount[c.type] || 0) + 1;
        });
        const popularType = Object.keys(typeCount).length > 0 
          ? Object.keys(typeCount).reduce((a, b) => typeCount[a] > typeCount[b] ? a : b, "Article")
          : "Article";
        
        setStats({
          totalCreations: data.creations.length,
          thisMonth: thisMonthCount,
          thisWeek: thisWeekCount,
          popularType: popularType,
        });
      } else {
        toast.error(data.message || "Something went wrong");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  // Load data on mount
  useEffect(() => {
    getDashboardData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const statCards = [
    {
      title: "Total Creations",
      value: stats.totalCreations,
      icon: Sparkles,
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-500/10 to-cyan-500/10",
      description: "All time creations",
    },
    {
      title: "This Month",
      value: stats.thisMonth,
      icon: Calendar,
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-500/10 to-pink-500/10",
      description: "Last 30 days",
    },
    {
      title: "This Week",
      value: stats.thisWeek,
      icon: TrendingUp,
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-500/10 to-emerald-500/10",
      description: "Last 7 days",
    },
    {
      title: "Plan Status",
      value: "Premium",
      icon: Gem,
      gradient: "from-yellow-500 to-orange-500",
      bgGradient: "from-yellow-500/10 to-orange-500/10",
      description: "Active Plan",
    },
  ];

  const quickActions = [
    { icon: PenTool, label: "Write Article", color: "from-purple-500 to-pink-500", path: "/ai/write-article" },
    { icon: Image, label: "Generate Image", color: "from-blue-500 to-cyan-500", path: "/ai/generate-images" },
    { icon: Sparkles, label: "Blog Title", color: "from-green-500 to-emerald-500", path: "/ai/blog-titles" },
    { icon: Zap, label: "AI Tools", color: "from-orange-500 to-red-500", path: "/ai/community" },
  ];

  const recentActivity = [
    { action: "Created article", time: "2 hours ago", type: "success" },
    { action: "Generated image", time: "5 hours ago", type: "info" },
    { action: "Reviewed resume", time: "1 day ago", type: "warning" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">
                Welcome back, {user?.fullName?.split(' ')[0] || 'Creator'}! 👋
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Here's what's happening with your creations today.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium shadow-lg">
                {stats.totalCreations} Total Creations
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {statCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${card.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                <div className="relative p-5">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{card.title}</p>
                      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
                        {card.value}
                      </h3>
                    </div>
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${card.gradient} shadow-lg`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 dark:text-gray-500">{card.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-purple-500" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={() => window.location.href = action.path}
                  className="group relative overflow-hidden rounded-xl bg-white dark:bg-gray-800 p-4 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${action.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  <div className={`inline-flex p-2 rounded-lg bg-gradient-to-r ${action.color} mb-2 shadow-lg`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{action.label}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Creations */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
              <div className="p-5 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-500" />
                  Recent Creations
                </h2>
              </div>
              
              <div className="p-5">
                {loading ? (
                  <div className="flex justify-center items-center py-12">
                    <div className="animate-spin rounded-full h-11 w-11 border-4 border-purple-500 border-t-transparent"></div>
                  </div>
                ) : creations.length > 0 ? (
                  <div className="space-y-3">
                    {creations.slice(0, 5).map((item) => (
                      <CreationItem key={item.id || item._id} item={item} />
                    ))}
                    {creations.length > 5 && (
                      <button className="w-full mt-4 py-2 text-sm text-purple-600 dark:text-purple-400 hover:text-purple-700 transition-colors font-medium">
                        View all {creations.length} creations →
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500 dark:text-gray-400">No creations found.</p>
                    <button 
                      onClick={() => window.location.href = "/ai/write-article"}
                      className="mt-4 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all"
                    >
                      Create Your First Content
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Popular Type Card */}
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 dark:from-purple-500/5 dark:to-pink-500/5 rounded-2xl p-5 border border-purple-200 dark:border-purple-800">
              <div className="flex items-center gap-3 mb-3">
                <Award className="w-5 h-5 text-purple-500" />
                <h3 className="font-semibold text-gray-800 dark:text-white">Most Used Tool</h3>
              </div>
              <p className="text-2xl font-bold text-gray-800 dark:text-white mb-1">{stats.popularType}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Your most frequently used AI tool</p>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-5">
              <h3 className="font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-purple-500" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                    <div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{activity.action}</p>
                      <p className="text-xs text-gray-400">{activity.time}</p>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${
                      activity.type === 'success' ? 'bg-green-500' :
                      activity.type === 'info' ? 'bg-blue-500' : 'bg-yellow-500'
                    }`}></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Usage Tips */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-5 text-white shadow-lg">
              <Sparkles className="w-6 h-6 mb-3" />
              <h3 className="font-semibold mb-2">Pro Tip</h3>
              <p className="text-sm opacity-90 mb-3">
                Try using our AI Writer for faster content creation. It can generate high-quality articles in seconds!
              </p>
              <button 
                onClick={() => window.location.href = "/ai/write-article"}
                className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-all"
              >
                Learn More →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;