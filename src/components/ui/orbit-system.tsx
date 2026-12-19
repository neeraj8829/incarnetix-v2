import React from "react";
import logo from "@/assets/logo.png";
import kommoIcon from "@/assets/kommo.png";
import wazzup24Icon from "@/assets/wazzup24.png";
import pipedriveIcon from "@/assets/pipedrive.png";
import margIcon from "@/assets/Marg.png";
import hrOneIcon from "@/assets/HrONe.png";
import freshworksIcon from "@/assets/Freshworks.png";
import myOperatorIcon from "@/assets/MyOperator.png";
import taskopadIcon from "@/assets/taskopad.png";
import { Sparkles } from "lucide-react";

interface OrbitNode {
  name: string;
  category: string;
  icon: string;
}

// Verified real enterprise software platforms integrated by IncarnetiX
const innerRingNodes: OrbitNode[] = [
  {
    name: "Kommo",
    category: "CRM Pipeline",
    icon: kommoIcon,
  },
  {
    name: "Wazzup24",
    category: "WhatsApp & Messaging",
    icon: wazzup24Icon,
  },
  {
    name: "Pipedrive",
    category: "Sales Automation",
    icon: pipedriveIcon,
  },
];

const outerRingNodes: OrbitNode[] = [
  {
    name: "Marg ERP",
    category: "Billing & GST",
    icon: margIcon,
  },
  {
    name: "HrOne",
    category: "HR & Payroll",
    icon: hrOneIcon,
  },
  {
    name: "Freshworks",
    category: "Customer Support",
    icon: freshworksIcon,
  },
  {
    name: "MyOperator",
    category: "Cloud Calling",
    icon: myOperatorIcon,
  },
  {
    name: "Taskopad",
    category: "Task Tracking",
    icon: taskopadIcon,
  },
];

export const OrbitSystem: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div
      className={`orbit-container relative flex items-center justify-center select-none ${className}`}
      aria-label="Concentric automation orbit of integrated platforms"
    >
      {/* Central Ambient Glow */}
      <div className="absolute w-72 h-72 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

      {/* Ripple Rings expanding outwards from the central nucleus */}
      <div className="absolute w-44 h-44 rounded-full border border-indigo-500/25 animate-ripple-1 pointer-events-none" />
      <div className="absolute w-44 h-44 rounded-full border border-cyan-500/20 animate-ripple-2 pointer-events-none" />
      <div className="absolute w-44 h-44 rounded-full border border-violet-500/20 animate-ripple-3 pointer-events-none" />

      {/* Outer Orbit Track Ring (Radius: 210px) */}
      <div className="absolute w-[420px] h-[420px] rounded-full border border-dashed border-slate-300/40 dark:border-white/10 pointer-events-none" />

      {/* Outer Orbit Rotating Wrapper (Counter-Clockwise, 28s) */}
      <div className="absolute w-[420px] h-[420px] rounded-full animate-orbit-ccw pointer-events-none">
        {outerRingNodes.map((node, idx) => {
          const total = outerRingNodes.length;
          const angle = (idx * 360) / total;
          return (
            <div
              key={node.name}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                transform: `rotate(${angle}deg) translate(210px) rotate(-${angle}deg)`,
              }}
            >
              {/* Counter-rotate icon wrapper so node remains upright */}
              <div className="animate-counter-rotate-ccw pointer-events-auto">
                <div className="relative group/node flex flex-col items-center">
                  <div
                    className="w-12 h-12 rounded-2xl p-1.5 flex items-center justify-center shadow-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/20 transition-transform duration-300 hover:scale-125 cursor-pointer"
                    title={`${node.name} — ${node.category}`}
                  >
                    <img
                      src={node.icon}
                      alt={node.name}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                  <span className="absolute -bottom-6 px-2 py-0.5 rounded-md bg-slate-900/90 dark:bg-slate-950/95 text-white text-[10px] font-mono whitespace-nowrap opacity-0 group-hover/node:opacity-100 transition-opacity pointer-events-none border border-white/10 shadow-sm">
                    {node.name}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Inner Orbit Track Ring (Radius: 130px) */}
      <div className="absolute w-[260px] h-[260px] rounded-full border border-slate-300/60 dark:border-white/15 pointer-events-none" />

      {/* Inner Orbit Rotating Wrapper (Clockwise, 38s) */}
      <div className="absolute w-[260px] h-[260px] rounded-full animate-orbit-cw pointer-events-none">
        {innerRingNodes.map((node, idx) => {
          const total = innerRingNodes.length;
          const angle = (idx * 360) / total;
          return (
            <div
              key={node.name}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                transform: `rotate(${angle}deg) translate(130px) rotate(-${angle}deg)`,
              }}
            >
              {/* Counter-rotate icon wrapper so node remains upright */}
              <div className="animate-counter-rotate-cw pointer-events-auto">
                <div className="relative group/node flex flex-col items-center">
                  <div
                    className="w-11 h-11 rounded-2xl p-1.5 flex items-center justify-center shadow-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/20 transition-transform duration-300 hover:scale-125 cursor-pointer"
                    title={`${node.name} — ${node.category}`}
                  >
                    <img
                      src={node.icon}
                      alt={node.name}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                  <span className="absolute -bottom-6 px-2 py-0.5 rounded-md bg-slate-900/90 dark:bg-slate-950/95 text-white text-[10px] font-mono whitespace-nowrap opacity-0 group-hover/node:opacity-100 transition-opacity pointer-events-none border border-white/10 shadow-sm">
                    {node.name}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Central Nucleus: IncarnetiX Brand Hub */}
      <div className="relative z-10 w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-cyan-500 p-0.5 shadow-glow-lg animate-float">
        <div className="w-full h-full rounded-[22px] bg-slate-950 flex flex-col items-center justify-center p-2 text-center border border-white/20">
          <img src={logo} alt="IncarnetiX Nucleus" className="w-8 h-8 object-contain mb-1" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-white">
            IncarnetiX
          </span>
          <div className="flex items-center gap-1 text-[8px] font-mono text-cyan-300">
            <Sparkles className="w-2.5 h-2.5" />
            <span>Sync Core</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrbitSystem;

