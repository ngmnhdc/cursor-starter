"use client";

import type { AdPlan } from "./types";

type Props = {
  plan: AdPlan;
  onChoose?: (planId: string) => void;
  onCompare?: (planId: string) => void;
};

export function PlanCard({ plan, onChoose, onCompare }: Props) {
  const title = plan.highlight ? `${plan.name} (${plan.highlight})` : plan.name;

  return (
    <section
      className={[
        "w-full rounded-[2px] border overflow-hidden h-full",
        plan.emphasized ? "bg-[#F8F0E6] border-[#E4C39A]" : "bg-white border-[#DCDCDC]",
      ].join(" ")}
    >
      <div className="px-[23px] pt-[18px] pb-[16px]">
        <h3 className="text-[#555555] text-[20px] leading-[28px] font-medium">{title}</h3>

        <div className="mt-[6px] flex items-baseline gap-[8px]">
          <div className="text-[#222222] text-[38px] leading-[48px] font-semibold">${plan.price}</div>
          <div className={["text-[16px] leading-[24px] font-normal", plan.emphasized ? "text-[#9E9E9E]" : "text-[#BEBEBE]"].join(" ")}>
            {plan.cadenceLabel}
          </div>
        </div>

        <p className="mt-[8px] text-[#777777] text-[16px] leading-[24px] font-normal">{plan.billingNote}</p>

        <ul className="mt-[24px] space-y-[8px]">
          {plan.benefits.map((b) => (
            <li key={b} className="flex items-start gap-[8px]">
              <span className="mt-[4px] inline-flex h-[16px] w-[16px] items-center justify-center">
                <svg viewBox="0 0 24 24" className="h-[16px] w-[16px]" aria-hidden="true">
                  <path
                    d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2zm-1 15-4-4 1.41-1.41L11 14.17l5.59-5.59L18 10l-7 7z"
                    fill={plan.emphasized ? "#E4C39A" : "#979797"}
                  />
                </svg>
              </span>
              <span className="text-[#555555] text-[14px] leading-[24px] font-normal">{b}</span>
            </li>
          ))}
        </ul>

        <div className="mt-[24px] space-y-[8px] pb-[18px]">
          <button
            type="button"
            onClick={() => onCompare?.(plan.id)}
            className={[
              "w-full rounded-[2px] px-[16px] py-[8px] text-[16px] leading-[24px] font-medium",
              "border border-[#BEBEBE] text-[#777777]",
              plan.emphasized ? "bg-[#F8F0E6]" : "bg-white",
              "focus:outline-none focus:ring-2 focus:ring-[#DDB481]/60",
            ].join(" ")}
          >
            Compare Plans
          </button>

          <button
            type="button"
            onClick={() => onChoose?.(plan.id)}
            className="w-full rounded-[2px] bg-[#DDB481] px-[16px] py-[8px] text-[#222222] text-[16px] leading-[24px] font-medium focus:outline-none focus:ring-2 focus:ring-[#DDB481]/60"
          >
            Choose Plan
          </button>
        </div>
      </div>
    </section>
  );
}

