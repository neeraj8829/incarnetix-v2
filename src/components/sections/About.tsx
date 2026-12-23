import React from "react";
import { Award, Globe2, Layers } from "lucide-react";
import { Card } from "@/components/ui/card-system";

const highlights = [
  {
    icon: Award,
    title: "25+ Years of Combined Legacy",
    description:
      "Led by seasoned software professionals and industry veterans with deep experience in business systems.",
  },
  {
    icon: Layers,
    title: "One Connected Ecosystem",
    description:
      "Bringing sales, billing, HR, and support tools together so teams work from a single source of truth.",
  },
  {
    icon: Globe2,
    title: "New Delhi to Global Markets",
    description:
      "Headquartered in New Delhi, India, partnering with growing businesses across India and internationally.",
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-14 lg:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Company Story & Mission Quote */}
          <div className="lg:col-span-7 space-y-5">
            <div className="eyebrow">
              <span>About IncarnetiX</span>
            </div>

            <h2 className="text-foreground tracking-tight">
              Built by Industry Veterans to Simplify How Businesses Operate
            </h2>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Backed by over 25 years of combined industry experience, IncarnetiX Tech brings together seasoned software professionals and operations specialists who know firsthand how disconnected tools slow companies down. We build unified systems where your everyday software works seamlessly together—helping teams eliminate manual work and scale with confidence.
            </p>

            <Card variant="spotlight" className="p-6 sm:p-8 bg-white/95 dark:bg-slate-900/90">
              <blockquote className="text-lg sm:text-xl font-semibold font-heading text-foreground leading-relaxed">
                &ldquo;From fast-growing startups to established enterprises, we combine decades of hands-on software expertise to help organizations{" "}
                <span className="text-gradient-indigo">automate, optimize, and grow</span>
                —all from one connected platform.&rdquo;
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
