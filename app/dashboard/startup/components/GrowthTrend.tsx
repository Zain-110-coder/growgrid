"use client";

import { useState } from "react";

const chartData = {
  "1W": [40, 55, 45, 70, 60, 85, 75],
  "1M": [40, 55, 45, 70, 60, 85, 75, 100, 80, 65, 90, 95],
  "1Y": [30, 40, 35, 50, 45, 65, 55, 80, 70, 75, 85, 95],
};

const months = {
  "1W": ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
  "1M": ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
  "1Y": ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
};

type Period = "1W" | "1M" | "1Y";

export default function GrowthTrend() {
  const [active, setActive] = useState<Period>("1M");

  const bars = chartData[active];
  const labels = months[active];

  return (
    <div
      className="p-8 rounded-2xl"
      style={{
        background: "#ffffff",
        boxShadow: "0px 20px 40px rgba(22,28,39,0.04)",
      }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h3
          className="text-xl font-bold text-[#161c27]"
          style={{ fontFamily: "'Noto Serif', serif" }}
        >
          Growth Trend
        </h3>
        <div className="flex gap-2">
          {(["1W", "1M", "1Y"] as Period[]).map((period) => (
            <button
              key={period}
              onClick={() => setActive(period)}
              className="px-4 py-1 rounded-full text-xs font-bold transition-all"
              style={{
                fontFamily: "'Manrope', sans-serif",
                background: active === period ? "#38b2ac" : "#f1f3ff",
                color: active === period ? "#ffffff" : "#161c27",
              }}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Bar Chart */}
      <div className="relative h-64 w-full flex items-end gap-1.5">
        {bars.map((height, i) => {
          const isLast = i === bars.length - 1;
          return (
            <div
              key={i}
              className="flex-1 rounded-t-lg transition-all duration-500 hover:opacity-80 cursor-pointer"
              style={{
                height: `${height}%`,
                background: isLast
                  ? "#38b2ac"
                  : `rgba(0, 106, 102, ${0.08 + (height / 100) * 0.75})`,
                boxShadow: isLast ? "0 4px 20px rgba(56,178,172,0.35)" : "none",
              }}
            />
          );
        })}
      </div>

      {/* X-Axis Labels */}
      <div
        className="flex justify-between mt-4 px-1"
        style={{ fontFamily: "'Manrope', sans-serif" }}
      >
        {labels.map((label) => (
          <span
            key={label}
            className="text-[9px] text-[#6d7a78] font-bold uppercase tracking-widest"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}