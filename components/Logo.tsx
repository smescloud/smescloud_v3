"use client";

export default function Logo({ size = 36 }: { size?: number }) {
  const s = size;
  return (
    <span className="flex items-center gap-2" aria-label="SMESCloud home">
      <svg
        width={s}
        height={s}
        viewBox="0 0 64 64"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <g>
          <path
            d="M42 28c-.7-6.6-6.2-12-13-12-5 0-9.4 2.9-11.5 7.2C11.9 24 8 28.6 8 34c0 6.1 4.9 11 11 11h22c5.5 0 10-4.5 10-10 0-5.2-4-9.5-9-10z"
            fill="none"
            stroke="url(#g)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0; 0 -1; 0 0"
              dur="3s"
              repeatCount="indefinite"
            />
          </path>

          <circle cx="22" cy="42" r="2" fill="#06b6d4">
            <animate
              attributeName="opacity"
              values="0;1;0"
              dur="2.2s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="42" cy="42" r="2" fill="#2563eb">
            <animate
              attributeName="opacity"
              values="0;1;0"
              dur="2.2s"
              begin="1.1s"
              repeatCount="indefinite"
            />
          </circle>
        </g>
      </svg>
      <span className="text-x1 font-extrabold tracking-tight text-gray-900">
        SMESCloud
      </span>
    </span>
  );
}

