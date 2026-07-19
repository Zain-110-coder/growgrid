"use client";

export default function FAB() {
  return (
    <button
      className="fixed bottom-24 right-6 md:bottom-12 md:right-12 w-14 h-14 rounded-full flex items-center justify-center z-40 transition-transform active:scale-90 hover:scale-105 group"
      style={{
        background: "#38b2ac",
        boxShadow: "0 8px 32px rgba(56,178,172,0.45)",
      }}
      aria-label="Quick action"
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="white"
        className="group-hover:rotate-12 transition-transform duration-200"
      >
        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
      </svg>
    </button>
  );
}