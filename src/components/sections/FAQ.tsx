import React from "react";
import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqsList: FAQItem[] = [
  {
    id: "item-1",
    question: "What does 'One Platform, Complete Business Automation' mean?",
    answer:
      "Instead of forcing your staff to switch between separate apps where sales data never reaches your billing or HR tools, IncarnetiX connects your essential software into one unified system. When something happens in one tool, the others update automatically—cutting out repetitive manual data entry.",
  },
  {
    id: "item-2",
    question: "Do we have to abandon our current software (e.g., Marg, Pipedrive, Kommo)?",
    answer:
      "No. We connect the tools you already use—such as Marg, Pipedrive, Kommo, HrOne, Wazzup24, Freshworks, and GreytHR—securely behind the scenes. We only recommend replacing a tool if it is outdated or no longer fits your team's growth.",
  },
  {
    id: "item-3",
    question: "How long does a typical automation setup take?",
    answer:
      "Most core connections and automated workflows are planned, set up, tested, and launched within 2 to 6 weeks. Our 4-step process (Discover, Design, Build, Adopt) lets us deliver quick wins early while larger workflows are prepared in parallel.",
  },
  {
    id: "item-4",
    question: "How do you avoid disrupting our daily work during migration?",
    answer:
      "We build and test all connections and data transfers in a safe preview environment first. Your historical records are checked and verified in advance, and we keep backups ready so your team can switch over smoothly without interrupting daily business.",
  },
  {
    id: "item-5",
    question: "Can IncarnetiX add custom AI assistants to our workflows?",
    answer:
      "Yes. We set up tailored AI assistants trained on your company's processes. They can answer common customer questions on WhatsApp, pull details from invoices and documents automatically, draft proposals, and update your sales records without requiring technical prompts from your staff.",
  },
  {
    id: "item-6",
    question: "What ongoing support do you provide after launch?",
    answer:
      "We provide 24/7 support, regular system health checks, updates whenever your connected tools change, and quick issue resolution so your workflows keep running smoothly day to day.",
  },
];

export const FAQ: React.FC = () => {
  return (
    <section id="faq" className="py-20 lg:py-32 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="eyebrow mb-3 justify-center">
            <HelpCircle className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-foreground tracking-tight">
            Frequently Asked <span className="text-gradient-indigo">Questions</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed">
            Everything you need to know about our business automation platform, integration approach, and onboarding process.
          </p>
        </div>

        {/* Accordion */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-white/10 shadow-card">
          <Accordion type="single" collapsible className="w-full">
            {faqsList.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="text-foreground hover:text-indigo-600 dark:hover:text-indigo-400 text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Bottom Help Note */}
        <div className="mt-8 text-center text-xs text-muted-foreground">
          Still have questions? Reach out directly to our team at{" "}
          <a href="mailto:hey@incarnetix.com" className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold">
            hey@incarnetix.com
          </a>{" "}
          or call{" "}
          <a href="tel:01140536509" className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold">
            011-40536509
          </a>
          {" | "}
          <a href="tel:+919773880816" className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold">
            +91-9773880816
          </a>
          .
        </div>
      </div>
    </section>
  );
};

export default FAQ;
