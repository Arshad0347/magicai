import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  Server, 
  Database, 
  Cpu,
  Zap,
  Bell,
  Globe,
  Shield,
  TrendingUp,
  Calendar,
  ChevronRight,
  RefreshCw,
  XCircle,
  Loader2,
  BarChart3,
  Users,
  Mail,
  MessageCircle,
  Twitter
} from 'lucide-react';

const Status = () => {
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState(null);

  // System components status
  const [components, setComponents] = useState([
    {
      id: 1,
      name: "API Gateway",
      description: "Main API endpoint for all services",
      status: "operational",
      uptime: "99.99%",
      latency: "45ms",
      icon: Server,
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      name: "AI Article Writer",
      description: "Article generation service",
      status: "operational",
      uptime: "99.95%",
      latency: "2.3s",
      icon: Cpu,
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      name: "Image Generation",
      description: "AI image generation service",
      status: "operational",
      uptime: "99.92%",
      latency: "3.1s",
      icon: Zap,
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 4,
      name: "Background Removal",
      description: "Image background removal service",
      status: "operational",
      uptime: "99.98%",
      latency: "1.2s",
      icon: Server,
      color: "from-orange-500 to-red-500"
    },
    {
      id: 5,
      name: "Database",
      description: "Primary database cluster",
      status: "operational",
      uptime: "99.99%",
      latency: "12ms",
      icon: Database,
      color: "from-cyan-500 to-blue-500"
    },
    {
      id: 6,
      name: "Authentication",
      description: "User authentication service",
      status: "operational",
      uptime: "99.99%",
      latency: "89ms",
      icon: Shield,
      color: "from-indigo-500 to-purple-500"
    }
  ]);

  // Incident history
  const [incidents, setIncidents] = useState([
    {
      id: 1,
      title: "API Latency Issues",
      status: "resolved",
      date: "April 4, 2025",
      resolvedAt: "April 4, 2025 14:30 UTC",
      duration: "45 minutes",
      description: "We experienced increased API latency due to high traffic volume. The issue has been resolved and performance is back to normal.",
      updates: [
        { time: "14:30 UTC", message: "Issue has been fully resolved. All systems operational.", status: "resolved" },
        { time: "13:45 UTC", message: "Identified the cause and implementing fix.", status: "investigating" },
        { time: "13:15 UTC", message: "Investigating reports of increased API latency.", status: "investigating" }
      ],
      affected: ["API Gateway", "AI Article Writer"]
    },
    {
      id: 2,
      title: "Image Generation Slowdown",
      status: "resolved",
      date: "March 28, 2025",
      resolvedAt: "March 28, 2025 10:20 UTC",
      duration: "30 minutes",
      description: "Image generation service experienced temporary slowdowns due to model update. Service has been restored.",
      updates: [
        { time: "10:20 UTC", message: "Service restored. Image generation working normally.", status: "resolved" },
        { time: "09:50 UTC", message: "Identified issue related to model update. Working on fix.", status: "investigating" }
      ],
      affected: ["Image Generation"]
    }
  ]);

  // Uptime data for chart (last 7 days)
  const uptimeData = [
    { day: "Mon", uptime: 100 },
    { day: "Tue", uptime: 99.99 },
    { day: "Wed", uptime: 100 },
    { day: "Thu", uptime: 99.95 },
    { day: "Fri", uptime: 100 },
    { day: "Sat", uptime: 100 },
    { day: "Sun", uptime: 99.99 }
  ];

  const refreshData = () => {
    setRefreshing(true);
    // Simulate API refresh
    setTimeout(() => {
      setLastUpdated(new Date());
      setRefreshing(false);
    }, 1000);
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'operational':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium">
            <CheckCircle className="w-3 h-3" />
            Operational
          </span>
        );
      case 'degraded':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-xs font-medium">
            <AlertCircle className="w-3 h-3" />
            Degraded
          </span>
        );
      case 'outage':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-medium">
            <XCircle className="w-3 h-3" />
            Outage
          </span>
        );
      default:
        return null;
    }
  };

  const getIncidentBadge = (status) => {
    switch(status) {
      case 'resolved':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium">
            <CheckCircle className="w-3 h-3" />
            Resolved
          </span>
        );
      case 'investigating':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-xs font-medium">
            <AlertCircle className="w-3 h-3" />
            Investigating
          </span>
        );
      case 'monitoring':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-medium">
            <Activity className="w-3 h-3" />
            Monitoring
          </span>
        );
      default:
        return null;
    }
  };

  const overallStatus = components.every(c => c.status === 'operational') ? 'All Systems Operational' : 'Some Systems Degraded';
  const overallColor = components.every(c => c.status === 'operational') ? 'text-green-500' : 'text-yellow-500';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">MagicAI Status</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">System Status Dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full animate-pulse ${components.every(c => c.status === 'operational') ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                <span className={`text-sm font-medium ${overallColor}`}>{overallStatus}</span>
              </div>
              
              <button
                onClick={refreshData}
                disabled={refreshing}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
              >
                {refreshing ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <RefreshCw className="w-4 h-4" />
                )}
                <span className="text-sm">Refresh</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Last Updated */}
        <div className="text-center mb-8">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Last updated: {lastUpdated.toLocaleString()}
          </p>
        </div>

        {/* Uptime Stats */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-5 h-5 text-purple-500" />
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Uptime Over Last 7 Days</h2>
          </div>
          <div className="flex items-end justify-between gap-2 h-32">
            {uptimeData.map((data, idx) => (
              <div key={idx} className="flex-1 text-center">
                <div 
                  className="bg-gradient-to-t from-green-500 to-emerald-500 rounded-lg transition-all duration-300 hover:scale-105"
                  style={{ height: `${data.uptime}px` }}
                ></div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{data.day}</p>
                <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{data.uptime}%</p>
              </div>
            ))}
          </div>
        </div>

        {/* Components Status */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden mb-8">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <Server className="w-5 h-5 text-purple-500" />
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white">System Components</h2>
            </div>
          </div>
          
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {components.map((component) => {
              const Icon = component.icon;
              return (
                <div key={component.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${component.color} flex-shrink-0`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 dark:text-white">{component.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{component.description}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Uptime</p>
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{component.uptime}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Latency</p>
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{component.latency}</p>
                        </div>
                      </div>
                      {getStatusBadge(component.status)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Incident History */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-purple-500" />
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Incident History</h2>
            </div>
          </div>
          
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {incidents.map((incident) => (
              <div key={incident.id} className="p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap mb-2">
                      <h3 className="font-semibold text-gray-800 dark:text-white">{incident.title}</h3>
                      {getIncidentBadge(incident.status)}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{incident.description}</p>
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {incident.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Duration: {incident.duration}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedIncident(selectedIncident?.id === incident.id ? null : incident)}
                    className="text-purple-600 dark:text-purple-400 text-sm font-medium hover:underline"
                  >
                    {selectedIncident?.id === incident.id ? 'Hide Details' : 'View Details'}
                  </button>
                </div>
                
                {selectedIncident?.id === incident.id && (
                  <div className="mt-4 pl-4 border-l-2 border-purple-500 space-y-3">
                    {incident.updates.map((update, idx) => (
                      <div key={idx} className="flex gap-3">
                        <div className="flex-shrink-0">
                          {update.status === 'resolved' ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : (
                            <AlertCircle className="w-4 h-4 text-yellow-500" />
                          )}
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{update.time}</p>
                          <p className="text-sm text-gray-700 dark:text-gray-300">{update.message}</p>
                        </div>
                      </div>
                    ))}
                    <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <strong>Affected Components:</strong> {incident.affected.join(', ')}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Subscribe Section */}
        <div className="mt-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Bell className="w-8 h-8" />
              <div>
                <h3 className="font-semibold text-lg">Get Status Updates</h3>
                <p className="text-white/80 text-sm">Subscribe to receive notifications about incidents and maintenance</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg font-medium hover:bg-white/30 transition-all">
                <Mail className="w-4 h-4" />
                Email
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg font-medium hover:bg-white/30 transition-all">
                <MessageCircle className="w-4 h-4" />
                Webhook
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg font-medium hover:bg-white/30 transition-all">
                <Twitter className="w-4 h-4" />
                Twitter
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Data updates every 5 minutes • History maintained for 90 days
          </p>
        </div>
      </div>

      {/* Incident Modal */}
      {selectedIncident && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">{selectedIncident.title}</h3>
                <button
                  onClick={() => setSelectedIncident(null)}
                  className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <XCircle className="w-5 h-5 text-gray-500" />
                </button>
              </div>
            </div>
            <div className="p-6">
              {/* Incident details */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Status;

