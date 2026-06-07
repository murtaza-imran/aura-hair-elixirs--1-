/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { Heart, Star, ShoppingBag, ArrowLeft, Droplet, Sparkles, Check, ArrowRight, Award, MessageSquare, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../lib/firebase';
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';

type TabId = 'benefits' | 'ingredients' | 'usage';

export default function ProductDetail() {
  const { selectedProductId, addToCart, toggleWishlist, isInWishlist, navigateTo, currentUser, addToast, formatPrice } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<TabId>('benefits');
  const [isLoading, setIsLoading] = useState(true);

  // Firestore & Review states
  const [dbReviews, setDbReviews] = useState<any[]>([]);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  const product = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];
  const wishlisted = isInWishlist(product.id);

  // High quality static baseline reviews to populate products initially
  const mockReviews = [
    {
      id: 'mock_1',
      displayName: 'Lady Penelope',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
      rating: 5,
      comment: `Indeed, this is pure botanical luxury. The light nature of this oil has revitalized my crown with magnificent volume. An essential element of my weekly self-care ritual.`,
      createdAt: '2026-05-18T14:40:00.000Z'
    },
    {
      id: 'mock_2',
      displayName: 'Arthur Pendelton',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
      rating: 4,
      comment: `Extremely pure scent and stellar consistency. It harmonizes the scalp and provides an intense satin luster that endures for days. Worthy of its cult-classic status.`,
      createdAt: '2026-05-24T09:12:00.000Z'
    }
  ];

  const allReviews = [...dbReviews, ...mockReviews];

  // Load reviews from Firestore
  const loadProductReviews = async (productId: string) => {
    try {
      const q = query(
        collection(db, 'reviews'),
        where('productId', '==', productId)
      );
      const querySnapshot = await getDocs(q);
      const fetched: any[] = [];
      querySnapshot.forEach((doc) => {
        fetched.push({ id: doc.id, ...doc.data() });
      });
      fetched.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setDbReviews(fetched);
    } catch (err) {
      console.error('Error loading product reviews:', err);
    }
  };

  useEffect(() => {
    setQuantity(1);
    setActiveTab('benefits');

    // Simulate elite luxury page skeleton load
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 550);

    if (selectedProductId) {
      loadProductReviews(selectedProductId);
    }

    return () => clearTimeout(timer);
  }, [selectedProductId]);

  const handleDecrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !currentUser.isAuthenticated) {
      addToast('Please login first to submit a review.', 'error');
      navigateTo('login');
      return;
    }
    if (!newReviewComment.trim()) {
      addToast('Please share your experience in the feedback ledger.', 'error');
      return;
    }

    setIsSubmittingReview(true);
    try {
      const reviewDoc = {
        productId: product.id,
        userId: currentUser.uid || currentUser.email,
        displayName: currentUser.fullName,
        avatarUrl: currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
        rating: newReviewRating,
        comment: newReviewComment,
        createdAt: new Date().toISOString()
      };

      const docRef = await addDoc(collection(db, 'reviews'), reviewDoc);
      setDbReviews((prev) => [{ id: docRef.id, ...reviewDoc }, ...prev]);
      setNewReviewComment('');
      setNewReviewRating(5);
      addToast('Your review has been preserved in the database.', 'success');
    } catch (err) {
      addToast('Could not save your thoughts. Let us try again.', 'error');
      console.error(err);
    } finally {
      setIsSubmittingReview(false);
    }
  };

  // Recommendations: Suggest complementary hair oils based on overlapping benefits (shine, moisture, growth) and category synergy
  const recommendations = PRODUCTS.filter((p) => p.id !== product.id)
    .map((p) => {
      const currentWords = product.benefits
        .join(' ')
        .toLowerCase()
        .split(/[\s,.\-\/]+/)
        .filter(w => w.length > 3 && !['with', 'your', 'from', 'this', 'that', 'have', 'each', 'their', 'deeply'].includes(w));

      const otherWords = p.benefits
        .join(' ')
        .toLowerCase()
        .split(/[\s,.\-\/]+/)
        .filter(w => w.length > 3);

      const overlap = otherWords.filter(w => currentWords.includes(w));
      const score = Array.from(new Set(overlap)).length + (p.category !== product.category ? 2 : 0);
      return { p, score };
    })
    .sort((a, b) => b.score - a.score)
    .map(item => item.p)
    .slice(0, 3);

  const tabs: { id: TabId; label: string }[] = [
    { id: 'benefits', label: 'Efficacy & Benefits' },
    { id: 'ingredients', label: 'Pure Ingredients' },
    { id: 'usage', label: 'Application Ritual' },
  ];

  // Dynamic Shimmer Loader Fallback
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 text-stone-100 animate-pulse">
        {/* Back button skeleton */}
        <div className="w-32 h-4 bg-stone-900 rounded mb-8" />
        
        {/* Main 2-Col Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: aspect-square Photo Stage */}
          <div className="lg:col-span-6 aspect-square rounded-xl bg-stone-900 border border-amber-950/15 relative overflow-hidden">
            <div className="absolute inset-x-0 bottom-0 h-1/4 bg-stone-950/20" />
          </div>
          
          {/* Right: Info parameters */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="w-24 h-5 bg-stone-900 rounded-full" />
              <div className="w-3/4 h-10 bg-stone-900 rounded" />
              <div className="w-1/2 h-4 bg-stone-900 rounded italic" />
            </div>

            <div className="w-1/3 h-4 bg-stone-900 rounded" />
            
            <div className="h-12 border-t border-b border-amber-950/10 flex items-center justify-between">
              <div className="w-20 h-6 bg-stone-900 rounded" />
              <div className="w-28 h-4 bg-stone-900 rounded" />
            </div>

            <div className="space-y-2">
              <div className="w-full h-3 bg-stone-900 rounded animate-[shimmer_1.5s_infinite]" />
              <div className="w-full h-3 bg-stone-900 rounded h-10" />
            </div>

            <div className="flex gap-4 pt-4">
              <div className="w-28 h-12 bg-stone-900 rounded-lg" />
              <div className="flex-grow h-12 bg-stone-900 rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      id="product-detail-root"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 md:px-8 py-8 text-stone-100"
    >
      {/* Return Navigation indicator */}
      <button
        id="detail-back-btn"
        onClick={() => navigateTo('shop')}
        className="flex items-center space-x-2 text-stone-400 hover:text-amber-400 text-xs uppercase tracking-widest font-semibold mb-8 group transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Return to Catalog</span>
      </button>

      {/* Main 2-Column Product Profile block */}
      <section id="detail-main-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left: Magnificent Interactive Photo Frame */}
        <div className="lg:col-span-6 relative aspect-square rounded-xl overflow-hidden bg-stone-950 border border-amber-950/20 shadow-2xl">
          <img
            src={product.imageUrl || 'https://images.unsplash.com/photo-1608248597279-f99d165bfcbc?q=80&w=600&auto=format&fit=crop'}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-stone-950/10 pointer-events-none" />
          
          <button
            id={`detail-heart-toggle-${product.id}`}
            onClick={() => toggleWishlist(product)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center bg-stone-950/80 backdrop-blur-md border border-amber-500/10 hover:border-amber-500 text-stone-300 hover:text-amber-450 transition-colors cursor-pointer shadow-lg"
          >
            <Heart className={`w-5 h-5 ${wishlisted ? 'fill-amber-500 text-amber-500' : ''}`} />
          </button>
        </div>

        {/* Right: Splendor Product Parameters Cluster */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500 font-bold border border-amber-500/20 px-2.5 py-1 rounded-full bg-amber-500/5 inline-block">
              {product.categoryLabel}
            </span>
            <h1 className="font-serif text-3xl md:text-4xl tracking-widest leading-tight text-stone-100">
              {product.name}
            </h1>
            <p className="text-stone-400 italic text-xs md:text-sm font-sans tracking-wide">
              "{product.tagline}"
            </p>
          </div>

          {/* Golden Stars Rating Group */}
          <div className="flex items-center space-x-2 mt-2">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating) ? 'fill-amber-500 text-amber-500' : 'text-stone-700'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-mono font-medium text-stone-300">{product.rating}</span>
            <span className="text-stone-600">|</span>
            <span className="text-[11px] text-stone-500 font-mono">({allReviews.length} Verified Cult Reviews)</span>
          </div>

          {/* Pricing Segments */}
          <div className="py-4 border-t border-b border-amber-950/15 flex items-baseline justify-between">
            <div className="flex items-baseline space-x-3">
              <span className="font-serif text-2xl tracking-wider text-stone-100 font-bold">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xs text-stone-600 line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>
            <span className="text-xs text-stone-400 font-mono tracking-wide">Bottle Capacity: {product.volume}</span>
          </div>

          <p className="text-stone-300 text-xs leading-relaxed font-sans font-light">
            {product.description}
          </p>

          {/* Interactivity: Quantity Actions and Shopping Bag Commit */}
          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            
            <div className="flex h-12 bg-stone-900 border border-amber-950/20 rounded-lg overflow-hidden shrink-0">
              <button
                id="qty-minus-btn"
                onClick={handleDecrease}
                className="w-12 h-full text-stone-400 hover:bg-stone-800 transition-colors text-sm font-semibold focus:outline-none"
              >
                -
              </button>
              <span className="w-12 h-full flex items-center justify-center font-mono text-xs font-bold text-stone-200">
                {quantity}
              </span>
              <button
                id="qty-plus-btn"
                onClick={handleIncrease}
                className="w-12 h-full text-stone-400 hover:bg-stone-800 transition-colors text-sm font-semibold focus:outline-none"
              >
                +
              </button>
            </div>

            <button
              id="detail-add-cart-btn"
              onClick={handleAddToCart}
              className="flex-grow h-12 rounded bg-gradient-to-r from-amber-600 to-amber-400 hover:from-amber-500 hover:to-amber-300 text-stone-950 font-bold uppercase tracking-widest text-[10px] shadow-[0_4px_30px_rgba(245,158,11,0.2)] hover:shadow-[0_8px_35px_rgba(245,158,11,0.3)] active:scale-98 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              <span>Add to Shopping Bag • {formatPrice(product.price * quantity)}</span>
            </button>

          </div>

          {/* Aesthetic Form Safety Labels */}
          <div className="grid grid-cols-2 gap-3 pt-2 text-[10px] text-stone-500 font-mono uppercase tracking-wider">
            <div className="flex items-center space-x-1.5">
              <Droplet className="w-3.5 h-3.5 text-amber-500/60" />
              <span>Dermatologically Safe</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500/60" />
              <span>100% Bio-Organic</span>
            </div>
          </div>

        </div>
      </section>

      {/* Structured Content Tab Groups (Benefits, Ingredients, Usage instructions) */}
      <section id="detail-tabs" className="mt-20 border-t border-amber-950/10 pt-16">
        <div className="border-b border-amber-950/10 flex space-x-8 mb-8 overflow-x-auto pb-1">
          {tabs.map((tab) => (
            <button
              id={`detail-tab-btn-${tab.id}`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative py-3 text-xs tracking-widest uppercase font-semibold transition-colors focus:outline-none cursor-pointer whitespace-nowrap ${
                activeTab === tab.id ? 'text-amber-400' : 'text-stone-500 hover:text-stone-300'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeDetailTabIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-500"
                />
              )}
            </button>
          ))}
        </div>

        {/* Dynamic Tab Body Panel with smooth fades */}
        <div id="detail-tab-view" className="min-h-[150px] max-w-3xl">
          <AnimatePresence mode="wait">
            {activeTab === 'benefits' && (
              <motion.div
                key="benefits"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <p className="text-stone-400 text-xs leading-relaxed font-sans mb-2">
                  Designed inside botanical science clinics, our formulation targets biological pathways to achieve absolute crown restoration:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start space-x-3 p-3 bg-stone-900/40 rounded border border-amber-950/5">
                      <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <p className="text-xs text-stone-300 font-sans leading-relaxed">{benefit}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'ingredients' && (
              <motion.div
                key="ingredients"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <p className="text-stone-400 text-xs leading-relaxed font-sans">
                  The absolute truth is written in our formulations. We believe in completely zero synthetics, petroleum lubricants, or parabens.
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono text-stone-300 uppercase tracking-widest leading-relaxed">
                  {product.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-center space-x-2 border-l-2 border-amber-500 pl-3 py-1 bg-stone-900/15">
                      {ing}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {activeTab === 'usage' && (
              <motion.div
                key="usage"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <p className="text-stone-400 text-xs leading-relaxed font-sans">
                  Follow the ritual to activate botanical cell responses. Best performed inside calm surrounding conditions:
                </p>
                <div className="space-y-3">
                  {product.usage.map((step, i) => (
                    <div key={i} className="flex items-start space-x-4">
                      <span className="w-6 h-6 rounded-full border border-amber-500/30 text-amber-400 bg-stone-900 flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
                        0{i + 1}
                      </span>
                      <p className="text-xs text-stone-300 font-sans leading-relaxed pt-0.5">{step}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section id="reviews-section" className="mt-24 border-t border-amber-950/10 pt-16">
        <header className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-500 font-semibold">User Experience Ledgers</span>
          <h2 className="font-serif text-2xl md:text-3xl tracking-widest uppercase">CUSTOMER RITUAL REVIEWS</h2>
          <p className="text-stone-500 text-xs">
            True evaluations archived in the database. Read genuine testimonies from verified elixirs enthusiasts.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Panel: Stats and Submission form */}
          <div className="lg:col-span-4 space-y-8 bg-stone-900/50 border border-amber-950/15 p-6 rounded-lg shadow-xl">
            {/* Core Stats Cluster */}
            <div>
              <h4 className="font-serif text-sm text-stone-200 uppercase tracking-widest font-semibold mb-4">Apothecary Summary</h4>
              <div className="flex items-center space-x-4">
                <span className="font-serif text-4xl text-amber-400 font-bold">{product.rating}</span>
                <div>
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-500 text-amber-500' : 'text-stone-700'}`}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] text-stone-500 mt-1 font-mono">Based on {allReviews.length} evaluated reviews</p>
                </div>
              </div>
            </div>

            {/* Submission Form segment */}
            <div className="border-t border-amber-950/10 pt-6">
              <h4 className="font-serif text-xs text-stone-200 uppercase tracking-widest font-bold mb-4 flex items-center space-x-1.5 animate-pulse">
                <MessageSquare className="w-3.5 h-3.5 text-amber-500" />
                <span>WRITE A SOVEREIGN REVIEW</span>
              </h4>

              {currentUser && currentUser.isAuthenticated ? (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  
                  {/* Rating Selector */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-stone-500 uppercase tracking-wider block">Select Evaluation Score:</label>
                    <div className="flex items-center space-x-1.5">
                      {[1, 2, 3, 4, 5].map((starsCount) => (
                        <button
                          key={starsCount}
                          type="button"
                          onClick={() => setNewReviewRating(starsCount)}
                          className="text-stone-700 hover:text-amber-500 focus:outline-none transition-transform active:scale-75 cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              starsCount <= newReviewRating ? 'fill-amber-500 text-amber-500 scale-105' : 'text-stone-700'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-[10px] font-mono text-stone-400 ml-2">
                        {newReviewRating === 5 ? 'Elite' : newReviewRating === 4 ? 'Excellent' : newReviewRating === 3 ? 'Average' : 'Subpar'}
                      </span>
                    </div>
                  </div>

                  {/* Feedback Message */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">Ritual Journey Notes:</label>
                    <textarea
                      placeholder="Share your application experiences, aromatic responses and crown restoratives..."
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                      rows={4}
                      className="w-full bg-stone-950 border border-amber-950/20 hover:border-amber-500/20 focus:border-amber-500 rounded px-3 py-2 text-xs text-stone-200 placeholder-stone-600 focus:outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingReview}
                    className="w-full h-10 rounded bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold tracking-widest text-[9px] uppercase shadow-lg active:scale-95 transition-all flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <span>{isSubmittingReview ? 'Preserving Entry...' : 'Preserve thoughts in Database'}</span>
                  </button>

                </form>
              ) : (
                <div className="text-center py-4 bg-stone-950/70 border border-amber-950/10 rounded p-4 space-y-4">
                  <p className="text-[11px] text-stone-500 leading-relaxed font-sans">
                    Authenticate your credentials to add text feedback on this formulation.
                  </p>
                  <button
                    onClick={() => navigateTo('login')}
                    className="px-4 py-2 border border-amber-500/30 text-amber-400 hover:bg-amber-400 hover:text-stone-950 rounded text-[9px] font-mono uppercase tracking-widest font-semibold transition-all cursor-pointer"
                  >
                    Secure Member Sign In
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: List of evaluated records */}
          <div className="lg:col-span-8 space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-amber-950">
            {allReviews.map((rev) => (
              <div
                key={rev.id}
                className="p-5 bg-stone-900 border border-amber-950/10 hover:border-amber-950/20 rounded-lg space-y-3 shadow-md transition-all sm:flex sm:items-start sm:space-x-4 sm:space-y-0"
              >
                {/* Reviewer Profile Picture */}
                <img
                  src={rev.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop'}
                  alt={rev.displayName}
                  className="w-10 h-10 rounded-full border border-amber-500/10 object-cover object-center shrink-0 shadow-lg"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-grow space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <div className="flex items-center space-x-1.5">
                      <span className="font-serif text-sm tracking-wide text-stone-200 font-semibold">{rev.displayName}</span>
                      <span className="text-[8px] font-mono uppercase tracking-wider text-emerald-500 bg-emerald-500/5 px-1.5 py-0.5 border border-emerald-500/10 rounded flex items-center space-x-0.5">
                        <Award className="w-2.5 h-2.5" />
                        <span>Verified Buyer</span>
                      </span>
                    </div>
                    <span className="text-[9px] font-mono text-stone-600">
                      {new Date(rev.createdAt).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>

                  {/* Stars indicators */}
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-500 text-amber-500' : 'text-stone-700'}`}
                      />
                    ))}
                  </div>

                  {/* Feedback Comment */}
                  <p className="text-xs text-stone-300 font-sans leading-relaxed">"{rev.comment}"</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Curated Recommendations slider */}
      {recommendations.length > 0 && (
        <section id="detail-recommendations" className="mt-24 border-t border-amber-950/10 pt-16">
          <h2 className="font-serif text-xl tracking-widest text-stone-100 mb-8 uppercase text-center md:text-left">
            HARMONIOUS RITUAL ACCENTS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {recommendations.map((rec) => (
              <div
                id={`rec-item-${rec.id}`}
                key={rec.id}
                onClick={() => navigateTo('product-detail', rec.id)}
                className="group cursor-pointer bg-stone-900 border border-amber-950/10 rounded overflow-hidden shadow-lg hover:border-amber-500/20 transition-all"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={rec.imageUrl || 'https://images.unsplash.com/photo-1608248597279-f99d165bfcbc?q=80&w=600&auto=format&fit=crop'}
                    alt={rec.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 brightness-90"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-xs text-stone-200 uppercase tracking-widest font-semibold group-hover:text-amber-400 transition-colors">
                      {rec.name}
                    </h4>
                    <p className="text-[10px] text-stone-500 mt-0.5">{rec.volume.split(' / ')[0]}</p>
                  </div>
                  <span className="font-serif text-xs font-bold text-amber-400">{formatPrice(rec.price)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </motion.div>
  );
}
