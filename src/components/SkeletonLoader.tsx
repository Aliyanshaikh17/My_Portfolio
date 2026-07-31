import React from 'react';

export const CardSkeleton: React.FC<{ height?: string; className?: string }> = ({
  height = 'h-64',
  className = '',
}) => {
  return (
    <div
      className={`bg-[#111111] border border-[#2C2C2C] rounded-3xl p-6 relative overflow-hidden animate-pulse ${height} ${className}`}
    >
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-12 h-12 rounded-2xl bg-[#1D1D1D]" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-[#1D1D1D] rounded w-1/3" />
          <div className="h-3 bg-[#1A1A1A] rounded w-1/2" />
        </div>
      </div>
      <div className="space-y-3 mt-6">
        <div className="h-4 bg-[#1D1D1D] rounded w-full" />
        <div className="h-4 bg-[#1D1D1D] rounded w-5/6" />
        <div className="h-4 bg-[#1D1D1D] rounded w-4/6" />
      </div>
      <div className="mt-8 flex gap-2">
        <div className="h-6 bg-[#1D1D1D] rounded-full w-20" />
        <div className="h-6 bg-[#1D1D1D] rounded-full w-24" />
        <div className="h-6 bg-[#1D1D1D] rounded-full w-16" />
      </div>
    </div>
  );
};

export const SectionSkeleton: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 animate-pulse">
      <div className="space-y-3 max-w-xl">
        <div className="h-5 bg-[#191919] border border-[#2C2C2C] rounded-full w-36" />
        <div className="h-10 bg-[#1D1D1D] rounded-xl w-3/4" />
        <div className="h-4 bg-[#1A1A1A] rounded-lg w-full" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </div>
  );
};

export const PageSkeleton: React.FC<{ title?: string }> = ({ title = 'Loading Content...' }) => {
  return (
    <div className="min-h-screen bg-[#080808] text-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Skeleton */}
        <div className="bg-[#111111] border border-[#2C2C2C] rounded-3xl p-8 mb-12 animate-pulse space-y-4">
          <div className="h-6 bg-[#EF233C]/20 rounded-full w-32" />
          <div className="h-10 bg-[#1D1D1D] rounded-xl w-2/3" />
          <div className="h-4 bg-[#1A1A1A] rounded-lg w-1/2" />
        </div>

        {/* Content Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <CardSkeleton height="h-80" />
          <CardSkeleton height="h-80" />
          <CardSkeleton height="h-80" />
        </div>
      </div>
    </div>
  );
};
