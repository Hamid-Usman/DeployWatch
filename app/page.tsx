"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FiActivity,
  FiZap,
  FiShield,
  FiTrendingUp,
  FiBox,
  FiClock,
  FiArrowRight,
  FiGithub,
  FiBarChart2,
  FiLayers,
} from "react-icons/fi";

/* ───────── simple fade-in wrapper ───────── */
function FadeIn({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/* ───────── feature card ───────── */
function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 10px 25px rgba(184, 184, 184, 0.1)" }}
      transition={{ duration: 0.2 }}
      className="hover:bg-primary/10 p-6 border border-border/30 rounded-lg hover:border-border/60 transition-colors"
    >
      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <h3 className="text-lg font-semibold text-text mb-2">{title}</h3>
      <p className="text-text/60 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}

/* ───────── stat pill ───────── */
function StatPill({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
        {value}
      </div>
      <div className="text-text/50 text-sm uppercase tracking-wide">
        {label}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════ */
export default function Home() {
  return (
    <main className="bg-background text-text">
      {/* ━━━ NAV ━━━ */}
      <header className="border-b border-border/30 bg-background sticky top-0 z-50 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <FiZap className="w-4 h-4 text-background" />
            </div>
            <span className="text-lg font-bold text-text">Helios</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm text-text/60">
            <a href="#features" className="hover:text-text transition-colors">Features</a>
            <a href="#metrics" className="hover:text-text transition-colors">Metrics</a>
            <a href="#workflow" className="hover:text-text transition-colors">How it works</a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text transition-colors flex items-center gap-1"
            >
              <FiGithub className="w-4 h-4" /> GitHub
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="text-sm text-text/70 hover:text-text transition-colors px-4 py-2"
            >
              Sign In
            </Link>
            <Link
              href="/auth/register"
              className="text-sm bg-primary hover:bg-primary/90 text-background font-medium px-4 py-2 rounded transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* ━━━ HERO ━━━ */}
      <section className="py-24 md:py-32">
        <FadeIn>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-center">
              <div className="text-center lg:text-left">
                <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                  Deployment observability
                </span>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight mt-4">
                  Monitor Every Release with Full Visibility
                </h1>
                <p className="text-lg md:text-xl text-text/60 mb-8 max-w-2xl lg:max-w-none">
                  Track latency, catch regressions, and understand what changed across your stack before your users feel it.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                  <motion.div whileHover={{ scale: 1.09, rotate: 3 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.6 }}>
                    <Link
                      href="/auth/register"
                      className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-background font-semibold px-8 py-3 rounded transition-colors"
                    >
                      Start Monitoring
                      <FiArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }}>
                    <Link
                      href="/auth/login"
                      className="flex items-center gap-2 text-text border border-border/40 hover:border-text px-8 py-3 rounded transition-colors"
                    >
                      Sign In
                    </Link>
                  </motion.div>
                </div>
              </div>

              {/* <div className="relative">
                <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top,rgba(95,98,255,0.12),transparent_25%)]" />
                <div className="relative overflow-hidden rounded-3xl border border-border/30 bg-surface/50 p-6 shadow-xl">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-text/50">Live pipeline</p>
                      <h3 className="text-lg font-semibold text-text">Production overview</h3>
                    </div>
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-500">
                      Healthy
                    </span>
                  </div>

                  <div className="relative">
                    <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-px bg-gradient-to-b from-primary/20 via-primary/10 to-transparent" />
                    <div className="grid gap-4">
                      <div className="relative rounded-2xl border border-border/30 bg-background p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
                          <FiBarChart2 className="w-3.5 h-3.5" />
                          Metrics
                        </div>
                        <div className="mt-3 flex items-end gap-1 h-16">
                          {[35, 55, 48, 68, 74, 88].map((height, idx) => (
                            <div key={idx} className="flex-1 rounded-t bg-gradient-to-t from-primary/80 to-primary/30" style={{ height: `${height}%` }} />
                          ))}
                        </div>
                      </div>

                      <div className="relative mx-auto flex max-w-sm items-center justify-center">
                        <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/20 bg-primary/5" />
                        <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-background">
                          <FiActivity className="w-6 h-6" />
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl border border-border/30 bg-background p-4">
                          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                            <FiShield className="w-4 h-4" />
                            Reliability
                          </div>
                          <p className="mt-2 text-sm text-text/60">Alert thresholds and incident correlation</p>
                        </div>
                        <div className="rounded-2xl border border-border/30 bg-background p-4">
                          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                            <FiTrendingUp className="w-4 h-4" />
                            Trends
                          </div>
                          <p className="mt-2 text-sm text-text/60">Regression signals across releases</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ━━━ STATS ━━━ */}
      <section id="metrics" className="py-16 border-y border-border/30 bg-surface/50">
        <FadeIn>
          <div className="max-w-4xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              <StatPill value="99.9%" label="Uptime SLA" />
              <StatPill value="<50ms" label="Avg Latency" />
              <StatPill value="10K+" label="Deployments Tracked" />
              <StatPill value="24/7" label="Real-time Alerts" />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ━━━ OBSERVABILITY BRANCHES ━━━ */}
      <section className="py-24 md:py-32">
        <FadeIn>
          <div className="max-w-6xl mx-auto px-6">
            <div className="relative overflow-hidden rounded-3xl border border-border/30 bg-surface/40 p-8 md:p-12">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(95,98,255,0.08),transparent_30%)]" />
              <div className="relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                    Observability stack
                  </span>
                  <h2 className="mt-4 text-3xl md:text-4xl font-bold">
                    See every signal from one place
                  </h2>
                  <p className="mt-3 text-text/60">
                    Trace performance, surface incidents, and understand the health of every deployment path.
                  </p>
                </div>

                <div className="relative mt-8">
                  <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/20 via-primary/10 to-transparent" />
                  <div className="grid gap-6 md:grid-cols-3">
                    <div className="relative">
                      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/20 via-primary/10 to-transparent" />
                      <div className="rounded-2xl hover:border border-primary/30 bg-background hover:bg-primary/5 p-6 shadow-sm text-center transition">
                        <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                          
                          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-background">
                            <FiBarChart2 className="w-4 h-4" />
                            
                          </div>
                        </div>
                        <h3 className="mt-3 text-base font-semibold text-text">Helios Metrics</h3>
                        <p className="mt-2 text-sm text-text/60">
                          Latency, throughput, saturation, and trends in real time.
                        </p>
                      </div>
                    </div>
                    <div className="relative z-10">
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/20 via-primary/10 to-transparent" />
                      <div className="rounded-2xl hover:border border-primary/30 bg-background hover:bg-primary/5 p-6 shadow-sm text-center transition">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-background">
                          <FiActivity className="w-5 h-5" />
                        </div>
                        <h3 className="mt-3 text-base font-semibold text-text">Helios Core</h3>
                        <p className="mt-1 text-sm text-text/60">
                          Correlate deployments, incidents, and performance in one view.
                        </p>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/20 via-primary/10 to-transparent" />
                      <div className="rounded-2xl hover:border border-primary/30 bg-background hover:bg-primary/5 p-6 shadow-sm text-center transition">
                        <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                          
                          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-background">
                            <FiShield className="w-4 h-4" />
                          </div>
                        </div>
                        <h3 className="mt-3 text-base font-semibold text-text">Reliability</h3>
                        <p className="mt-2 text-sm text-text/60">
                          Outage detection, threshold alerts, and regression signals.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ━━━ FEATURES ━━━ */}
      <section id="features" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Everything you need
              </h2>
              <p className="text-text/60 max-w-2xl">
                Helios covers the complete deployment monitoring lifecycle, from real-time metrics to intelligent alerting.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FadeIn delay={0}>
              <FeatureCard
                icon={FiActivity}
                title="Real-time Monitoring"
                description="Track API latency, error rates, and response times with sub-second precision across all services."
              />
            </FadeIn>
            <FadeIn delay={0.1}>
              <FeatureCard
                icon={FiZap}
                title="Instant Alerts"
                description="Get notified when metrics cross thresholds. Email, Slack, or webhooks—your choice."
              />
            </FadeIn>
            <FadeIn delay={0.2}>
              <FeatureCard
                icon={FiShield}
                title="Regression Detection"
                description="Automatically compare pre and post-deploy metrics to catch performance issues early."
              />
            </FadeIn>
            <FadeIn delay={0.3}>
              <FeatureCard
                icon={FiBarChart2}
                title="Rich Analytics"
                description="Interactive charts, percentile breakdowns, and historical trends in one place."
              />
            </FadeIn>
            <FadeIn delay={0.4}>
              <FeatureCard
                icon={FiLayers}
                title="Multi-Project Support"
                description="Monitor multiple services from a single dashboard. Each project gets its own API key."
              />
            </FadeIn>
            <FadeIn delay={0.5}>
              <FeatureCard
                icon={FiTrendingUp}
                title="Trend Analysis"
                description="Predict capacity needs and spot degradation patterns using historical data."
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ━━━ HOW IT WORKS ━━━ */}
      <section id="workflow" className="py-24 md:py-32 bg-surface/50">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn>
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Get started in three steps
              </h2>
              <p className="text-text/60">
                From setup to insights in just a few minutes.
              </p>
            </div>
          </FadeIn>

          <div className="space-y-8">
            {[
              {
                step: "1",
                icon: FiBox,
                title: "Create a Project",
                desc: "Add your service and set latency thresholds. Get a unique API key instantly.",
              },
              {
                step: "2",
                icon: FiClock,
                title: "Send Metrics",
                desc: "Instrument your deployment pipeline to push latency and deploy events to Helios.",
              },
              {
                step: "3",
                icon: FiTrendingUp,
                title: "Gain Insights",
                desc: "Monitor real-time dashboards and get alerts when performance drifts.",
              },
            ].map((item, i) => (
              <FadeIn key={item.step} delay={i * 0.1}>
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 border border-primary/20">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-mono text-text/50 mb-1">STEP {item.step}</div>
                    <h3 className="text-lg font-semibold text-text mb-1">
                      {item.title}
                    </h3>
                    <p className="text-text/60 text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ CTA ━━━ */}
      <section className="py-24 md:py-32">
        <FadeIn>
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to get started?
            </h2>
            <p className="text-text/60 mb-8">
              Join teams using Helios to keep their deployments running smoothly.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
              <Link
                href="/auth/register"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-background font-semibold px-8 py-3 rounded transition-colors"
              >
                Get Started — It&apos;s Free
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </FadeIn>
      </section>

      {/* ━━━ FOOTER ━━━ */}
      <footer className="border-t border-border/30 py-12 bg-surface/30">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
              <FiZap className="w-3 h-3 text-background" />
            </div>
            <span className="font-semibold text-text">Helios</span>
          </div>

          <div className="flex items-center gap-6 text-xs text-text/50">
            <a href="#features" className="hover:text-text/70 transition-colors">
              Features
            </a>
            <a href="#metrics" className="hover:text-text/70 transition-colors">
              Metrics
            </a>
            <a href="#workflow" className="hover:text-text/70 transition-colors">
              How it works
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text/70 transition-colors"
            >
              GitHub
            </a>
          </div>

          <p className="text-xs text-text/40">
            &copy; {new Date().getFullYear()} Hamid
          </p>
        </div>
      </footer>
    </main>
  );
}
