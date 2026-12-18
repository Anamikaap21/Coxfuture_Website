import React from "react";
import { MapPin, Search, Star, TrendingUp, Zap } from "lucide-react";
import { Marquee } from "@/components/effects/Marquee";

const stripItems = [
  { icon: Star, text: "4.9 Avg Rating", color: "text-amber-400" },
  { icon: MapPin, text: "100+ Profiles Optimized", color: "text-[#06B6D4]" },
  { icon: Search, text: "Top 3 Local Ranking", color: "text-[#3B82F6]" },
  { icon: TrendingUp, text: "3x More Calls Generated", color: "text-emerald-400" },
  { icon: Zap, text: "Setup in 48hrs", color: "text-[#7C3AED]" },
];

export function GMBStatsStrip() {
  return (
    <div className="mt-16 border-y border-white/[0.08] bg-[#12121A]/90 py-4">
      <Marquee direction="left" durationSeconds={26} fadeEdges>
        {stripItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.text}
              className="flex items-center gap-2.5 whitespace-nowrap px-4 text-sm font-semibold text-[#F5F5F7]"
            >
              <Icon className={`h-4 w-4 ${item.color}`} />
              <span>{item.text}</span>
              <span className="ml-4 text-white/20">|</span>
            </div>
          );
        })}
      </Marquee>
    </div>
  );
}
