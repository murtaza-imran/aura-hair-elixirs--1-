/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function ProductSkeleton() {
  return (
    <div className="bg-stone-900/60 border border-amber-950/10 rounded-lg overflow-hidden flex flex-col h-full animate-pulse">
      
      {/* Product Image Stage Shimmer */}
      <div className="relative aspect-[4/5] bg-stone-950 flex items-center justify-center">
        {/* Shimmer gradient line */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-stone-850 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
        
        {/* Floating Category Tag Shimmer */}
        <div className="absolute top-3 left-3 w-16 h-4 bg-stone-852 bg-stone-800 rounded opacity-60" />
        
        {/* Floating Heart Shimmer */}
        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-stone-800 opacity-60" />
      </div>

      {/* Product Details Cluster Shimmer */}
      <div className="p-4 flex flex-col flex-grow space-y-3">
        {/* Title line */}
        <div className="w-4/5 h-4 bg-stone-800 rounded opacity-80" />
        
        {/* Tagline line */}
        <div className="w-11/12 h-3 bg-stone-850 rounded opacity-60" />

        {/* Review Stars Shimmer */}
        <div className="flex items-center space-x-1.5 pt-2 mt-auto">
          <div className="flex space-x-1">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-3 h-3 rounded-full bg-stone-800 opacity-60" />
            ))}
          </div>
          <div className="w-8 h-3 bg-stone-800 rounded opacity-60" />
        </div>

        {/* Pricing Segment Shimmer */}
        <div className="flex items-baseline justify-between pt-3 border-t border-amber-950/10">
          <div className="w-12 h-4 bg-stone-800 rounded opacity-80" />
          <div className="w-14 h-3 bg-stone-850 rounded opacity-50" />
        </div>
      </div>
    </div>
  );
}
