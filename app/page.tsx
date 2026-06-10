"use client";

import Link from "next/link";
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
    <div className="p-6 border border-border/30 rounded-lg hover:border-border/60 transition-colors">
      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <h3 className="text-lg font-semibold text-text mb-2">{title}</h3>
      <p className="text-text/60 text-sm leading-relaxed">{description}</p>
    </div>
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
      <header className="border-b border-border/30 bg-background">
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
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Monitor Your Deployments in Real-Time
          </h1>
          <p className="text-lg md:text-xl text-text/60 mb-8 max-w-2xl mx-auto">
            Get instant visibility into latency, track performance regressions, and respond to issues before your users notice. Helios makes deployment monitoring simple.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/auth/register"
              className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-background font-semibold px-8 py-3 rounded transition-colors"
            >
              Start Monitoring
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/auth/login"
              className="flex items-center gap-2 text-text border border-border/40 hover:border-text px-8 py-3 rounded transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* ━━━ STATS ━━━ */}
      <section id="metrics" className="py-16 border-y border-border/30 bg-surface/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <StatPill value="99.9%" label="Uptime SLA" />
            <StatPill value="<50ms" label="Avg Latency" />
            <StatPill value="10K+" label="Deployments Tracked" />
            <StatPill value="24/7" label="Real-time Alerts" />
          </div>
        </div>
      </section>

      {/* ━━━ FEATURES ━━━ */}
      <section id="features" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything you need
            </h2>
            <p className="text-text/60 max-w-2xl">
              Helios covers the complete deployment monitoring lifecycle, from real-time metrics to intelligent alerting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={FiActivity}
              title="Real-time Monitoring"
              description="Track API latency, error rates, and response times with sub-second precision across all services."
            />
            <FeatureCard
              icon={FiZap}
              title="Instant Alerts"
              description="Get notified when metrics cross thresholds. Email, Slack, or webhooks—your choice."
            />
            <FeatureCard
              icon={FiShield}
              title="Regression Detection"
              description="Automatically compare pre and post-deploy metrics to catch performance issues early."
            />
            <FeatureCard
              icon={FiBarChart2}
              title="Rich Analytics"
              description="Interactive charts, percentile breakdowns, and historical trends in one place."
            />
            <FeatureCard
              icon={FiLayers}
              title="Multi-Project Support"
              description="Monitor multiple services from a single dashboard. Each project gets its own API key."
            />
            <FeatureCard
              icon={FiTrendingUp}
              title="Trend Analysis"
              description="Predict capacity needs and spot degradation patterns using historical data."
            />
          </div>
        </div>
      </section>

      {/* ━━━ HOW IT WORKS ━━━ */}
      <section id="workflow" className="py-24 md:py-32 bg-surface/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get started in three steps
            </h2>
            <p className="text-text/60">
              From setup to insights in just a few minutes.
            </p>
          </div>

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
            ].map((item) => (
              <div key={item.step} className="flex gap-6">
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
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ CTA ━━━ */}
      <section className="py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to get started?
          </h2>
          <p className="text-text/60 mb-8">
            Join teams using Helios to keep their deployments running smoothly.
          </p>
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-background font-semibold px-8 py-3 rounded transition-colors"
          >
            Get Started — It&apos;s Free
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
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
            &copy; {new Date().getFullYear()} Helios. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
