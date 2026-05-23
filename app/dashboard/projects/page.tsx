"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiPlus, FiTrash2, FiActivity, FiKey, FiBox } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useGetProjects } from "@/app/api/projects/getProjects";
import { useCreateProject } from "@/app/api/projects/createProject";
import { useDeleteProject } from "@/app/api/projects/deleteProject";
export default function ProjectsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProject, setNewProject] = useState({ name: "", description: "", alertThreshold: 500, alertEmail: "" });
  const { data: projects, isLoading: projectsLoading, error: projectsError } = useGetProjects()

  const { mutate: createProject, isPending } = useCreateProject()
  const { mutate: deleteProject, isPending: deletePending } = useDeleteProject()



  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createProject(newProject);
      setIsModalOpen(false);
      setNewProject({ name: "", description: "", alertThreshold: 500, alertEmail: "" });
      // fetchProjects();
    } catch (err: any) {
      alert("Failed to create project: " + err.message);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteProject(id);
    } catch (err: any) {
      alert("Failed to delete project: " + err.message);
    }
  };

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Your Projects</h1>
          <p className="text-text/60 mt-2">Manage your monitored applications and services</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary hover:bg-primary/90 text-background font-medium px-6 py-3 rounded-full flex items-center gap-2 transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(255,126,0,0.3)]"
        >
          <FiPlus className="w-5 h-5" />
          New Project
        </button>
      </div>

      {projectsError && (
        <div className="bg-error/10 border border-error/20 text-error p-4 rounded-xl mb-8">
          {projectsError.message}
        </div>
      )}

      {projectsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 bg-surface/50 border border-border/50 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : !projects || projects.length === 0 ? (
        <div className="bg-surface/30 border border-border/50 rounded-3xl p-16 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <FiBox className="w-10 h-10 text-primary" />
          </div>
          <h3 className="text-2xl font-semibold text-white mb-2">No projects found</h3>
          <p className="text-text/60 max-w-md mb-8">Get started by creating your first project to monitor API latency and deployments.</p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-surface border border-border hover:border-primary/50 text-white px-6 py-3 rounded-full transition-all"
          >
            Create Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {projects.map((project: any) => (
              <motion.div
                key={project?.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-surface/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 rounded-2xl p-6 transition-all group relative overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-10 -mt-10 transition-all group-hover:bg-primary/10" />

                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div className="w-12 h-12 bg-background border border-border/80 rounded-xl flex items-center justify-center shadow-lg">
                    <FiActivity className="w-6 h-6 text-primary" />
                  </div>
                  <button
                    onClick={() => { handleDelete(project?.id) }}
                    disabled={deletePending}
                    className="p-2 text-text/40 hover:text-error hover:bg-error/10 rounded-lg transition-all"
                  >
                    <FiTrash2 className="w-5 h-5" />
                  </button>
                </div>

                <Link href={`/dashboard/projects/${project.id}`} className="relative z-10 flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary transition-colors">{project.name}</h3>
                  <p className="text-text/60 text-sm line-clamp-2 mb-6">{project.description}</p>

                  <div className="mt-auto space-y-3">
                    <div className="flex items-center justify-between text-xs p-3 bg-background/50 rounded-lg border border-border/50">
                      <span className="text-text/50 flex items-center gap-1.5"><FiKey /> API Key</span>
                      <span className="font-mono text-primary/80">{project.apiKey.substring(0, 8)}...</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Create Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-surface border border-border rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Create New Project</h2>
                <form onSubmit={handleCreate} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-text/80 mb-2">Project Name</label>
                    <input
                      type="text"
                      required
                      value={newProject.name}

                      onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                      placeholder="e.g. Production API"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text/80 mb-2">Description</label>
                    <textarea
                      required
                      value={newProject.description}
                      onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all h-24 resize-none"
                      placeholder="What does this project monitor?"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text/80 mb-2">Alert Threshold (ms)</label>
                      <input
                        type="number"
                        required
                        value={newProject.alertThreshold}
                        onChange={(e) => setNewProject({ ...newProject, alertThreshold: Number(e.target.value) })}
                        className="w-full bg-background border border-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text/80 mb-2">Alert Email</label>
                      <input
                        type="email"
                        required
                        value={newProject.alertEmail}
                        onChange={(e) => setNewProject({ ...newProject, alertEmail: e.target.value })}
                        className="w-full bg-background border border-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                        placeholder="admin@example.com"
                      />
                    </div>
                  </div>
                  <div className="flex gap-3 pt-4 mt-6 border-t border-border/50">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 py-3 rounded-xl border border-border text-text hover:bg-surface-light transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isPending}
                      className="flex-1 py-3 rounded-xl bg-primary text-background font-medium hover:bg-primary/90 transition-all"
                    >
                      {isPending ? "Creating..." : "Create Project"}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
