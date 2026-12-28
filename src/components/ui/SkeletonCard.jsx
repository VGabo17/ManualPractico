import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="mp-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="mp-skeleton h-10 w-10 rounded-xl" />
        <div className="mp-skeleton h-5 w-24 rounded-full" />
      </div>
      <div className="mt-4 space-y-2">
        <div className="mp-skeleton h-5 w-2/3" />
        <div className="mp-skeleton h-3.5 w-full" />
        <div className="mp-skeleton h-3.5 w-4/5" />
      </div>
      <div className="mt-4 flex gap-2">
        <div className="mp-skeleton h-8 flex-1 rounded-lg" />
        <div className="mp-skeleton h-8 flex-1 rounded-lg" />
        <div className="mp-skeleton h-8 flex-1 rounded-lg" />
      </div>
      <div className="mt-5 flex items-center justify-between pt-3 border-t border-[var(--border-color)]">
        <div className="mp-skeleton h-7 w-24" />
        <div className="mp-skeleton h-9 w-28 rounded-xl" />
      </div>
    </div>
  );
}
