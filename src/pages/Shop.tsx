/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import ProductSkeleton from '../components/ProductSkeleton';
import { Search, SlidersHorizontal, Grid, Star, ArrowUpDown } from 'lucide-react';
import { motion } from 'motion/react';

export default function Shop() {
  const { navigateTo } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('suggested');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate remote product retrieval delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [selectedCategory, sortBy]);

  const categories = [
    { id: 'all', label: 'All Elixirs' },
    { id: 'growth', label: 'Density & Growth' },
    { id: 'nourishment', label: 'Rich Nourishment' },
    { id: 'scalp-care', label: 'Scalp Harmonizing' },
    { id: 'rejuvenation', label: 'Deep Rejuvenation' },
  ];

  // Memoized filters to prevent slow updates
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Category Filter
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Search Query Filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }

    // Sort configurations
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } // Default "suggested" preserves hardcoded array order

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <motion.div
      id="shop-root"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 md:px-8 py-12 text-stone-100"
    >
      {/* Search Header */}
      <header id="shop-header" className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-500 font-semibold">Curated Apothecary</span>
        <h1 className="font-serif text-3xl md:text-5xl tracking-widest leading-tight text-stone-100">THE BOTANICAL SUITE</h1>
        <p className="text-stone-400 text-xs">
          Discover our diagnostic suite of ten pure hair botanical oils. Cold-pressed by hand and designed for hair density, cortex rejuvenation and exquisite shine.
        </p>
      </header>

      {/* Control Panel: Search & Filters */}
      <section id="shop-controls" className="mb-10 space-y-6">
        <div className="flex flex-col lg:flex-row gap-4 items-stretch justify-between">
          
          {/* Search Input bar */}
          <div className="relative flex-grow max-w-lg">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-500" />
            <input
              type="text"
              placeholder="Search active botanicals, ingredients, benefits..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-900 border border-amber-950/20 hover:border-amber-500/20 rounded-lg pl-11 pr-4 py-3 text-xs text-stone-200 placeholder-stone-600 focus:outline-none focus:border-amber-500 transition-colors selection:bg-amber-800"
            />
          </div>

          {/* Sort trigger option */}
          <div className="flex items-center space-x-3">
            <SlidersHorizontal className="w-4 h-4 text-stone-400" />
            <span className="text-[10px] uppercase font-semibold text-stone-400 whitespace-nowrap">Sort By :</span>
            <select
              id="shop-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-stone-900 border border-amber-950/20 rounded px-3 py-2 text-xs text-stone-300 focus:outline-none focus:border-amber-500 uppercase font-mono tracking-wider focus:ring-0"
            >
              <option value="suggested">Suggested Order</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Cult Rating</option>
            </select>
          </div>
        </div>

        {/* Categories Tab Pill Bar */}
        <div id="category-tabs" className="flex flex-wrap gap-2 pt-2 border-b border-amber-950/10 pb-4">
          {categories.map((cat) => (
            <button
              id={`cat-tab-${cat.id}`}
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded text-[10px] uppercase tracking-wider font-semibold border transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'border-amber-500 bg-amber-500/10 text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.1)]'
                  : 'border-amber-950/20 bg-stone-950 text-stone-400 hover:text-stone-200 hover:border-amber-950/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Grid Results display */}
      <section id="shop-results">
        {isLoading ? (
          <div id="shop-products-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-fade-in">
            {[...Array(8)].map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div id="shop-products-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-fade-in">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div id="no-products-fallback" className="text-center py-20 border border-amber-950/10 rounded-lg bg-stone-950/50">
            <p className="font-serif text-lg text-stone-400 mb-2">No Elixirs Match Your Criteria</p>
            <p className="text-stone-600 text-xs mb-6">Try refining your search text or choosing an alternate collection filter.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-6 py-2 border border-amber-500 text-amber-400 rounded text-xs uppercase tracking-widest font-semibold hover:bg-amber-400 hover:text-stone-950 transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </section>

      {/* Dynamic Trust Strip */}
      <section id="shop-trust" className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-b border-amber-950/10 py-10 text-center">
        <div>
          <p className="font-serif text-stone-200 font-semibold tracking-wider text-xs uppercase">Free Sovereign Shipping</p>
          <p className="text-[10px] text-stone-500 mt-1 font-sans">Delivered beautifully in carbon-neutral luxury boxes on all orders above $50.</p>
        </div>
        <div>
          <p className="font-serif text-stone-200 font-semibold tracking-wider text-xs uppercase">28-Day Radiance Guarantee</p>
          <p className="text-[10px] text-stone-500 mt-1 font-sans">If raw botanical locks do not glow in under 28 days, contact our botanical desk.</p>
        </div>
        <div>
          <p className="font-serif text-stone-200 font-semibold tracking-wider text-xs uppercase">Botanical Glass Screening</p>
          <p className="text-[10px] text-stone-500 mt-1 font-sans">Protected inside optical amber blocks to completely seal molecular strength.</p>
        </div>
      </section>

    </motion.div>
  );
}
