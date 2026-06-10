"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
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

/* ───────── tiny reusable animation wrapper ───────── */
function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ───────── floating orb background effect ───────── */
function FloatingOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* large warm glow */}
      <motion.div
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/8 blur-[120px]"
        animate={{ x: [0, 30, -20, 0], y: [0, -20, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      {/* secondary amber glow */}
      <motion.div
        className="absolute top-1/3 -left-20 w-[400px] h-[400px] rounded-full bg-warning/5 blur-[100px]"
        animate={{ x: [0, -30, 20, 0], y: [0, 40, -10, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />
      {/* bottom accent */}
      <motion.div
        className="absolute -bottom-32 left-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[140px]"
        animate={{ x: [0, 40, -30, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

/* ───────── animated grid pattern ───────── */
function GridPattern() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.03]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,126,0,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,126,0,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}

/* ───────── feature card ───────── */
function FeatureCard({
  icon: Icon,
  title,
  description,
  delay,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <FadeUp delay={delay}>
      <div className="group relative rounded-2xl border border-border/50 bg-surface/40 backdrop-blur-sm p-8 transition-all duration-500 hover:border-primary/30 hover:bg-surface/70 hover:shadow-[0_0_40px_rgba(255,126,0,0.06)]">
        <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-primary/5 blur-3xl -mr-6 -mt-6 transition-all duration-500 group-hover:bg-primary/10" />
        <div className="relative z-10">
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 transition-all duration-500 group-hover:bg-primary/20 group-hover:shadow-[0_0_20px_rgba(255,126,0,0.15)]">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-text mb-2">{title}</h3>
          <p className="text-text/50 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </FadeUp>
  );
}

/* ───────── stat pill ───────── */
function StatPill({
  value,
  label,
  delay,
}: {
  value: string;
  label: string;
  delay: number;
}) {
  return (
    <FadeUp delay={delay}>
      <div className="text-center px-6">
        <div className="text-4xl md:text-5xl font-bold text-primary mb-1">
          {value}
        </div>
        <div className="text-text/40 text-sm tracking-wide uppercase">
          {label}
        </div>
      </div>
    </FadeUp>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════ */
export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  /* parallax transforms */
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.95]);
  const orbParallax = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <main className="relative bg-background text-text overflow-x-hidden">
      {/* ━━━ NAV ━━━ */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <FiZap className="w-4 h-4 text-background" />
            </div>
            <span className="text-xl font-bold text-primary tracking-tight">
              Helios
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm text-text/60">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#metrics" className="hover:text-primary transition-colors">Metrics</a>
            <a href="#workflow" className="hover:text-primary transition-colors">How it works</a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors flex items-center gap-1.5"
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
              className="text-sm bg-primary hover:bg-primary/90 text-background font-medium px-5 py-2.5 rounded-full transition-all hover:shadow-[0_0_20px_rgba(255,126,0,0.25)]"
            >
              Get Started
            </Link>
          </div>
        </div>
      </motion.header>

      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center pt-20"
      >
        <GridPattern />
        <motion.div style={{ y: orbParallax }} className="absolute inset-0">
          <FloatingOrbs />
        </motion.div>

        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Under Development
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold leading-[1.08] tracking-tight mb-6"
          >
            Monitor Your Deploys.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-warning to-primary">
              Illuminate Performance.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-lg md:text-xl text-text/50 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Helios gives your team real-time visibility into every deployment.
            Track latency, catch regressions, and ship with confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/auth/register"
              className="group flex items-center gap-2 bg-primary hover:bg-primary/90 text-background font-semibold px-8 py-4 rounded-full text-base transition-all hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,126,0,0.3)]"
            >
              Start Monitoring
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/auth/login"
              className="flex items-center gap-2 text-text/70 hover:text-text border border-border/60 hover:border-primary/30 px-8 py-4 rounded-full text-base transition-all hover:bg-surface/50"
            >
              Sign In
            </Link>
          </motion.div>

          {/* scroll indicator */}
          {/* <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 rounded-full border-2 border-text/20 flex justify-center pt-2"
            >
              <motion.div className="w-1.5 h-1.5 rounded-full bg-primary" />
            </motion.div>
          </motion.div> */}
        </motion.div>
      </section>

      {/* ━━━ STATS BAR ━━━ */}
      <section id="metrics" className="relative py-16 border-y border-border/30">
        <div className="max-w-5xl mx-auto px-6 flex flex-wrap justify-center gap-12 md:gap-20">
          <StatPill value="99.9%" label="Uptime SLA" delay={0} />
          <StatPill value="<50ms" label="Avg Latency" delay={0.1} />
          <StatPill value="10K+" label="Deployments Tracked" delay={0.2} />
          {/* <StatPill value="24/7" label="Real-time Alerts" delay={0.3} /> */}
        </div>
      </section>

      {/* ━━━ FEATURES ━━━ */}
      <section id="features" className="relative py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <FadeUp className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-primary/80 font-medium">
              Features
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
              Everything you need to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-warning">
                ship&nbsp;faster
              </span>
            </h2>
            <p className="text-text/40 max-w-xl mx-auto">
              From deployment tracking to intelligent alerting, Helios covers the
              entire lifecycle of your production systems.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={FiActivity}
              title="Real-time Monitoring"
              description="Track API latency, error rates, and response times across all your services with sub-second precision."
              delay={0}
            />
            <FeatureCard
              icon={FiZap}
              title="Instant Alerts"
              description="Get notified the moment a metric crosses your defined thresholds. Email, Slack, or webhooks — your call."
              delay={0.1}
            />
            <FeatureCard
              icon={FiShield}
              title="Regression Detection"
              description="Automatically compare pre and post-deploy metrics to catch performance regressions before users notice."
              delay={0.2}
            />
            <FeatureCard
              icon={FiBarChart2}
              title="Rich Analytics"
              description="Interactive charts, percentile breakdowns, and historical trends give you the full picture at a glance."
              delay={0.3}
            />
            <FeatureCard
              icon={FiLayers}
              title="Multi-Project Support"
              description="Monitor dozens of services from a single dashboard. Each project gets its own API key and alert rules."
              delay={0.4}
            />
            <FeatureCard
              icon={FiTrendingUp}
              title="Trend Forecasting"
              description="Leverage historical data to predict capacity needs and spot degradation patterns early."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* ━━━ HOW IT WORKS ━━━ */}
      <section id="workflow" className="relative py-28 bg-surface/30">
        <GridPattern />
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10">
          <FadeUp className="text-center mb-20">
            <span className="text-xs uppercase tracking-[0.2em] text-primary/80 font-medium">
              How it works
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
              Three steps to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-warning">
                full visibility
              </span>
            </h2>
          </FadeUp>

          <div className="grid md:grid-cols-3 gap-10 md:gap-6">
            {[
              {
                step: "01",
                icon: FiBox,
                title: "Create a Project",
                desc: "Add your service, set latency thresholds, and receive a unique API key in seconds.",
              },
              {
                step: "02",
                icon: FiClock,
                title: "Send Metrics",
                desc: "Instrument your deployment pipeline to push latency and deploy events to Helios.",
              },
              {
                step: "03",
                icon: FiTrendingUp,
                title: "Gain Insights",
                desc: "Watch real-time dashboards light up. Get alerts when things drift. Ship with confidence.",
              },
            ].map((item, i) => (
              <FadeUp key={item.step} delay={i * 0.15}>
                <div className="relative group text-center md:text-left">
                  {/* connector line */}
                  {i < 2 && (
                    <div className="hidden md:block absolute top-8 left-[calc(100%_+_0px)] w-full h-[1px] bg-gradient-to-r from-border/60 to-transparent" />
                  )}
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 mb-5 transition-all group-hover:bg-primary/20 group-hover:shadow-[0_0_30px_rgba(255,126,0,0.12)]">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div className="text-xs text-primary/50 font-mono tracking-widest mb-2">
                    STEP {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-text mb-2">
                    {item.title}
                  </h3>
                  <p className="text-text/40 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ CTA ━━━ */}
      <section className="relative py-32">
        <FloatingOrbs />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <FadeUp>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Ready to see{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-warning">
                everything?
              </span>
            </h2>
            <p className="text-text/40 text-lg mb-10 max-w-lg mx-auto">
              Join hundreds of engineering teams who trust Helios to keep their
              deployments running smoothly.
            </p>
            <Link
              href="/auth/register"
              className="group inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-background font-semibold px-10 py-5 rounded-full text-lg transition-all hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(255,126,0,0.35)]"
            >
              Get Started — It&apos;s Free
              <FiArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ━━━ FOOTER ━━━ */}
      <footer className="border-t border-border/30 py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
              <FiZap className="w-3.5 h-3.5 text-background" />
            </div>
            <span className="text-sm font-semibold text-primary">Helios</span>
          </div>

          <div className="flex items-center gap-6 text-xs text-text/30">
            <a href="#features" className="hover:text-text/60 transition-colors">
              Features
            </a>
            <a href="#metrics" className="hover:text-text/60 transition-colors">
              Metrics
            </a>
            <a href="#workflow" className="hover:text-text/60 transition-colors">
              How it works
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text/60 transition-colors"
            >
              GitHub
            </a>
          </div>

          <p className="text-xs text-text/20">
            &copy; {new Date().getFullYear()} Helios. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
