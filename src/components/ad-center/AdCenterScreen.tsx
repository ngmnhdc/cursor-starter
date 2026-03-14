"use client";

import { PlanCard } from "./PlanCard";
import type { AdPlan } from "./types";

const plans: AdPlan[] = [
  {
    id: "gold",
    name: "Gold",
    highlight: "Best Value",
    price: 12,
    cadenceLabel: "/month",
    billingNote: "Billed annually or $15 month-to-month",
    benefits: ["Everything in Silver Plan", "Benefit 2", "Benefit 3", "Benefit 4"],
    emphasized: true,
  },
  {
    id: "silver",
    name: "Silver",
    price: 12,
    cadenceLabel: "/month",
    billingNote: "Billed annually or $15 month-to-month",
    benefits: ["Benefit 1", "Benefit 2", "Benefit 3", "Benefit 4"],
  },
  {
    id: "platinum",
    name: "Platinum",
    price: 12,
    cadenceLabel: "/month",
    billingNote: "Billed annually or $15 month-to-month",
    benefits: ["Everything in Gold Plan", "Benefit 2", "Benefit 3", "Benefit 4"],
  },
  {
    id: "titanium",
    name: "Titanium",
    price: 12,
    cadenceLabel: "/month",
    billingNote: "Billed annually only",
    benefits: ["Everything in Platinum Plan", "Benefit 2", "Benefit 3", "Benefit 4"],
  },
];

function TopBar() {
  return (
    <div className="h-[34px] w-full bg-[#DFDFDF] border-b border-black/10">
      <div className="h-full w-full max-w-5xl mx-auto flex items-center px-4 sm:px-6">
        <div className="text-[#263238] opacity-20 text-[14px] leading-[21.333px] font-medium">Vinaphone</div>
        <div className="ml-auto flex items-center gap-[10px] opacity-25">
          <div className="h-[14px] w-[14px] rounded-[2px] border border-[#263238]" />
          <div className="h-[14px] w-[14px] rounded-full border border-[#263238]" />
          <div className="h-[0] w-[0] border-l-[7px] border-r-[7px] border-t-[12px] border-l-transparent border-r-transparent border-t-[#263238]" />
        </div>
      </div>
    </div>
  );
}

function AppHeader() {
  return (
    <div className="h-[56px] bg-[#222222] text-white">
      <div className="h-full w-full max-w-5xl mx-auto flex items-center px-4 sm:px-6">
        <button
          type="button"
          aria-label="Open menu"
          className="h-[40px] w-[40px] grid place-items-center focus:outline-none focus:ring-2 focus:ring-white/40 rounded"
        >
          <span className="block h-[2px] w-[18px] bg-white/90 mb-[4px]" />
          <span className="block h-[2px] w-[18px] bg-white/90 mb-[4px]" />
          <span className="block h-[2px] w-[18px] bg-white/90" />
        </button>

        <div className="mx-auto text-[12px] tracking-[0.14em] font-semibold">LUXURY ITEMS</div>

        <div className="flex items-center gap-[2px]">
          <button
            type="button"
            aria-label="Messages"
            className="relative h-[40px] w-[40px] grid place-items-center focus:outline-none focus:ring-2 focus:ring-white/40 rounded"
          >
            <div className="h-[18px] w-[18px] rounded-[3px] border border-white/80" />
            <span className="absolute right-[10px] top-[10px] h-[8px] w-[8px] rounded-full bg-[#DDB481]" />
          </button>
          <button
            type="button"
            aria-label="Packages"
            className="relative h-[40px] w-[40px] grid place-items-center focus:outline-none focus:ring-2 focus:ring-white/40 rounded"
          >
            <div className="h-[18px] w-[18px] rounded-[3px] border border-white/80" />
            <span className="absolute right-[10px] top-[10px] h-[8px] w-[8px] rounded-full bg-[#DDB481]" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AdCenterScreen() {
  return (
    <div className="bg-white">
      <TopBar />
      <AppHeader />

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-8">
        <div className="text-[#222222] text-[16px] leading-[24px] font-semibold">Ad Center</div>

        <div className="mt-4 grid gap-4 lg:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p) => (
            <PlanCard
              key={p.id}
              plan={p}
              onChoose={() => {}}
              onCompare={() => {}}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

