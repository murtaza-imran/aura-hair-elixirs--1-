/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, Ticket } from 'lucide-react';
import { motion } from 'motion/react';

export default function Cart() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    navigateTo,
    applyPromoCode,
    discountPercentage,
    promoCode,
    currentUser,
    addToast,
    formatPrice,
  } = useApp();

  const [couponInput, setCouponInput] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discount = (subtotal * discountPercentage) / 100;
  const shippingFee = subtotal > 50 || subtotal === 0 ? 0 : 15;
  const total = subtotal - discount + shippingFee;

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    applyPromoCode(couponInput);
    setCouponInput('');
  };

  const handleCheckoutNav = () => {
    if (!currentUser || !currentUser.isAuthenticated) {
      addToast('Please log in or sign up first to proceed to secure checkout.', 'error');
      navigateTo('login');
      return;
    }
    navigateTo('checkout');
  };

  return (
    <motion.div
      id="cart-root"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      className="max-w-7xl mx-auto px-4 md:px-8 py-12 text-stone-100"
    >
      <header id="cart-header" className="mb-12">
        <h1 className="font-serif text-3xl md:text-4xl tracking-widest text-stone-100 uppercase">
          Your Shopping Bag
        </h1>
        <div className="h-0.5 w-12 bg-amber-500 mt-3" />
      </header>

      {cart.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Cart Items List */}
          <div className="lg:col-span-8 space-y-6">
            <div className="border-b border-amber-950/15 pb-3 hidden md:grid grid-cols-12 text-[10px] uppercase font-mono tracking-widest text-stone-500">
              <span className="col-span-6">Selected Elixirs</span>
              <span className="col-span-2 text-center">Price</span>
              <span className="col-span-2 text-center">Quantity</span>
              <span className="col-span-2 text-right">Subtotal</span>
            </div>

            <div className="divide-y divide-amber-950/10">
              {cart.map((item) => (
                <div
                  id={`cart-item-${item.product.id}`}
                  key={item.product.id}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                >
                  {/* Item Image and Title details */}
                  <div className="col-span-6 flex items-center space-x-4">
                    <div
                      onClick={() => navigateTo('product-detail', item.product.id)}
                      className="w-20 h-24 rounded overflow-hidden bg-stone-950 shrink-0 border border-amber-950/20 cursor-pointer"
                    >
                      <img
                        src={item.product.imageUrl || 'https://images.unsplash.com/photo-1608248597279-f99d165bfcbc?q=80&w=600&auto=format&fit=crop'}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4
                        onClick={() => navigateTo('product-detail', item.product.id)}
                        className="font-serif text-sm text-stone-200 tracking-wider font-semibold hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        {item.product.name}
                      </h4>
                      <p className="text-[10px] text-amber-500 font-mono mt-0.5">{item.product.volume.split(' / ')[0]}</p>
                      
                      <button
                        id={`cart-remove-${item.product.id}`}
                        onClick={() => removeFromCart(item.product.id)}
                        className="flex items-center space-x-1 mt-3 text-red-400 hover:text-red-300 transition-colors text-[10px] uppercase tracking-wider font-semibold focus:outline-none"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove Item</span>
                      </button>
                    </div>
                  </div>

                  {/* Price display */}
                  <div className="col-span-2 text-left md:text-center">
                    <span className="md:hidden text-[10px] uppercase font-mono tracking-widest text-stone-500 mr-2">Price:</span>
                    <span className="font-serif text-sm tracking-wider font-semibold font-medium text-stone-300">{formatPrice(item.product.price)}</span>
                  </div>

                  {/* Quantity Actions */}
                  <div className="col-span-2 flex justify-start md:justify-center">
                    <div className="flex bg-stone-900 border border-amber-950/20 rounded h-10 overflow-hidden items-center">
                      <button
                        id={`cart-minus-${item.product.id}`}
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-full text-stone-400 hover:bg-stone-800 transition-colors font-bold"
                      >
                        -
                      </button>
                      <span className="w-8 h-full flex items-center justify-center font-mono text-xs text-stone-200 font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        id={`cart-plus-${item.product.id}`}
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-full text-stone-400 hover:bg-stone-800 transition-colors font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Total Calculations */}
                  <div className="col-span-2 text-left md:text-right">
                    <span className="md:hidden text-[10px] uppercase font-mono tracking-widest text-stone-500 mr-2">Total:</span>
                    <span className="font-serif text-sm tracking-widest text-stone-100 font-semibold">{formatPrice(item.product.price * item.quantity)}</span>
                  </div>

                </div>
              ))}
            </div>

            {/* Quick Promo Area */}
            <div className="py-6 border-t border-amber-950/10">
              <form onSubmit={handleCouponSubmit} className="flex flex-col sm:flex-row max-w-sm gap-2">
                <input
                  type="text"
                  placeholder="Promo Code (AURELIA20 / GOLDEN)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="bg-stone-900 border border-amber-950/20 rounded px-3 py-2 text-xs text-stone-200 placeholder-stone-600 focus:outline-none focus:border-amber-500 flex-grow"
                />
                <button
                  type="submit"
                  className="px-5 py-2 rounded bg-stone-950 text-amber-400 border border-amber-550/35 hover:bg-amber-500 hover:text-stone-950 font-bold tracking-widest text-[9px] uppercase transition-all"
                >
                  Apply Code
                </button>
              </form>
              
              {promoCode && (
                <div className="mt-3 inline-flex items-center space-x-1.5 text-emerald-400 text-[10px] font-mono uppercase tracking-wider">
                  <Ticket className="w-3.5 h-3.5" />
                  <span>Promo Code applied: {promoCode} ({discountPercentage}% Off)</span>
                </div>
              )}
            </div>

          </div>

          {/* Right Side: Luxury Bill Summary Card */}
          <div className="lg:col-span-4 bg-stone-900 border border-amber-950/25 p-6 rounded-lg space-y-6 shadow-2xl">
            <h3 className="font-serif text-base tracking-widest text-stone-100 uppercase border-b border-amber-950/15 pb-3">
              Order Summary
            </h3>
            
            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-stone-400">
                <span>Subtotal</span>
                <span className="font-mono text-stone-300 font-semibold">{formatPrice(subtotal)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Exclusive Privilege Discount</span>
                  <span className="font-mono font-semibold">-{formatPrice(discount)}</span>
                </div>
              )}

              <div className="flex justify-between text-stone-400">
                <span>Luxury Shipping</span>
                <span className="font-mono text-stone-300 font-semibold">
                  {shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}
                </span>
              </div>
              
              {shippingFee > 0 && (
                <p className="text-[10px] text-stone-500 font-sans tracking-wide">
                  Spend {formatPrice(50 - subtotal)} more for complimentary shipping.
                </p>
              )}

              <div className="border-t border-amber-950/15 pt-4 flex justify-between text-sm">
                <span className="font-serif text-stone-200 uppercase tracking-widest font-semibold">Absolute Total</span>
                <span className="font-serif text-amber-400 font-semibold font-bold">{formatPrice(total)}</span>
              </div>
            </div>

            <button
              id="cart-checkout-btn"
              onClick={handleCheckoutNav}
              className="w-full h-12 rounded bg-gradient-to-r from-amber-600 to-amber-400 hover:from-amber-500 hover:to-amber-300 text-stone-950 font-bold uppercase tracking-widest text-[10px] shadow-[0_4px_30px_rgba(245,158,11,0.2)] hover:shadow-[0_8px_35px_rgba(245,158,11,0.3)] active:scale-98 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Secure Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-[10px] text-stone-500 text-center tracking-wide font-mono flex items-center justify-center space-x-1.5 uppercase pt-2 border-t border-amber-950/10">
              <ShieldCheck className="w-4 h-4 text-amber-500/60" />
              <span>Encrypted SSL Secure Network</span>
            </div>

          </div>

        </div>
      ) : (
        <div id="cart-empty-view" className="text-center py-20 border border-amber-950/10 rounded-lg bg-stone-950/50 max-w-2xl mx-auto">
          <ShoppingBag className="w-12 h-12 text-stone-600 mx-auto mb-4" />
          <p className="font-serif text-lg text-stone-400 mb-2">Your Shopping Bag is Empty</p>
          <p className="text-stone-600 text-xs mb-8 font-sans">
            It looks like you have not added any elixirs yet. Explore our curated range of 10 elite hair oils to find your perfect match.
          </p>
          <button
            onClick={() => navigateTo('shop')}
            className="px-8 py-3 bg-stone-950 hover:bg-stone-900 text-amber-400 border border-amber-500/20 hover:border-amber-400 rounded text-xs uppercase tracking-widest font-semibold transition-all"
          >
            Browse The Collections
          </button>
        </div>
      )}
    </motion.div>
  );
}
