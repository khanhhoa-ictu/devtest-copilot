import React from "react";

function Logo() {
  return (
    <svg
      width="160"
      height="40"
      viewBox="0 0 160 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0" y="4" width="32" height="32" rx="8" fill="#6366F1" />

      <path
        d="M12 20L16 16M12 20L16 24"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 16L24 20L20 24"
        stroke="white"
        stroke-width="2"
        stroke-linecap="round"
      />

      <circle cx="26" cy="10" r="2" fill="white" />
      <text
        x="44"
        y="26"
        fill="white"
        font-family="Inter, sans-serif"
        font-size="16"
        font-weight="600"
      >
        AI Copilot
      </text>
    </svg>
  );
}

export default Logo;
