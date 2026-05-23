"use client";

import { useEffect, useState } from "react";
import { getHealth } from "@/lib/api";
import { FiActivity, FiDatabase, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { motion } from "framer-motion";

export default function HealthPage() {
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHealth();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchHealth = async () => {
    try {
      const data = await getHealth();
      setHealth(data);
    } catch (err: any) {
      console.error(err);
      // Even if it throws an error due to 503, the response data might be available.
      // fetchApi throws an error when !response.ok, which handles 503.
      // We might need to adjust fetchApi to return the error body for 503.
      setHealth({ status: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  };

  if (loading && !health) {
    return <div className="p-10 flex justify-center items-center h-full"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div></div>;
  }

  const isHealthy = health?.status === "ok";

  return (
    <div className="p-10 max-w-5xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white tracking-tight">System Health</h1>
        <p className="text-text/60 mt-2">Real-time status of backend services</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`p-8 rounded-3xl border border-border/50 flex flex-col md:flex-row items-center justify-between gap-6 ${isHealthy ? 'bg-success/5 border-success/20' : 'bg-error/5 border-error/20'}`}
      >
        <div className="flex items-center gap-6">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center ${isHealthy ? 'bg-success/20 text-success' : 'bg-error/20 text-error'} shadow-lg`}>
            {isHealthy ? <FiCheckCircle className="w-10 h-10" /> : <FiAlertCircle className="w-10 h-10" />}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">
              {isHealthy ? "All Systems Operational" : "System Issues Detected"}
            </h2>
            <p className="text-text/60">Last checked: {new Date().toLocaleTimeString()}</p>
          </div>
        </div>
        
        <div className={`px-6 py-3 rounded-xl border font-mono ${isHealthy ? 'bg-success/10 border-success/30 text-success' : 'bg-error/10 border-error/30 text-error'}`}>
          Status: {health?.status?.toUpperCase() || "UNKNOWN"}
        </div>
      </motion.div>

      {health?.details && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-surface/50 p-6 rounded-2xl border border-border/50 backdrop-blur-sm"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold flex items-center gap-2 text-white">
                <FiDatabase className="text-primary" /> Database
              </h3>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${health.details.database?.status === 'up' ? 'bg-success/20 text-success' : 'bg-error/20 text-error'}`}>
                {health.details.database?.status === 'up' ? 'UP' : 'DOWN'}
              </span>
            </div>
            {health.details.database?.message && (
              <p className="text-sm text-text/60 mt-2">{health.details.database.message}</p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-surface/50 p-6 rounded-2xl border border-border/50 backdrop-blur-sm"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold flex items-center gap-2 text-white">
                <FiActivity className="text-primary" /> API Server
              </h3>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-success/20 text-success">
                UP
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
