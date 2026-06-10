"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useGetProject } from "@/app/api/projects/getProject";
import { useGetMetrics, Metric } from "@/app/api/metrics/getMetrics";
import { FiActivity, FiCpu, FiClock, FiServer, FiAlertCircle, FiDroplet } from "react-icons/fi";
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
import { useGetDeployments } from "@/app/api/deployments/getDeployments";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function ProjectDetails() {
  const params = useParams();
  const projectId = params?.id as string;

  const { data: project, error: projectError, isLoading: loading } = useGetProject(projectId);
  const { data: deployments = [], error: deploymentsError } = useGetDeployments(projectId);

  const [currentPage, setCurrentPage] = useState(1);
  const [currentLimit, setCurrentLimit] = useState(50);

  const { data: metricsResponse = { data: [], total: 0, page: 1, limit: 50 }, error: metricsError, isLoading: metricsLoading } = useGetMetrics(projectId, currentPage, currentLimit);
  const metrics = metricsResponse.data;


  // Filter metrics by type
  const latencyMetrics = metrics.filter((m: Metric) => m.type === "latency");
  const cpuMetrics = metrics.filter((m: Metric) => m.type === "cpu");
  const ramMetrics = metrics.filter((m: Metric) => m.type === "ram");

  const avgValue = (arr: Metric[]) =>
    arr.length ? (arr.reduce((acc, m) => acc + m.value, 0) / arr.length).toFixed(1) : "—";

  // Chart: last 20 latency metrics (oldest first for left-to-right time flow)
  const latencySlice = [...latencyMetrics].reverse().slice(-20);

  const chartData = {
    labels: latencySlice.map((m: Metric) => new Date(m.timestamp).toLocaleTimeString()),
    datasets: [
      {
        label: "Latency (ms)",
        data: latencySlice.map((m: Metric) => m.value),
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
        grid: { color: "rgba(255, 255, 255, 0.06)" },
        ticks: { color: "rgba(255, 255, 255, 0.5)" },
      },
      x: {
        grid: { display: false },
        ticks: { color: "rgba(255, 255, 255, 0.5)" },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx: any) => `${ctx.parsed.y} ms`,
        },
      },
    },
  };

  if (loading) {
    return (
      <div className="p-10 flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary" />
      </div>
    );
  }

  if (projectError || !project) {
    return (
      <div className="p-10 text-center text-error">
        {projectError?.message ?? "Project not found."}
      </div>
    );
  }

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

      {metricsError && (
        <div className="bg-error/10 border border-error/20 text-error p-4 rounded-xl text-sm">
          Failed to load metrics: {(metricsError as Error).message}
        </div>
      )}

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
              {metricsLoading && (
                <span className="text-xs text-text/50 animate-pulse">Refreshing…</span>
              )}
            </div>
            {latencyMetrics.length > 0 ? (
              <div className="h-[280px]">
                <Line data={chartData} options={chartOptions} />
              </div>
            ) : (
              <div className="h-[280px] flex flex-col items-center justify-center border-2 border-dashed border-border/50 rounded-xl gap-2">
                <FiAlertCircle className="text-text/40 w-6 h-6" />
                <p className="text-text/50 text-sm">No latency metrics available yet</p>
              </div>
            )}
          </motion.div>

          {/* Metrics Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-surface/50 p-5 rounded-2xl border border-border/50 flex flex-col gap-2">
              <span className="text-text/50 flex items-center gap-2"><FiCpu /> Avg CPU</span>
              <span className="text-2xl font-semibold text-white">
                {cpuMetrics.length ? `${avgValue(cpuMetrics)}%` : "—"}
              </span>
              <span className="text-xs text-text/40">{cpuMetrics.length} samples</span>
            </div>
            <div className="bg-surface/50 p-5 rounded-2xl border border-border/50 flex flex-col gap-2">
              <span className="text-text/50 flex items-center gap-2"><FiDroplet /> Avg RAM</span>
              <span className="text-2xl font-semibold text-white">
                {ramMetrics.length ? `${avgValue(ramMetrics)}%` : "—"}
              </span>
              <span className="text-xs text-text/40">{ramMetrics.length} samples</span>
            </div>
            <div className="bg-surface/50 p-5 rounded-2xl border border-border/50 flex flex-col gap-2">
              <span className="text-text/50 flex items-center gap-2"><FiClock /> Avg Latency</span>
              <span className="text-2xl font-semibold text-white">
                {latencyMetrics.length ? `${avgValue(latencyMetrics)}ms` : "—"}
              </span>
              <span className="text-xs text-text/40">{latencyMetrics.length} samples</span>
            </div>
          </div>

          {/* Pagination Controls */}
          {metricsResponse && metricsResponse.total > 0 && (
            <div className="bg-surface/50 p-4 rounded-2xl border border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-text/70">
                Page {metricsResponse.page} of {Math.ceil(metricsResponse.total / metricsResponse.limit) || 1} | Total: {metricsResponse.total} metrics
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <label htmlFor="limit" className="text-sm text-text/70">Per page:</label>
                  <select 
                    id="limit"
                    value={currentLimit}
                    onChange={(e) => {
                      setCurrentLimit(Number(e.target.value));
                      setCurrentPage(1); // Reset to page 1 on limit change
                    }}
                    className="bg-background border border-border/50 rounded-lg text-sm text-white px-2 py-1 outline-none"
                  >
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-lg bg-primary/20 border border-primary/50 text-primary disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/30 transition"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setCurrentPage(prev => prev + 1)}
                    disabled={currentPage >= Math.ceil(metricsResponse.total / metricsResponse.limit) || metricsResponse.data.length === 0}
                    className="px-4 py-2 rounded-lg bg-primary/20 border border-primary/50 text-primary disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/30 transition"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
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
