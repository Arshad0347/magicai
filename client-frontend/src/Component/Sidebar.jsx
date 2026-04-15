import React from "react";
import { Protect, useClerk, useUser } from "@clerk/clerk-react";
import {

  Users,
  Eraser,
  LogOut,
  X,
  Sparkles,
  Settings,
  HelpCircle,

  Crown,
  LayoutDashboard,
  PenTool,
  Tag,
  Palette,
  Crop,
  FileCheck,

} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

const navItems = [
  { to: "/ai", label: "Dashboard", Icon: LayoutDashboard, color: "from-blue-500 to-cyan-500" },
  { to: "/ai/write-article", label: "Write Article", Icon: PenTool, color: "from-purple-500 to-pink-500" },
  { to: "/ai/blog-titles", label: "Blog Titles", Icon: Tag, color: "from-green-500 to-emerald-500" },
  { to: "/ai/generate-images", label: "Generate Images", Icon: Palette, color: "from-orange-500 to-red-500" },
  { to: "/ai/remove-background", label: "Remove Background", Icon: Eraser, color: "from-teal-500 to-cyan-500" },
  { to: "/ai/remove-object", label: "Remove Object", Icon: Crop, color: "from-indigo-500 to-purple-500" },
  { to: "/ai/review-resume", label: "Review Resume", Icon: FileCheck, color: "from-yellow-500 to-orange-500" },
  { to: "/ai/community", label: "Community", Icon: Users, color: "from-pink-500 to-rose-500" },
];

const Sidebar = ({ sidebar, setSidebar }) => {
  const { user } = useUser();
  const { signOut, openUserProfile } = useClerk();
  const location = useLocation();

  // Close sidebar when clicking outside on mobile
  React.useEffect(() => {
    const handleClickOutside = (e) => {
      if (sidebar && window.innerWidth < 768) {
        const sidebarElement = document.getElementById('sidebar');
        if (sidebarElement && !sidebarElement.contains(e.target)) {
          setSidebar(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [sidebar, setSidebar]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <>
      {/* Overlay for mobile */}
      {sidebar && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-all duration-300"
          onClick={() => setSidebar(false)}
        />
      )}

      <div
        id="sidebar"
        className={`
          fixed md:sticky top-0 left-0 h-screen
          w-72 bg-gradient-to-b from-gray-900 to-gray-800
          flex flex-col
          transform transition-all duration-500 ease-out shadow-2xl
          ${sidebar ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          z-50
        `}
      >
        {/* Mobile close button */}
        <button
          onClick={() => setSidebar(false)}
          className="absolute top-4 right-4 md:hidden p-2 hover:bg-white/10 rounded-xl transition-all duration-300 z-10"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>

        {/* Scrollable Content Area */}
        <div className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden custom-scroll">
          {/* User Profile Section - No scroll here */}
          <div className="relative pt-8 pb-6 px-5 border-b border-white/10 flex-shrink-0">
            {/* Decorative gradient line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"></div>
            
            <div className="flex flex-col items-center">
              {/* Avatar with ring */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-md opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img
                  src={user?.imageUrl}
                  alt="user avatar"
                  className="relative w-20 h-20 rounded-full border-2 border-white/20 object-cover cursor-pointer transition-transform duration-300 group-hover:scale-105"
                  onClick={openUserProfile}
                />
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900"></div>
              </div>
              
              <h1 className="mt-3 text-lg font-bold text-white text-center">
                {user?.fullName}
              </h1>
              <p className="text-xs text-gray-400 mt-1">{getGreeting()}! 👋</p>
              
              {/* Plan Badge */}
              <div className="mt-3 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30">
                <Protect plan="premium" fallback={
                  <span className="text-xs font-medium text-gray-300 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-yellow-500" />
                    Free Plan
                  </span>
                }>
                  <span className="text-xs font-medium text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text flex items-center gap-1">
                    <Crown className="w-3 h-3 text-yellow-500" />
                    Premium Plan
                  </span>
                </Protect>
              </div>
            </div>
          </div>

          {/* Navigation Items - Scrollable only if needed */}
          <div className="flex-1 px-4 py-6">
            <div className="mb-4 px-3">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Main Menu
              </p>
            </div>
            
            <div className="space-y-1">
              {navItems.map(({ to, label, Icon, color }) => {
                const isActive = location.pathname === to || (to === "/ai" && location.pathname === "/ai");
                return (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={() => setSidebar(false)}
                    className={`
                      relative group flex items-center gap-3 px-3 py-2.5 rounded-xl
                      transition-all duration-300 overflow-hidden
                      ${isActive 
                        ? "bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-white" 
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                      }
                    `}
                  >
                    {/* Active indicator */}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-r-full"></div>
                    )}
                    
                    {/* Icon with gradient on hover */}
                    <div className={`relative p-1.5 rounded-lg transition-all duration-300 ${
                      isActive ? "bg-gradient-to-r from-purple-500 to-pink-500" : "bg-white/5 group-hover:bg-white/10"
                    }`}>
                      <Icon className={`w-4 h-4 transition-all duration-300 ${
                        isActive ? "text-white" : "text-gray-400 group-hover:text-white"
                      }`} />
                    </div>
                    
                    <span className="text-sm font-medium flex-1">{label}</span>
                    
                    {/* Tooltip on hover - Only on large screens */}
                    <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 rounded text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-50 hidden lg:block">
                      {label}
                    </div>
                  </NavLink>
                );
              })}
            </div>

            {/* Divider */}
            <div className="my-6 px-3">
              <div className="border-t border-white/10"></div>
            </div>

            {/* Support Section */}
            <div className="space-y-1">
              <div className="px-3 mb-2">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Support
                </p>
              </div>
              
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 group">
                <div className="p-1.5 rounded-lg bg-white/5 group-hover:bg-white/10">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Help Center</span>
              </button>
              
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 group">
                <div className="p-1.5 rounded-lg bg-white/5 group-hover:bg-white/10">
                  <Settings className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Settings</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Section - Fixed at bottom, no scroll */}
        <div className="border-t border-white/10 p-4 flex-shrink-0">
          {/* Usage Stats */}
          <div className="mb-4 p-3 rounded-xl bg-white/5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400">API Usage</span>
              <span className="text-xs text-purple-400 font-medium">85%</span>
            </div>
            <div className="w-full h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: "85%" }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">425 / 500 credits used</p>
          </div>
          
          {/* User Actions */}
          <div className="flex items-center gap-3">
            <div
              onClick={openUserProfile}
              className="flex-1 flex items-center gap-3 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
            >
              <img 
                src={user?.imageUrl} 
                className="w-8 h-8 rounded-full object-cover" 
                alt="" 
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{user?.fullName}</p>
                <p className="text-xs text-gray-500 truncate">View Profile</p>
              </div>
            </div>
            
            <button
              onClick={signOut}
              className="p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 transition-all duration-300 group"
            >
              <LogOut className="w-4.5 h-4.5 text-red-400 group-hover:text-red-300 transition-colors" />
            </button>
          </div>
          
          {/* Version Info */}
          <div className="mt-3 text-center">
            <p className="text-[10px] text-gray-600">MagicAI v2.0.0</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;