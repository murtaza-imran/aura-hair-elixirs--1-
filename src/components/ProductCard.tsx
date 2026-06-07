/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, Star, ShoppingBag, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  key?: string;
}

const AVATAR_FALLBACK = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120&auto=format&fit=crop';

export default function ProductCard({ product }: ProductCardProps) {
  const { toggleWishlist, isInWishlist, addToCart, navigateTo, formatPrice } = useApp();
  const wishlisted = isInWishlist(product.id);

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleToDetail = () => {
    navigateTo('product-detail', product.id);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={handleToDetail}
      className="group relative bg-gradient-to-b from-stone-900 to-stone-950 border border-amber-500/20 hover:border-amber-400/40 rounded-xl overflow-hidden flex flex-col h-full cursor-pointer transition-all duration-500 shadow-[0_4px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_15px_40px_rgba(245,158,11,0.15)]"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-950">
        <img
          src={product.imageUrl || 'https://images.pexels.com/photos/3321416/pexels-photo-3321416.jpeg?auto=compress&cs=tinysrgb&w=800'}
          alt={product.name}
          referrerPolicy="no-referrer-when-downgrade"
          onError={(e) => {
            e.currentTarget.src = 'https://images.pexels.com/photos/3321416/pexels-photo-3321416.jpeg?auto=compress&cs=tinysrgb&w=800';
            e.currentTarget.onerror = null;
          }}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out brightness-[0.9] group-hover:brightness-[0.98]"
        />

        {/* Subtle Dark Inward Gradient */}
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-stone-950/40 to-transparent pointer-events-none" />

        {/* Category Label Tag */}
        <span className="absolute top-3 left-3 px-2 py-1 rounded bg-stone-950/80 backdrop-blur-md border border-amber-500/20 text-[9px] uppercase tracking-widest font-mono font-medium text-amber-400">
          {product.categoryLabel}
        </span>

        {/* Wishlist Heart */}
        <button
          id={`wishlist-toggle-${product.id}`}
          onClick={handleToggleWishlist}
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center bg-stone-950/80 backdrop-blur-md border border-amber-950/20 hover:border-amber-500/40 text-stone-300 hover:text-amber-400 transition-colors cursor-pointer"
          title={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart
            className={`w-4 h-4 transition-transform active:scale-75 ${
              wishlisted ? 'fill-amber-500 text-amber-500' : ''
            }`}
          />
        </button>

        {/* Hover Quick Actions */}
        <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
          <button
            onClick={handleToDetail}
            className="p-3 rounded-full bg-stone-100 text-stone-950 hover:bg-amber-400 transition-colors flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 cursor-pointer"
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={handleAddToCart}
            className="p-3 rounded-full bg-stone-950 border border-amber-500/50 text-amber-400 hover:bg-amber-400 hover:text-stone-950 transition-colors flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75 cursor-pointer"
            title="Add to Cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-serif text-sm tracking-widest text-stone-100 font-semibold mb-1 group-hover:text-amber-300 transition-colors">
          {product.name}
        </h3>

        <p className="text-[10px] text-stone-500 font-sans tracking-tight mb-3 line-clamp-1">
          {product.tagline}
        </p>

        {/* Stars */}
        <div className="flex items-center space-x-1.5 mb-3 mt-auto">
          <div className="flex text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating) ? 'fill-amber-500' : 'text-stone-700'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] font-mono font-medium text-stone-400">{product.rating}</span>
          <span className="text-[9px] font-mono text-stone-600">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline justify-between pt-2 border-t border-amber-950/10">
          <div className="flex items-baseline space-x-2">
            <span className="font-serif text-sm tracking-wider font-semibold text-stone-100">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-[10px] text-stone-600 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <span className="text-[10px] font-mono font-medium text-stone-500">
            {product.volume.split(' / ')[0]}
          </span>
        </div>

        {/* Mobile Add to Cart */}
        <button
          onClick={handleAddToCart}
          className="mt-4 w-full md:hidden py-2 bg-stone-950 hover:bg-amber-500 text-amber-400 hover:text-stone-950 font-bold tracking-widest text-[9px] uppercase border border-amber-500/20 active:scale-95 transition-all flex items-center justify-center space-x-1"
        >
          <ShoppingBag className="w-3 h-3" />
          <span>Add to Bag</span>
        </button>
      </div>
    </div>
  );
}