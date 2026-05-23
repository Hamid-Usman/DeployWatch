"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getDeployments } from "@/lib/api";
import { getProject } from "@/app/api/projects/getProject";
import { getMetrics } from "@/app/api/metrics/getMetrics";
import { FiActivity, FiCpu, FiClock, FiServer, FiAlertCircle } from "react-icons/fi";
import { motion } from "framer-motion";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function ProjectDetails() {
  const params = useParams();
  const projectId = params?.id as string;

  const [project, setProject] = useState<any>(null);
  const [metrics, setMetrics] = useState<any[]>([]);
  const [deployments, setDeployments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (projectId) {
      fetchData();
    }
  }, [projectId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [projData, metData, depData] = await Promise.all([
        getProject(projectId),
        getMetrics(projectId).catch(() => []),
        getDeployments(projectId).catch(() => []),
      ]);
      setProject(projData);
      setMetrics(metData);
      setDeployments(depData);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-10 flex justify-center items-center h-full"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div></div>;
  }

  if (!project) {
    return <div className="p-10 text-center text-error">Project not found</div>;
  }

  // Chart Data preparation
  const chartData = {
    labels: metrics.slice(-20).map((m) => new Date(m.timestamp).toLocaleTimeString()),
    datasets: [
      {
        label: "Latency (ms)",
        data: metrics.slice(-20).map((m) => m.latency),
        borderColor: "#00C2FF",
        backgroundColor: "rgba(0, 194, 255, 0.1)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        grid: { color: "rgba(255, 255, 255, 0.05)" },
        ticks: { color: "rgba(255, 255, 255, 0.5)" },
      },
      x: {
        grid: { display: false },
        ticks: { color: "rgba(255, 255, 255, 0.5)" },
      },
    },
    plugins: {
      legend: { display: false },
    },
  };

  return (
    <div className="p-10 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-surface/50 p-8 rounded-3xl border border-border/50 backdrop-blur-sm">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">{project.name}</h1>
          <p className="text-text/70">{project.description}</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-background/80 px-4 py-2 rounded-xl border border-border/50">
            <p className="text-xs text-text/50 uppercase tracking-wider mb-1">API Key</p>
            <p className="font-mono text-primary text-sm">{project.apiKey}</p>
          </div>
          <div className="bg-background/80 px-4 py-2 rounded-xl border border-border/50">
            <p className="text-xs text-text/50 uppercase tracking-wider mb-1">Threshold</p>
            <p className="font-mono text-warning text-sm">{project.alertThreshold}ms</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Area */}
        <div className="lg:col-span-2 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface/50 p-6 rounded-3xl border border-border/50 backdrop-blur-sm h-96"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold flex items-center gap-2 text-white">
                <FiActivity className="text-primary" /> API Latency
              </h2>
            </div>
            {metrics.length > 0 ? (
              <div className="h-[280px]">
                <Line data={chartData} options={chartOptions} />
              </div>
            ) : (
              <div className="h-[280px] flex items-center justify-center border-2 border-dashed border-border/50 rounded-xl">
                <p className="text-text/50 flex items-center gap-2"><FiAlertCircle /> No metrics available yet</p>
              </div>
            )}
          </motion.div>

          {/* Metrics Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-surface/50 p-5 rounded-2xl border border-border/50 flex flex-col gap-2">
              <span className="text-text/50 flex items-center gap-2"><FiCpu /> Avg CPU</span>
              <span className="text-2xl font-semibold text-white">
                {metrics.length ? (metrics.reduce((acc, m) => acc + m.cpuUsage, 0) / metrics.length).toFixed(1) : 0}%
              </span>
            </div>
            <div className="bg-surface/50 p-5 rounded-2xl border border-border/50 flex flex-col gap-2">
              <span className="text-text/50 flex items-center gap-2"><FiServer /> Avg Memory</span>
              <span className="text-2xl font-semibold text-white">
                {metrics.length ? (metrics.reduce((acc, m) => acc + m.memoryUsage, 0) / metrics.length).toFixed(1) : 0}%
              </span>
            </div>
            <div className="bg-surface/50 p-5 rounded-2xl border border-border/50 flex flex-col gap-2">
              <span className="text-text/50 flex items-center gap-2"><FiClock /> Total Requests</span>
              <span className="text-2xl font-semibold text-white">{metrics.length}</span>
            </div>
          </div>
        </div>

        {/* Sidebar - Deployments */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-surface/50 p-6 rounded-3xl border border-border/50 backdrop-blur-sm min-h-[500px] flex flex-col"
          >
            <h2 className="text-xl font-semibold flex items-center gap-2 text-white mb-6">
              <FiServer className="text-primary" /> Recent Deployments
            </h2>

            <div className="flex-1 space-y-4 overflow-y-auto pr-2">
              {deployments.length > 0 ? (
                deployments.map((dep, idx) => (
                  <div key={dep.id || idx} className="p-4 bg-background/50 rounded-xl border border-border/50 relative pl-12 overflow-hidden">
                    {/* Timeline Line */}
                    <div className="absolute left-6 top-0 bottom-0 w-px bg-border/50" />
                    {/* Status Dot */}
                    <div className={`absolute left-5 top-6 w-2.5 h-2.5 rounded-full ${dep.status === 'success' ? 'bg-success shadow-[0_0_10px_rgba(34,197,94,0.5)]' : dep.status === 'failed' ? 'bg-error shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-warning shadow-[0_0_10px_rgba(245,158,11,0.5)]'}`} />

                    <p className="font-medium text-white mb-1">{dep.version}</p>
                    <p className="text-sm text-text/60">by {dep.deployedBy}</p>
                    <p className="text-xs text-text/40 mt-2">{new Date(dep.timestamp).toLocaleString()}</p>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-text/50 py-10 border-2 border-dashed border-border/50 rounded-xl">
                  <FiServer className="w-8 h-8 mb-2 opacity-50" />
                  <p>No deployments recorded</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
