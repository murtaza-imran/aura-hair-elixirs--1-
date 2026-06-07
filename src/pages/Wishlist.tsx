/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { Heart, ShoppingBag, Eye, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart, navigateTo, formatPrice } = useApp();

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleToDetail = (productId: string) => {
    navigateTo('product-detail', productId);
  };

  return (
    <motion.div
      id="wishlist-root"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      className="max-w-7xl mx-auto px-4 md:px-8 py-12 text-stone-100"
    >
      <header id="wishlist-header" className="mb-12">
        <h1 className="font-serif text-3xl md:text-4xl tracking-widest text-stone-100 uppercase">
          Your Curated Wishlist
        </h1>
        <div className="h-0.5 w-12 bg-amber-500 mt-3" />
      </header>

      {wishlist.length > 0 ? (
        <div id="wishlist-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlist.map((product) => (
            <div
              id={`wishlist-card-${product.id}`}
              key={product.id}
              onClick={() => handleToDetail(product.id)}
              className="group relative bg-stone-900 border border-amber-950/20 hover:border-amber-500/30 rounded-lg overflow-hidden flex flex-col h-full cursor-pointer transition-all duration-300 shadow-xl"
            >
              {/* Product Image Stage */}
              <div className="relative aspect-[4/5] overflow-hidden bg-stone-950">
                <img
                  src={product.imageUrl || 'https://images.unsplash.com/photo-1608248597279-f99d165bfcbc?q=80&w=600&auto=format&fit=crop'}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500 brightness-[0.9]"
                />
                
                {/* Remove button floating */}
                <button
                  id={`wishlist-remove-btn-${product.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(product);
                  }}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center bg-stone-950/80 backdrop-blur-md border border-amber-950/20 hover:border-red-500 text-stone-300 hover:text-red-400 transition-colors cursor-pointer"
                  title="Remove from Wishlist"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>

                <span className="absolute top-3 left-3 px-2 py-1 rounded bg-stone-950/80 backdrop-blur-md border border-amber-500/10 text-[9px] uppercase tracking-widest font-mono text-amber-400">
                  {product.categoryLabel}
                </span>
              </div>

              {/* Product Info description */}
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-serif text-xs tracking-widest text-stone-100 font-semibold mb-1 uppercase">
                  {product.name}
                </h3>
                <p className="text-[10px] text-stone-500 mb-4 line-clamp-1">{product.tagline}</p>
                
                <div className="flex items-center justify-between mt-auto pt-2 border-t border-amber-950/10">
                  <span className="font-serif text-xs font-semibold text-stone-200">{formatPrice(product.price)}</span>
                  <span className="text-[10px] text-stone-600 font-mono">{product.volume.split(' / ')[0]}</span>
                </div>

                {/* Direct buttons */}
                <button
                  id={`wishlist-add-cart-${product.id}`}
                  onClick={(e) => handleAddToCart(e, product)}
                  className="mt-4 w-full py-2.5 bg-stone-950 hover:bg-amber-500 text-amber-400 hover:text-stone-950 font-bold tracking-widest text-[9px] uppercase border border-amber-500/20 active:scale-95 transition-all flex items-center justify-center space-x-1"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Transfer to Bag</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div id="wishlist-empty-view" className="text-center py-20 border border-amber-950/10 rounded-lg bg-stone-950/50 max-w-2xl mx-auto">
          <Heart className="w-12 h-12 text-stone-600 mx-auto mb-4" />
          <p className="font-serif text-lg text-stone-400 mb-2">No Saved Elixirs Found</p>
          <p className="text-stone-600 text-xs mb-8">
            You can keep products saved to review or purchase them later by clicking the heart icon on cards.
          </p>
          <button
            onClick={() => navigateTo('shop')}
            className="px-8 py-3 bg-stone-950 hover:bg-stone-900 text-amber-400 border border-amber-500/20 hover:border-amber-400 rounded text-xs uppercase tracking-widest font-semibold transition-all"
          >
            Explore Master Collections
          </button>
        </div>
      )}
    </motion.div>
  );
}
