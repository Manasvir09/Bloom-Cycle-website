import React from 'react';
import { Flower2 } from 'lucide-react';

interface BrandMarkProps {
  size?: 'sm' | 'md';
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 'md' }) => {
  return (
    <div className="flex items-center gap-2 min-w-0">
      <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
        <Flower2 className="w-5 h-5" aria-hidden="true" />
      </div>
      <span
        className={`font-headline font-semibold text-on-surface whitespace-nowrap shrink-0 ${
          size === 'sm' ? 'text-[22px] leading-7' : 'text-[26px] leading-8'
        }`}
      >
        BloomCycle
      </span>
    </div>
  );
};
