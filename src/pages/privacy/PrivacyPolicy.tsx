import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Shield, Mail, Lock, Eye, Database, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/sections/Footer";
import { Card } from "@/components/ui/card-system";
import { useSeo } from "@/hooks/use-seo";

const sections = [
  { id: "collection", title: "1. Information We Collect", icon: Database },
  { id: "payments", title: "2. Payment and Financial Security", icon: Lock },
  { id: "sharing", title: "3. Sharing of Information", icon: Eye },
  { id: "youth", title: "4. Protection of Young Users", icon: Shield },
  { id: "revisions", title: "5. Future Policy Revisions", icon: Shield },
];

export const PrivacyPolicy: React.FC = () => {
  useSeo({
    title: "Privacy Policy | IncarnetiX Tech Pvt. Ltd.",
    description:
      "Read how IncarnetiX Tech Pvt. Ltd. collects, protects, and handles business and contact information in accordance with Indian data privacy standards.",
    canonicalPath: "/privacy/policy",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      <Navbar />

      <main className="pt-28 pb-16 lg:pt-32 lg:pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Editorial Header */}
        <div className="mb-10 pb-8 border-b border-slate-200 dark:border-white/10">
          <div className="eyebrow mb-3">
            <Shield className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>Data Governance &amp; Privacy</span>
          </div>
          <h1 className="text-foreground tracking-tight mb-3">Privacy Policy</h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            Last Updated: January 2027 · IncarnetiX Tech Pvt. Ltd. · New Delhi, India
          </p>
        </div>

        {/* 2-Column Sticky TOC + Policy Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <Card variant="spotlight" className="p-5 sm:p-6 bg-white/95 dark:bg-slate-900/90">
              <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">
                On This Page
              </div>
              <nav aria-label="Privacy policy sections" className="space-y-1">
                {sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>

              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10">
                <Link
                  to="/privacy/terms"
                  className="inline-flex items-center justify-between w-full text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  <span>Read Terms &amp; Conditions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Card>
          </aside>

          {/* Right Policy Content */}
          <div className="lg:col-span-8 space-y-5 text-sm sm:text-base text-foreground/90 leading-relaxed">
            <Card variant="spotlight" className="p-6 sm:p-8 bg-white/95 dark:bg-slate-900/90">
              <p className="text-muted-foreground leading-relaxed">
                At <strong className="text-foreground">IncarnetiX Tech Pvt. Ltd.</strong>, we are committed to transparent data practices and upholding the privacy rights of all visitors, clients, and partners. This Privacy Policy details how we collect, process, and safeguard your personal and business information across our website and automation services.
              </p>
            </Card>

            <Card id="collection" variant="spotlight" className="p-6 sm:p-8 bg-white/95 dark:bg-slate-900/90 scroll-mt-28">
              <h2 className="text-lg sm:text-xl font-bold font-heading text-foreground mb-3 flex items-center gap-2.5">
                <Database className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>1. Information We Collect</span>
              </h2>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  When registering an inquiry or requesting an automation consultation, you may provide your full name, work email address, telephone number, and company requirements. We also monitor aggregate IP information and browser metrics to gauge user demand across India and international regions, assisting in service optimization.
                </p>
                <p>
                  Cookies are utilized to store browsing preferences, maintain user sessions, and record interaction history so that subsequent visits provide a smoother experience. You may configure or disable cookies through your web browser preferences at any time.
                </p>
              </div>
            </Card>

            <Card id="payments" variant="spotlight" className="p-6 sm:p-8 bg-white/95 dark:bg-slate-900/90 scroll-mt-28">
              <h2 className="text-lg sm:text-xl font-bold font-heading text-foreground mb-3 flex items-center gap-2.5">
                <Lock className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>2. Payment and Financial Security</span>
              </h2>
              <p className="text-sm text-muted-foreground">
                If you make a commercial transaction or retainer payment to IncarnetiX Tech, your name, billing address, and transaction details are securely logged for tax compliance. Credit card, debit card, and banking credentials are never directly stored on our web servers. Our verified payment processor is <strong className="text-foreground">Easebuzz</strong>, whose security standards and privacy practices can be inspected at Easebuzz.in.
              </p>
            </Card>

            <Card id="sharing" variant="spotlight" className="p-6 sm:p-8 bg-white/95 dark:bg-slate-900/90 scroll-mt-28">
              <h2 className="text-lg sm:text-xl font-bold font-heading text-foreground mb-3 flex items-center gap-2.5">
                <Eye className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>3. Sharing of Information with Third Parties</span>
              </h2>
              <p className="text-sm text-muted-foreground">
                We strictly do not sell, rent, or trade your personal information to third-party advertisers. Information is only disclosed if mandated by a competent court order under Indian law, to enforce regulatory compliance, or to protect our platform against unauthorized access or misuse.
              </p>
            </Card>

            <Card id="youth" variant="spotlight" className="p-6 sm:p-8 bg-white/95 dark:bg-slate-900/90 scroll-mt-28">
              <h2 className="text-lg sm:text-xl font-bold font-heading text-foreground mb-3">
                4. Protection of Young Users
              </h2>
              <p className="text-sm text-muted-foreground">
                Protecting the privacy of children and young individuals is critical. Our website and business automation services are tailored for business professionals and are not targeted at anyone under the age of 15. In instances where junior learners under 15 interact with our materials, the same strict protections apply.
              </p>
            </Card>

            <Card id="revisions" variant="spotlight" className="p-6 sm:p-8 bg-white/95 dark:bg-slate-900/90 scroll-mt-28">
              <h2 className="text-lg sm:text-xl font-bold font-heading text-foreground mb-3">
                5. Future Policy Revisions
              </h2>
              <p className="text-sm text-muted-foreground mb-5">
                From time to time, as new automation capabilities, integrations, and regulatory updates emerge, we may adjust our privacy practices. Any material changes will be announced on this page. We encourage periodic review of this policy.
              </p>

              <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">
                  Questions or comments regarding this Privacy Policy?
                </span>
                <a
                  href="mailto:hey@incarnetix.com?subject=Privacy Policy Query"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>hey@incarnetix.com</span>
                </a>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
