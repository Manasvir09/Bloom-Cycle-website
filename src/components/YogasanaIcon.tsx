import React from 'react';

interface YogasanaIconProps {
  className?: string;
}

export const YogasanaIcon: React.FC<YogasanaIconProps> = ({
  className = 'w-4 h-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="5" r="2.2" />
    <path d="M7.5 14.5 L9.5 10.6 C10.3 9.7 13.7 9.7 14.5 10.6 L16.5 14.5" />
    <path d="M12 10 V15.5" />
    <path d="M5 18.2 C7 15.8 10 15.5 12 16.8 C14 15.5 17 15.8 19 18.2 C16.5 20.1 13.8 19.7 12 18.8 C10.2 19.7 7.5 20.1 5 18.2 Z" />
  </svg>
);
