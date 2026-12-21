import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  CalendarCheck,
  CircleCheck,
  ClipboardList,
  FileText,
  FolderInput,
  GraduationCap,
  Headphones,
  LayoutDashboard,
  MessageCircle,
  Monitor,
  Plug,
  Receipt,
  RefreshCw,
  Settings,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Card, CardGroup } from "@/components/ui/card-system";
import { smoothScrollTo } from "@/lib/scroll-utils";
import { isReducedMotion } from "@/lib/motion-config";
import { ServiceVisual, type ServiceVisualStep } from "./ServiceVisuals";

interface Service {
  name: string;
  description: string;
  icon: LucideIcon;
  example: [ServiceVisualStep, ServiceVisualStep];
}

const services: Service[] = [
  {
    name: "Business Automation",
    description: "Connect your sales, billing, and customer tools so your team spends less time entering the same information twice.",
    icon: Workflow,
    example: [
      { label: "Sale recorded", icon: ClipboardList },
      { label: "Invoice created", icon: Receipt },
    ],
  },
  {
    name: "AI Tools Integration",
    description: "Use AI to answer common questions, pull information from documents, and route requests to the right team.",
    icon: MessageCircle,
    example: [
      { label: "Customer asks a question", icon: MessageCircle },
      { label: "Right team gets it", icon: Users },
    ],
  },
  {
    name: "Custom Software Development",
    description: "Build software around the way your team works, such as a customer portal, an internal dashboard, or an approval tool.",
    icon: Monitor,
    example: [
      { label: "Updates from your team", icon: Users },
      { label: "One project dashboard", icon: LayoutDashboard },
    ],
  },
  {
    name: "Process Automation",
    description: "Automate repetitive steps like sending reminders, routing approvals, and updating records so work keeps moving.",
    icon: CircleCheck,
    example: [
      { label: "Request submitted", icon: FileText },
      { label: "Approver notified", icon: Bell },
    ],
  },
  {
    name: "Digital Transformation",
    description: "Move scattered spreadsheets and manual processes into shared tools so teams can see what’s happening and work together more easily.",
    icon: LayoutDashboard,
    example: [
      { label: "Separate spreadsheets", icon: FileText },
      { label: "Shared workspace", icon: LayoutDashboard },
    ],
  },
  {
    name: "Software Implementation",
    description: "Set up new software, connect it to the tools you already use, and help your team get started.",
    icon: Settings,
    example: [
      { label: "Tools connected", icon: Plug },
      { label: "Ready for launch", icon: CalendarCheck },
    ],
  },
  {
    name: "Software Migration",
    description: "Move customer records, files, and other business data to a new system, then check that everything your team needs is there.",
    icon: RefreshCw,
    example: [
      { label: "Existing records", icon: FolderInput },
      { label: "Records checked", icon: CircleCheck },
    ],
  },
  {
    name: "Software Training",
    description: "Help your team get comfortable with new tools through hands-on sessions and guides for their everyday tasks.",
    icon: GraduationCap,
    example: [
      { label: "Guided practice", icon: GraduationCap },
      { label: "Everyday tasks", icon: ClipboardList },
    ],
  },
  {
    name: "Software Support",
    description: "Get help when software breaks, and keep your tools working day to day with ongoing checks and maintenance.",
    icon: Headphones,
    example: [
      { label: "Issue reported", icon: MessageCircle },
      { label: "Support follows up", icon: Headphones },
    ],
  },
];

interface ServicesProps {
  onSelectService?: (serviceName: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const reducedMotion = isReducedMotion();

  const handleConsultService = (name: string) => {
    onSelectService?.(name);
    smoothScrollTo("contact", 80, 1.35);
  };

  return (
    <section id="services" className="relative overflow-hidden py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <h2 className="tracking-tight text-foreground">
            Services to simplify how your business works
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Connect the tools you already use, cut down on manual work, and help your team get more out of its software.
          </p>
        </div>

        <CardGroup className="grid auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map(({ name, description, icon: Icon, example: [from, to] }, index) => (
            <motion.div
              key={name}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full"
            >
              <Card
                id={name}
                variant="bento"
                borderBeam
                className="group h-full min-w-0 p-5 sm:p-6 transition-transform duration-500 ease-out hover:-translate-y-1.5"
              >
                <div className="relative mb-3 flex size-10 items-center justify-center overflow-hidden rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 transition-[transform,border-color,color,box-shadow] duration-700 ease-out group-hover:scale-105 group-hover:border-transparent group-hover:text-white group-hover:shadow-md">
                  <span
                    className="pointer-events-none absolute left-1/2 top-1/2 w-[145%] pb-[145%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 scale-0 transition-transform duration-700 ease-out group-hover:scale-100"
                    aria-hidden="true"
                  />
                  <Icon className="relative z-10 size-5 transition-transform duration-700 ease-out group-hover:scale-110" aria-hidden="true" />
                </div>
                <h3 className="mb-2 font-heading text-xl font-bold text-foreground transition-colors duration-500 ease-out group-hover:text-indigo-600 dark:group-hover:text-indigo-300">
                  {name}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <div className="mt-auto">
                  <ServiceVisual from={from} to={to} />
                  <div className="mt-3 flex justify-end border-t border-slate-100 pt-3 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => handleConsultService(name)}
                      aria-label={`Ask us about ${name}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-300"
                    >
                      <span>Ask us about this</span>
                      <ArrowRight className="size-4 transition-transform duration-500 ease-out group-hover:translate-x-1.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </CardGroup>
      </div>
    </section>
  );
}

export default Services;
