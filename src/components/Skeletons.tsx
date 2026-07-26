import React from 'react';

export const CardSkeleton: React.FC = () => {
  return (
    <div className="border border-neutral-200/50 dark:border-neutral-800/50 rounded-lg overflow-hidden bg-white/50 dark:bg-white/5 shadow-sm p-4 animate-pulse">
      <div className="w-full h-48 bg-neutral-200 dark:bg-neutral-800 rounded-md mb-4"></div>
      <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded-md w-1/3 mb-2"></div>
      <div className="h-6 bg-neutral-200 dark:bg-neutral-800 rounded-md w-3/4 mb-4"></div>
      <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded-md w-5/6 mb-2"></div>
      <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded-md w-1/2 mb-4"></div>
      <div className="flex justify-between items-center pt-4 border-t border-neutral-200/50 dark:border-neutral-800/50">
        <div className="w-1/4 h-8 bg-neutral-200 dark:bg-neutral-800 rounded-md"></div>
        <div className="w-1/3 h-10 bg-neutral-200 dark:bg-neutral-800 rounded-md"></div>
      </div>
    </div>
  );
};

export const ListSkeleton: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      <CardSkeleton />
      <CardSkeleton />
    </div>
  );
};
