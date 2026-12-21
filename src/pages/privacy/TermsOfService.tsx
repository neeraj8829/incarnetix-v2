import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { FileText, Mail, MapPin, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/sections/Footer";
import { Card } from "@/components/ui/card-system";
import { useSeo } from "@/hooks/use-seo";

const sections = [
  { id: "general", title: "1. General Terms of Use" },
  { id: "warranties", title: "2. Warranties and Disclaimers" },
  { id: "ip", title: "3. Intellectual Property Rights" },
  { id: "links", title: "4. External Links & Integrations" },
  { id: "law", title: "5. Governing Law & Jurisdiction" },
];

export const TermsOfService: React.FC = () => {
  useSeo({
    title: "Terms & Conditions | IncarnetiX Tech Pvt. Ltd.",
    description:
      "Terms and conditions governing the use of IncarnetiX Tech Pvt. Ltd. business automation services, integrations, and website.",
    canonicalPath: "/privacy/terms",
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
            <FileText className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>Legal Agreement</span>
          </div>
          <h1 className="text-foreground tracking-tight mb-3">Terms &amp; Conditions</h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            Last Updated: January 2027 · IncarnetiX Tech Pvt. Ltd. · New Delhi, India
          </p>
        </div>

        {/* 2-Column Sticky TOC + Terms Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <Card variant="spotlight" className="p-5 sm:p-6 bg-white/95 dark:bg-slate-900/90">
              <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">
                On This Page
              </div>
              <nav aria-label="Terms sections" className="space-y-1">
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
                  to="/privacy/policy"
                  className="inline-flex items-center justify-between w-full text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  <span>Read Privacy Policy</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Card>

            <Card variant="spotlight" className="p-5 bg-white/95 dark:bg-slate-900/90">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <div className="text-xs text-muted-foreground space-y-1">
                  <div>
                    <strong className="text-foreground">Entity:</strong> IncarnetiX Tech Pvt. Ltd.
                  </div>
                  <div>
                    <strong className="text-foreground">Headquarters:</strong> New Delhi, India
                  </div>
                  <div>
                    <strong className="text-foreground">Contact:</strong> hey@incarnetix.com | 011-40536509 | +91-9773880816
                  </div>
                </div>
              </div>
            </Card>
          </aside>

          {/* Right Terms Content */}
          <div className="lg:col-span-8 space-y-5 text-sm sm:text-base text-foreground/90 leading-relaxed">
            <Card variant="spotlight" className="p-6 sm:p-8 bg-white/95 dark:bg-slate-900/90">
              <p className="text-muted-foreground leading-relaxed">
                Welcome to <strong className="text-foreground">IncarnetiX Tech</strong>. Your usage of this website and our software automation services is governed by the terms and conditions outlined below. By browsing, accessing, or utilizing our website and consulting services, you agree to comply with and be bound by these terms, which together with our Privacy Policy govern IncarnetiX Tech&apos;s relationship with you.
              </p>
            </Card>

            <Card id="general" variant="spotlight" className="p-6 sm:p-8 bg-white/95 dark:bg-slate-900/90 scroll-mt-28">
              <h2 className="text-lg sm:text-xl font-bold font-heading text-foreground mb-3">
                1. General Terms of Use
              </h2>
              <p className="text-sm text-muted-foreground">
                The content on the pages of this website is provided for your general information and business use only. It is subject to change without notice. This website uses cookies to monitor browsing preferences and improve user interaction. If you permit cookies, technical details such as your location, browser type, and navigation flow may be collected in accordance with our Privacy Policy.
              </p>
            </Card>

            <Card id="warranties" variant="spotlight" className="p-6 sm:p-8 bg-white/95 dark:bg-slate-900/90 scroll-mt-28">
              <h2 className="text-lg sm:text-xl font-bold font-heading text-foreground mb-3">
                2. Warranties and Disclaimers
              </h2>
              <p className="text-sm text-muted-foreground">
                Neither IncarnetiX Tech nor any third parties provide an absolute warranty as to the exact timeliness, performance, completeness, or suitability of the informational content and software tools found on this website for any particular operational purpose. You acknowledge that technical specifications and third-party capabilities may vary, and we expressly exclude liability for any such variance to the fullest extent permitted by Indian law.
              </p>
            </Card>

            <Card id="ip" variant="spotlight" className="p-6 sm:p-8 bg-white/95 dark:bg-slate-900/90 scroll-mt-28">
              <h2 className="text-lg sm:text-xl font-bold font-heading text-foreground mb-3">
                3. Intellectual Property Rights
              </h2>
              <p className="text-sm text-muted-foreground">
                This website contains proprietary assets owned by or licensed to IncarnetiX Tech Pvt. Ltd. This material includes, but is not limited to, the software architecture, design, visual styling, brand graphics, and custom code modules. Reproduction is strictly prohibited without prior written consent. All third-party trademarks (such as Marg, Kommo, Pipedrive, Freshworks, HrOne, GreytHR) are the properties of their respective holders and are acknowledged for integration compatibility purposes.
              </p>
            </Card>

            <Card id="links" variant="spotlight" className="p-6 sm:p-8 bg-white/95 dark:bg-slate-900/90 scroll-mt-28">
              <h2 className="text-lg sm:text-xl font-bold font-heading text-foreground mb-3">
                4. External Links &amp; Integrations
              </h2>
              <p className="text-sm text-muted-foreground">
                From time to time, this website may include links to external software documentation, partner tools, or client dashboards. These links are provided for your convenience and do not signify endorsement. We assume no responsibility for external content outside of our direct control.
              </p>
            </Card>

            <Card id="law" variant="spotlight" className="p-6 sm:p-8 bg-white/95 dark:bg-slate-900/90 scroll-mt-28">
              <h2 className="text-lg sm:text-xl font-bold font-heading text-foreground mb-3">
                5. Governing Law and Jurisdiction
              </h2>
              <p className="text-sm text-muted-foreground mb-5">
                Your use of this website, our software contracts, and any dispute arising from such engagements shall be governed by and construed in accordance with the laws of India, subject to the exclusive jurisdiction of the competent courts in New Delhi.
              </p>

              <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">
                  Questions regarding these Terms? Contact our legal team:
                </span>
                <a
                  href="mailto:hey@incarnetix.com?subject=Legal Query regarding Terms"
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

export default TermsOfService;
