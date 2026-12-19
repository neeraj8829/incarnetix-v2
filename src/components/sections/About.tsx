import React from "react";
import { Building2, Globe2, Layers, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card-system";

const highlights = [
  {
    icon: Building2,
    title: "Based in New Delhi, India",
    description: "Working closely with founders, operations leads, and growing teams.",
  },
  {
    icon: Globe2,
    title: "India & Global Clients",
    description: "Supporting businesses across India and international markets.",
  },
  {
    icon: Layers,
    title: "One Connected Ecosystem",
    description: "Bringing sales, billing, HR, and support tools onto a single track.",
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="aurora-indigo top-1/4 right-0 w-80 h-80 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Company Story & Mission Quote */}
          <div className="lg:col-span-7 space-y-6">
            <div className="eyebrow">
              <Sparkles className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>About IncarnetiX</span>
            </div>

            <h2 className="text-foreground tracking-tight">
              Simplifying How <br />
              <span className="text-gradient-indigo">Businesses Operate</span>
            </h2>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Founded with the goal of simplifying business operations, we understand the challenges companies face in managing multiple software solutions for different departments. That&apos;s why we built an ecosystem where everything is seamlessly connected—eliminating inefficiencies and enabling businesses to scale effortlessly. Our New Delhi-based team serves clients across India and internationally.
            </p>

            <Card variant="spotlight" className="p-6 sm:p-8 bg-white/95 dark:bg-slate-900/90">
              <blockquote className="text-lg sm:text-xl font-semibold font-heading text-foreground leading-relaxed">
                &ldquo;From startups to enterprises, we empower organizations to{" "}
                <span className="text-gradient-indigo">automate, optimize, and grow</span>
                —all from a single, intelligent platform.&rdquo;
              </blockquote>
            </Card>
          </div>

          {/* Right Column: Clean Typographic Highlights */}
          <div className="lg:col-span-5 space-y-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  variant="spotlight"
                  className="p-5 sm:p-6 flex items-start gap-4 bg-white/95 dark:bg-slate-900/90"
                >
                  <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold font-heading text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
