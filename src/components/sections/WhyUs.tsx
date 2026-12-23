import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, ShieldCheck, Zap, Bot, ArrowRight, Lock, CheckCircle2, TrendingUp, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card-system";

interface Differentiator {
  id: string;
  title: string;
  shortDesc: string;
  icon: React.ElementType;
  eyebrow: string;
  badge: string;
  details: string;
  stats: { label: string; value: string }[];
  bulletPoints: string[];
}

const differentiators: Differentiator[] = [
  {
    id: "unified",
    title: "One Connected Workspace",
    shortDesc: "Replace scattered tabs and manual copy-pasting with one connected system.",
    icon: Layers,
    eyebrow: "Connected Tools",
    badge: "1 Platform",
    details:
      "Most businesses juggle disconnected sales, billing, HR, and messaging apps, losing hours every week to manual copy-pasting. IncarnetiX connects your tools so updates flow automatically across departments.",
    stats: [
      { label: "Disconnected Tools", value: "0" },
      { label: "Source of Truth", value: "Shared" },
    ],
    bulletPoints: [
      "Automatic updates across all your connected apps",
      "One clear view of operations for leadership",
      "No duplicate data entry between sales, billing, and inventory",
    ],
  },
  {
    id: "security",
    title: "Business Security & Privacy",
    shortDesc: "Encrypted data, clear team permissions, and built-in privacy safeguards.",
    icon: Lock,
    eyebrow: "Data Safety",
    badge: "Protected",
    details:
      "Your business data stays safe and organized. Information is encrypted, and role-based permissions ensure team members only see and edit the records relevant to their job.",
    stats: [
      { label: "Data Protection", value: "Encrypted" },
      { label: "Access Control", value: "Role-Based" },
    ],
    bulletPoints: [
      "Aligned with Indian data privacy (DPDP) standards",
      "Regular backups and safe recovery procedures",
      "Clear activity history for important business changes",
    ],
  },
  {
    id: "cutover",
    title: "Smooth, Safe Switchover",
    shortDesc: "Move your historical and live records without disrupting daily work.",
    icon: Zap,
    eyebrow: "Continuity",
    badge: "No Disruption",
    details:
      "We test every connection and data transfer in a safe preview environment first. When it is time to go live, your records move over smoothly while your team keeps working without interruption.",
    stats: [
      { label: "Daily Disruption", value: "Minimal" },
      { label: "Record Check", value: "Verified" },
    ],
    bulletPoints: [
      "Preview testing before going live",
      "Safe backup safeguards in case anything needs adjusting",
      "Full record check before retiring old spreadsheets or tools",
    ],
  },
  {
    id: "ai-agents",
    title: "Tailored AI Assistants",
    shortDesc: "Practical AI tools trained on your company's own processes and FAQs.",
    icon: Bot,
    eyebrow: "Smart Assistants",
    badge: "Custom AI",
    details:
      "Instead of generic chatbots, we set up AI assistants that know your business processes—helping answer common customer questions, pull details from documents, and route requests to the right team.",
    stats: [
      { label: "Reply Speed", value: "Instant" },
      { label: "Team Handoff", value: "Built-In" },
    ],
    bulletPoints: [
      "Helpful WhatsApp and customer inquiry assistants",
      "Automatic reading of invoices and incoming documents",
      "Easy handoff to a human team member whenever needed",
    ],
  },
];

export const WhyUs: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDiff = differentiators[activeIndex];
  const ActiveIcon = activeDiff.icon;

  return (
    <section id="why-us" className="py-14 lg:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="eyebrow mb-3 justify-center">
            <TrendingUp className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>The IncarnetiX Advantage</span>
          </div>
          <h2 className="text-foreground tracking-tight">
            Engineered to Solve Multi-Software Chaos
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed">
            Explore what sets our approach apart. Select any feature to see how it helps your team work faster and safer.
          </p>
        </div>

        {/* Interactive Sticky Showcase with 3D Tilt Glass Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Selector List (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            {differentiators.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = activeIndex === idx;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-start gap-4 group ${
                    isSelected
                      ? "bg-white dark:bg-slate-900/90 border-indigo-500 shadow-glow"
                      : "bg-slate-50/60 dark:bg-slate-900/30 border-slate-200 dark:border-white/10 hover:border-indigo-400/50"
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors shadow-sm ${
                      isSelected
                        ? "bg-indigo-600 text-white"
                        : "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-500/20"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                        {item.eyebrow}
                      </span>
                      {isSelected && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold border border-indigo-500/20">
                          Active View
                        </span>
                      )}
                    </div>
                    <h3
                      className={`text-base font-bold font-heading transition-colors ${
                        isSelected
                          ? "text-indigo-600 dark:text-indigo-400"
                          : "text-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                      {item.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: 3D Tilt Glass Card with Depth & Reflection (7 cols) */}
          <div className="lg:col-span-7">
            <Card
              variant="tilt"
              borderBeam
              glowColor="indigo"
              className="p-6 sm:p-8 lg:p-10 min-h-0 lg:min-h-[440px] flex flex-col justify-between bg-white/95 dark:bg-slate-900/90"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDiff.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 sm:p-3 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 shadow-sm shrink-0">
                          <ActiveIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                        </div>
                        <div>
                          <span className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-semibold block">
                            {activeDiff.eyebrow}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-bold font-heading text-foreground">
                            {activeDiff.title}
                          </h3>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                        {activeDiff.badge}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                      {activeDiff.details}
                    </p>

                    {/* Key Safeguards / Bullets */}
                    <div className="space-y-2.5 mb-8">
                      {activeDiff.bulletPoints.map((bullet) => (
                        <div key={bullet} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Metrics Bar */}
                  <div className="pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-6">
                      {activeDiff.stats.map((s) => (
                        <div key={s.label}>
                          <div className="text-2xl font-bold font-heading text-gradient-indigo">
                            {s.value}
                          </div>
                          <div className="text-[11px] font-mono text-muted-foreground uppercase">
                            {s.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-colors shadow-sm"
                    >
                      <span>Consult with us</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
