import { ArrowRight, type LucideIcon } from "lucide-react";

export interface ServiceVisualStep {
  label: string;
  icon: LucideIcon;
}

interface ServiceVisualProps {
  from: ServiceVisualStep;
  to: ServiceVisualStep;
}

export function ServiceVisual({ from, to }: ServiceVisualProps) {
  const FromIcon = from.icon;
  const ToIcon = to.icon;

  return (
    <div className="relative flex min-h-20 items-center justify-center gap-3 overflow-hidden rounded-xl border border-indigo-500/15 bg-indigo-500/5 px-3 py-3 text-center transition-all duration-500 ease-out group-hover:border-indigo-500/35 group-hover:bg-indigo-500/10 dark:bg-indigo-400/10 dark:group-hover:bg-indigo-400/15 sm:gap-4">
      {/* Subtle animated sheen across the visual on card hover */}
      <div
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-indigo-400/10 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
        aria-hidden="true"
      />

      {/* From Step */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col items-center gap-1.5 text-xs sm:text-sm font-medium text-foreground">
        <div className="flex size-8 items-center justify-center rounded-lg bg-white/70 dark:bg-slate-900/70 border border-indigo-500/15 transition-all duration-500 ease-out group-hover:scale-105 group-hover:border-indigo-500/35">
          <FromIcon className="size-4 text-indigo-600 dark:text-indigo-300 transition-colors duration-500" aria-hidden="true" />
        </div>
        <span className="leading-snug">{from.label}</span>
      </div>

      {/* Animated Flow Connector */}
      <div className="relative z-10 flex shrink-0 items-center gap-1">
        <span className="hidden sm:block h-[2px] w-4 rounded-full bg-indigo-400/30 overflow-hidden">
          <span className="block h-full w-full -translate-x-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-transform duration-700 ease-out group-hover:translate-x-0" />
        </span>
        <ArrowRight
          className="size-4 text-indigo-500 dark:text-indigo-300 transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:text-cyan-500 dark:group-hover:text-cyan-300"
          aria-hidden="true"
        />
      </div>

      {/* To Step */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col items-center gap-1.5 text-xs sm:text-sm font-medium text-foreground">
        <div className="flex size-8 items-center justify-center rounded-lg bg-white/70 dark:bg-slate-900/70 border border-indigo-500/15 transition-all duration-500 delay-150 ease-out group-hover:scale-110 group-hover:border-cyan-500/40 group-hover:shadow-[0_0_12px_rgba(6,182,212,0.25)]">
          <ToIcon
            className="size-4 text-indigo-600 dark:text-indigo-300 transition-colors duration-500 ease-out group-hover:text-cyan-600 dark:group-hover:text-cyan-300"
            aria-hidden="true"
          />
        </div>
        <span className="leading-snug">{to.label}</span>
      </div>
    </div>
  );
}
