import React from 'react';

const ProductSkeleton = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-gray-200 dark:bg-gray-700 rounded-2xl shadow-lg animate-pulse overflow-hidden"
        >
          <div className="w-full h-64 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
          </div>
          <div className="p-6">
            <div className="h-6 w-3/4 bg-gray-300 dark:bg-gray-600 rounded mb-4"></div>
            <div className="h-4 w-1/2 bg-gray-300 dark:bg-gray-600 rounded mb-3"></div>
            <div className="h-8 w-1/3 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite linear;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
        }
      `}</style>
    </div>
  );
};

export default ProductSkeleton; 