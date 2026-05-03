"use client";

import { useState, useEffect } from "react";

export default function FloatingInstagram() {
  const [visible, setVisible] = useState(false);
  const [tooltip, setTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const tipTimer = setTimeout(() => setTooltip(true), 4000);
    const hideTimer = setTimeout(() => setTooltip(false), 9000);
    return () => {
      clearTimeout(tipTimer);
      clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3">
      {/* Tooltip bubble */}
      <div
        className={`transition-all duration-500 ${
          tooltip
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        <div className="glass-card rounded-2xl rounded-br-sm px-4 py-3 shadow-xl max-w-[200px]">
          <p className="text-xs text-foreground/80 leading-relaxed">
            Need help choosing? DM us on Instagram!
          </p>
        </div>
      </div>

      {/* Instagram button */}
      <a
        href="https://ig.me/m/kisatisu"
        target="_blank"
        rel="noopener noreferrer"
        className="instagram-float relative flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#F77737] text-white rounded-full shadow-lg shadow-[#E1306C]/30 transition-transform hover:scale-110 active:scale-95"
        onMouseEnter={() => setTooltip(true)}
        onMouseLeave={() => setTooltip(false)}
      >
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
        </svg>
      </a>
    </div>
  );
}
