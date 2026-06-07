/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS, TESTIMONIALS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { 
  Sparkles, 
  ArrowRight, 
  Droplet, 
  Star, 
  ShieldCheck, 
  HelpCircle, 
  Clock, 
  Check, 
  MessageCircle, 
  ChevronRight, 
  Eye, 
  RotateCcw, 
  PhoneCall, 
  Sparkle, 
  Smile, 
  Heart,
  User,
  CheckCircle2,
  Calendar,
  Leaf,
  ShoppingBag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Home() {
  const { navigateTo, toggleWishlist, isInWishlist, cart, formatPrice, addToast } = useApp();

  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured);

  // 1. Interactive States for Before & After
  const [activeTab, setActiveTab] = useState<'density' | 'texture'>('density');
  const [showAfterImage, setShowAfterImage] = useState(true);

  // 2. Interactive States for Reviews
  const [reviewsList, setReviewsList] = useState(TESTIMONIALS);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRole, setNewReviewRole] = useState('Verified Seeker, Pakistan');
  const [newReviewQuote, setNewReviewQuote] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [selectedReviewProduct, setSelectedReviewProduct] = useState(PRODUCTS[0].name);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  // 3. Interactive States for WhatsApp Custom Compiler
  const [whatsappPhone, setWhatsappPhone] = useState('+971505327854'); // Dubai standard style format
  const [customNote, setCustomNote] = useState('');
  const [selectedQuickConsult, setSelectedQuickConsult] = useState('I want a free botanical crown consultation');

  const AVATAR_POOL = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=120&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=120&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120&auto=format&fit=crop',
  ];

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewQuote.trim()) {
      addToast('Please input your name and premium experience quote.', 'error');
      return;
    }

    setIsSubmittingReview(true);
    setTimeout(() => {
      const randomAvatar = AVATAR_POOL[Math.floor(Math.random() * AVATAR_POOL.length)];
      const addedReview = {
        id: `t-${Date.now()}`,
        name: newReviewName,
        role: `${newReviewRole} (Reviewed: ${selectedReviewProduct})`,
        quote: newReviewQuote,
        rating: newReviewRating,
        avatarUrl: randomAvatar
      };

      setReviewsList([addedReview, ...reviewsList]);
      addToast('Your celestial review has been dispatched of the Chamak Ledger!', 'success');
      
      // Cleanup inputs
      setNewReviewName('');
      setNewReviewQuote('');
      setNewReviewRating(5);
      setIsSubmittingReview(false);
    }, 850);
  };

  // Compile Dynamic WhatsApp Order Link
  const handleWhatsAppOrder = () => {
    let orderDetails = '';
    let totalPKR = 0;

    if (cart.length > 0) {
      orderDetails = cart.map(item => {
        const itemPrice = Math.round(item.product.price * 278); // Convert USD price to PKR
        const subtotal = itemPrice * item.quantity;
        totalPKR += subtotal;
        return `• ${item.product.name} (x${item.quantity}) - Rs. ${subtotal.toLocaleString()}`;
      }).join('%0a');
    } else {
      // Prompt default argan selection as fallback
      const arganPrice = Math.round(48 * 278);
      orderDetails = `• Marrakesh Argan Elixir (x1) - Rs. ${arganPrice.toLocaleString()} (Featured Recommendations)`;
      totalPKR = arganPrice;
    }

    const brandHeader = `✨ CHAMAK DUBAI WALAY - LUXURY ORDER DISPATCH ✨`;
    const customerDossier = `%0a%0a💬 Consultation/Note: ${customNote || selectedQuickConsult}`;
    const cartSummary = `%0a%0a🛒 Proposed Elixirs:%0a${orderDetails}`;
    const calculation = `%0a%0a💰 Estimated Balance: Rs. ${totalPKR.toLocaleString()} (Cash on Delivery / Bank Transfer)`;
    const callToAction = `%0a%0a🌟 Please coordinate my delivery or answer my crown restoration queries!`;

    const fullMessage = `${brandHeader}${cartSummary}${calculation}${customerDossier}${callToAction}`;
    const encodedMessage = fullMessage.replace(/ /g, '%20');
    
    // Open wa.me link
    window.open(`https://wa.me/${whatsappPhone.replace(/\+/g, '')}?text=${encodedMessage}`, '_blank');
    addToast('Opening alchemical connection with our Dubai experts on WhatsApp...', 'success');
  };
  return (
    <motion.div
      id="homepage-root"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="text-stone-100 font-sans selection:bg-amber-800 selection:text-amber-100 pb-12"
    >
      {/* 1. Cinematic Glass Hero Showcase */}
      <section id="hero-showcase" className="relative min-h-[85vh] flex items-center justify-center px-4 overflow-hidden bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950">
        
        {/* Background Image Accent */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/luxury_hair_oil_hero_1780820174279.png"
            alt="Aurelia Gold Elixir"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35 object-center mix-blend-luminosity scale-102 filter blur-xs"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/70 to-stone-950" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-stone-950 to-transparent" />
        </div>

        {/* Hero Interactive Text Stage */}
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/5 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400 rotate-6" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-amber-300 font-semibold">
              The Alchemy of Crown Perfection — Dubai Walay
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-serif text-4xl md:text-6xl tracking-widest leading-tight"
          >
            CELESTIAL BEAUTY <br />
            <span className="bg-gradient-to-r from-amber-400 via-yellow-100 to-amber-500 bg-clip-text text-transparent font-medium">
              BOTTLED FROM PURE SOURCE
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-stone-400 max-w-xl mx-auto text-xs md:text-sm tracking-wide leading-relaxed"
          >
            Introducing a diagnostic collection of cold-pressed botanical oils. Infused with micro-active herbs to wake sleepy follicles, secure keratin binds, and reveal mirror-like celestial shine.
          </motion.p>

<motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 0.5 }}
             className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
           >
             <button
               onClick={() => navigateTo('shop')}
               className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-amber-600 to-amber-400 hover:from-amber-500 hover:to-amber-300 text-stone-950 font-bold uppercase tracking-widest text-[10px] rounded shadow-[0_4px_30px_rgba(245,158,11,0.25)] hover:shadow-[0_8px_35px_rgba(245,158,11,0.35)] active:scale-98 transition-all cursor-pointer flex items-center justify-center space-x-2"
             >
               <span>Explore The Dynamic Premium Products</span>
               <ArrowRight className="w-4 h-4" />
             </button>
             <button
               onClick={() => {
                 const quizSection = document.getElementById('formula-pillars');
                 if (quizSection) quizSection.scrollIntoView({ behavior: 'smooth' });
               }}
               className="w-full sm:w-auto px-8 py-3.5 bg-stone-950 hover:bg-stone-900 text-amber-400 border border-amber-500/30 hover:border-amber-400 rounded transition-all cursor-pointer flex items-center justify-center space-x-2"
             >
               <span>Our Formulation Pillars</span>
             </button>
</motion.div>
        </div>
      </section>

      {/* 3. Benefits Section */}
      <section id="benefits" className="py-20 bg-stone-900 border-b border-amber-950/10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-500 font-bold">Key Benefits</span>
            <h2 className="font-serif text-2xl md:text-3xl tracking-widest text-stone-100 uppercase">WHAT YOU'LL GAIN</h2>
            <div className="h-0.5 w-12 bg-amber-500/40 mx-auto" />
            <p className="text-stone-400 text-xs">Discover the transformative benefits of our premium hair elixirs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-4 p-6 rounded-xl bg-stone-950 border border-amber-500/10">
              <Check className="w-6 h-6 text-amber-400 flex-shrink-0" />
              <span className="text-stone-200 font-serif text-xs uppercase tracking-wider">Reduce dryness</span>
            </div>
            <div className="flex items-center space-x-4 p-6 rounded-xl bg-stone-950 border border-amber-500/10">
              <Check className="w-6 h-6 text-amber-400 flex-shrink-0" />
              <span className="text-stone-200 font-serif text-xs uppercase tracking-wider">Add shine</span>
            </div>
            <div className="flex items-center space-x-4 p-6 rounded-xl bg-stone-950 border border-amber-500/10">
              <Check className="w-6 h-6 text-amber-400 flex-shrink-0" />
              <span className="text-stone-200 font-serif text-xs uppercase tracking-wider">Strong-looking hair</span>
            </div>
            <div className="flex items-center space-x-4 p-6 rounded-xl bg-stone-950 border border-amber-500/10">
              <Check className="w-6 h-6 text-amber-400 flex-shrink-0" />
              <span className="text-stone-200 font-serif text-xs uppercase tracking-wider">Scalp nourishment</span>
            </div>
            <div className="flex items-center space-x-4 p-6 rounded-xl bg-stone-950 border border-amber-500/10">
              <Check className="w-6 h-6 text-amber-400 flex-shrink-0" />
              <span className="text-stone-200 font-serif text-xs uppercase tracking-wider">Lightweight formula</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Choose Us (The Purity Grid & Promises) */}
      <section id="why-choose-us" className="py-20 bg-stone-950 border-t border-b border-amber-950/20 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-500 font-bold">The Celestial Crest</span>
            <h2 className="font-serif text-2xl md:text-3xl tracking-widest text-stone-100 uppercase">WHY CHOOSE CHAMAK</h2>
            <div className="h-0.5 w-12 bg-amber-500/40 mx-auto" />
            <p className="text-stone-400 text-xs">Four non-negotiable standards of pure botanical luxury constructed for pristine results.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Guarantee 1 */}
            <div className="p-6 rounded-xl bg-gradient-to-b from-stone-900 to-stone-950 border border-amber-500/10 hover:border-amber-500/25 transition-all duration-300 text-center space-y-4 group">
              <div className="w-12 h-12 rounded-full border border-amber-500/20 bg-amber-500/5 flex items-center justify-center mx-auto group-hover:scale-105 duration-350">
                <Leaf className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="font-serif text-sm tracking-widest text-stone-100 uppercase">100% Natural</h3>
              <p className="text-stone-500 text-xs leading-relaxed">
                Cold-pressed, raw organic botanicals completely unadulterated by chemical synthetic fillers or carrier liquids.
              </p>
            </div>

            {/* Guarantee 2 */}
            <div className="p-6 rounded-xl bg-gradient-to-b from-stone-900 to-stone-950 border border-amber-500/10 hover:border-amber-500/25 transition-all duration-300 text-center space-y-4 group">
              <div className="w-12 h-12 rounded-full border border-amber-500/20 bg-amber-500/5 flex items-center justify-center mx-auto group-hover:scale-105 duration-350">
                <CheckCircle2 className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="font-serif text-sm tracking-widest text-stone-100 uppercase">Paraben & Sulfate Free</h3>
              <p className="text-stone-500 text-xs leading-relaxed">
                Absolute elimination of sulfates, parabens, formaldehydes, or silicones that build up and block oxygen absorption.
              </p>
            </div>

            {/* Guarantee 3 */}
            <div className="p-6 rounded-xl bg-gradient-to-b from-stone-900 to-stone-950 border border-amber-500/10 hover:border-amber-500/25 transition-all duration-300 text-center space-y-4 group">
              <div className="w-12 h-12 rounded-full border border-amber-500/20 bg-amber-500/5 flex items-center justify-center mx-auto group-hover:scale-105 duration-350">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="font-serif text-sm tracking-widest text-stone-100 uppercase">Dermatologist Tested</h3>
              <p className="text-stone-500 text-xs leading-relaxed">
                Rigorous testing under sensitive scalp constraints to assure no dermal non-irritants or follicular toxic responses.
              </p>
            </div>

            {/* Guarantee 4 */}
            <div className="p-6 rounded-xl bg-gradient-to-b from-stone-900 to-stone-950 border border-amber-500/10 hover:border-amber-500/25 transition-all duration-300 text-center space-y-4 group">
              <div className="w-12 h-12 rounded-full border border-amber-500/20 bg-amber-500/5 flex items-center justify-center mx-auto group-hover:scale-105 duration-350">
                <Sparkle className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="font-serif text-sm tracking-widest text-stone-100 uppercase">Botanical Extracts</h3>
              <p className="text-stone-500 text-xs leading-relaxed">
                Active fractions slowly steeped over biological copper brewing vessels to secure peak nutritional molecule integrity.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Brand Value Pillars (Surgical Botanics) */}
      <section id="formula-pillars" className="py-20 bg-stone-900 border-b border-amber-950/10 relative px-4">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-500 font-bold">Scientific Excellence</span>
            <h2 className="font-serif text-2xl md:text-3xl tracking-widest text-stone-100 uppercase">THE CHAMAK STANDARDS</h2>
            <div className="h-0.5 w-12 bg-amber-500/40 mx-auto" />
            <p className="text-stone-400 text-xs">A precise intersection of historical botanical alchemy and modern molecular trichology.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group rounded-lg bg-stone-950 border border-amber-950/20 hover:border-amber-500/20 transition-all duration-300 overflow-hidden flex flex-col h-full shadow-lg">
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-950 border-b border-amber-950/25">
                <img
                  src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=600&auto=format&fit=crop"
                  alt="100% Unrefined Cold-Press Process"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-[0.8]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full border border-amber-500/30 bg-stone-950/80 backdrop-blur-md flex items-center justify-center">
                  <Droplet className="w-4.5 h-4.5 text-amber-400" />
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-base text-stone-100 tracking-wider mb-2.5">100% Unrefined Cold-Press</h3>
                  <p className="text-stone-500 text-xs leading-relaxed font-sans">
                    Each seed is gently cold-pressed without chemical solvents, extracting bioactive lipophilic elements in their prissiest therapeutic molecular state.
                  </p>
                </div>
              </div>
            </div>

            <div className="group rounded-lg bg-stone-950 border border-amber-950/20 hover:border-amber-500/20 transition-all duration-300 overflow-hidden flex flex-col h-full shadow-lg">
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-950 border-b border-amber-950/25">
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop"
                  alt="Active Herbal Distillation Process"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-[0.8]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full border border-amber-500/30 bg-stone-950/80 backdrop-blur-md flex items-center justify-center">
                  <ShieldCheck className="w-4.5 h-4.5 text-amber-400" />
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-base text-stone-100 tracking-wider mb-2.5">Active Herbal Distillation</h3>
                  <p className="text-stone-500 text-xs leading-relaxed font-sans">
                    By simmering raw botanicals in copper vessels under controlled atmospheric pressures, we achieve active fractions that wake follicles instantly.
                  </p>
                </div>
              </div>
            </div>

            <div className="group rounded-lg bg-stone-950 border border-amber-950/20 hover:border-amber-500/20 transition-all duration-300 overflow-hidden flex flex-col h-full shadow-lg">
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-950 border-b border-amber-950/25">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop"
                  alt="Satin Finish Sebum-Clon Technology"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-[0.8]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full border border-amber-500/30 bg-stone-950/80 backdrop-blur-md flex items-center justify-center">
                  <Star className="w-4.5 h-4.5 text-amber-400" />
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-base text-stone-100 tracking-wider mb-2.5">Satin Finish Sebum-Clon</h3>
                  <p className="text-stone-500 text-xs leading-relaxed font-sans">
                    Our base-oil carrier layout mimics human sebum structures, letting each nutrient pass into deep locks weightlessly without blocking oxygen absorption.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

    

      {/* 5. How to Use Step-by-Step Guide (NEW) */}
      <section id="how-to-use-guide" className="py-20 bg-stone-900 border-b border-amber-950/10 px-4">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-500 font-bold">Therapeutic Wisdom</span>
            <h2 className="font-serif text-2xl md:text-3xl tracking-widest text-stone-100 uppercase">THE SYSTEMIC PRACTICE</h2>
            <div className="h-0.5 w-12 bg-amber-500/40 mx-auto" />
            <p className="text-stone-400 text-xs">Follow our curated 4-step sequence to achieve royal botanical hair results.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Step 1 */}
            <div className="p-6 rounded-lg bg-stone-950 border border-stone-800 relative space-y-4 shadow-xl">
              <div className="absolute -top-4 -left-2 text-6xl font-serif text-amber-500/10 font-bold select-none">
                01
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <Clock className="w-4 h-4 text-amber-500" />
                <span className="text-[9px] font-mono text-amber-500 uppercase tracking-wider">Step 1 • Initial Entry</span>
              </div>
              <h3 className="font-serif text-xs px-1 text-stone-200 uppercase tracking-widest font-bold">APPLY TO SCALP</h3>
              <p className="text-stone-500 text-[11px] leading-relaxed">
                Part dry or damp hair into strategic segments. Dispense exactly 1–2 full droppers of Chamak elixir directly to the scalp and thinning crown regions.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-lg bg-stone-950 border border-stone-800 relative space-y-4 shadow-xl">
              <div className="absolute -top-4 -left-2 text-6xl font-serif text-amber-500/10 font-bold select-none">
                02
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <Clock className="w-4 h-4 text-amber-500" />
                <span className="text-[9px] font-mono text-amber-500 uppercase tracking-wider">Step 2 • 5 Minutes</span>
              </div>
              <h3 className="font-serif text-xs px-1 text-stone-200 uppercase tracking-widest font-bold">MASSAGE FOR 5 MINS</h3>
              <p className="text-stone-500 text-[11px] leading-relaxed">
                Work the pure biological extracts in circular finger motions using light pressure. This awakens micro-circulation to nourish sleeping bulbs.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-lg bg-stone-950 border border-stone-800 relative space-y-4 shadow-xl">
              <div className="absolute -top-4 -left-2 text-6xl font-serif text-amber-500/10 font-bold select-none">
                03
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <Clock className="w-4 h-4 text-amber-500" />
                <span className="text-[9px] font-mono text-amber-500 uppercase tracking-wider">Step 3 • 30+ Mins</span>
              </div>
              <h3 className="font-serif text-xs px-1 text-stone-200 uppercase tracking-widest font-bold">LEAVE FOR 30 MINS</h3>
              <p className="text-stone-500 text-[11px] leading-relaxed">
                Allow lipophilic molecules to saturate cuticle voids. Wrap with a warm towel, or leave overnight for deep, majestic structural root repair.
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-6 rounded-lg bg-stone-950 border border-stone-800 relative space-y-4 shadow-xl">
              <div className="absolute -top-4 -left-2 text-6xl font-serif text-amber-500/10 font-bold select-none">
                04
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <Clock className="w-4 h-4 text-amber-500" />
                <span className="text-[9px] font-mono text-amber-500 uppercase tracking-wider">Step 4 • Final Wash</span>
              </div>
              <h3 className="font-serif text-xs px-1 text-stone-200 uppercase tracking-widest font-bold">WASH OFF</h3>
              <p className="text-stone-500 text-[11px] leading-relaxed">
                Rinse and shampoo thoroughly with warm water, finishing with a cool, soft splash to lock the cuticle flat and lock in the reflective shine.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 6. The Featured Trio Showcase (Featured Products) */}
      <section id="featured-oils" className="py-20 bg-gradient-to-b from-stone-950 to-stone-900 px-4">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 space-y-4 md:space-y-0">
            <div className="space-y-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-500 font-bold">Rare Masterpieces</span>
              <h2 className="font-serif text-2xl md:text-3xl tracking-widest text-stone-100">THE REVERED BOTANICALS</h2>
            </div>
            <button
              onClick={() => navigateTo('shop')}
              className="text-stone-300 hover:text-amber-400 text-xs uppercase tracking-widest font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <span>View Full Selection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div id="featured-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

        </div>
      </section>

      {/* 7. Interactive Heritage Story ("Pure Gold") */}
      <section id="heritage" className="py-24 bg-stone-950 border-t border-b border-amber-950/10 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-500 font-bold">Uncompromising Heritage</span>
            <h2 className="font-serif text-3xl md:text-4xl tracking-widest leading-tight text-stone-100">
              A LEGENDARY ELIXIR <br />
              <span className="text-amber-400 italic font-medium">Of Pure Cultivation</span>
            </h2>
            <p className="text-stone-400 text-xs tracking-wide leading-relaxed">
              Every drop of Chamak Dubai Walay contains ancient heritage. We work intimately with generational bio-farms in Morocco, Kerala, the Nilgiri hills, and the Mediterranean shores. 
            </p>
            <p className="text-stone-400 text-xs tracking-wide leading-relaxed">
              No chemical accelerants. No pesticide residue. Only organic ingredients, cold-harvested at the peak of active cellular vitality, bottled immediately in light-screening amber glass modules to prevent structural decay.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-amber-950/10">
              <div>
                <span className="font-serif text-2xl text-amber-400 font-medium">10</span>
                <p className="text-[10px] text-stone-500 tracking-wider uppercase font-mono mt-1">Unique Botanical Recipes</p>
              </div>
              <div>
                <span className="font-serif text-2xl text-amber-400 font-medium">100%</span>
                <p className="text-[10px] text-stone-500 tracking-wider uppercase font-mono mt-1">Zero-Synthetic Formulation</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-sm aspect-square rounded-2xl overflow-hidden border border-amber-500/10">
              <img
                src="https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800&auto=format&fit=crop"
                alt="Aurelia oil bottling"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover brightness-75 hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-stone-950 to-transparent flex items-center justify-between">
                <div>
                  <p className="text-[9px] text-amber-400 font-mono uppercase tracking-widest">Featured Bottling</p>
                  <p className="font-serif text-sm tracking-widest text-stone-100">Centris White Coconut Nectar</p>
                </div>
                <Droplet className="w-5 h-5 text-amber-400 animate-pulse" />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 8. Luxury Testimonial & Rating Section with Interactive Submissions */}
      <section id="testimonials" className="py-20 bg-gradient-to-b from-stone-950 to-stone-900 border-b border-amber-950/10 px-4">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-500 font-bold">Praising Reviews</span>
            <h2 className="font-serif text-2xl md:text-3xl tracking-widest text-stone-100 uppercase">THE CIRCLE OF TRUST</h2>
            <div className="h-0.5 w-12 bg-gradient-to-r from-amber-500 to-yellow-300 mx-auto" />
            <p className="text-stone-400 text-xs">Read what beauty experts, alchemical seekers, and verified buyers say about our crowns.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Box: Active Testimonial List */}
            <div className="lg:col-span-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[480px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-stone-800 scrollbar-track-transparent">
                <AnimatePresence>
                  {reviewsList.map((t) => (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-6 rounded-xl bg-stone-900 border border-amber-500/20 hover:border-amber-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between group"
                      key={t.id}
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <div className="flex space-x-0.5 text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-3.5 h-3.5 ${i < t.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-700'}`} />
                            ))}
                          </div>
                          <span className="text-[8.5px] font-mono bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/15">
                            Verified Seeker
                          </span>
                        </div>
                        <p className="text-stone-300 italic text-[11px] leading-relaxed font-sans line-clamp-3">
                          "{t.quote}"
                        </p>
                      </div>

                      <div className="flex items-center space-x-4 mt-8 pt-4 border-t border-amber-950/10">
                        <div className="relative">
                          <img
                            src={t.avatarUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120&auto=format&fit=crop'}
                            alt={t.name}
                            className="w-12 h-12 rounded-full object-cover border-2 border-amber-500/30 group-hover:border-amber-400 transition-colors"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-stone-900 border border-amber-500/30 flex items-center justify-center">
                            <Heart className="w-2.5 h-2.5 text-amber-400" />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-serif text-xs text-stone-100 tracking-wider uppercase font-semibold group-hover:text-amber-300 transition-colors">{t.name}</h4>
                          <p className="text-[10px] text-stone-500 font-mono leading-tight">{t.role}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
            

            {/* Right Box: Elegant Alchemical Submission Form */}
            <div className="lg:col-span-4 bg-stone-950 p-6 rounded-2xl border border-amber-500/20 shadow-2xl">
              <h3 className="font-serif text-sm tracking-widest text-stone-100 uppercase mb-2">WRITE YOUR TESTIMONIAL</h3>
              <p className="text-stone-500 text-[10px] leading-relaxed mb-6">
                Have you applied our organic cold-pressed distillations? Write your verified observations to enrich the Chamak ledger.
              </p>

              <form onSubmit={handleAddReview} className="space-y-4">
                
                <div>
                  <label className="block text-[9.5px] font-mono text-amber-400 uppercase tracking-widest mb-1.5">Your Name</label>
                  <input
                    type="text"
                    required
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    placeholder="e.g. Zara Rahim"
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500/40 rounded-lg px-3 py-2 text-xs text-stone-200 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[9.5px] font-mono text-amber-400 uppercase tracking-widest mb-1.5">Verified Location</label>
                  <input
                    type="text"
                    required
                    value={newReviewRole}
                    onChange={(e) => setNewReviewRole(e.target.value)}
                    placeholder="e.g. Lahore, Pakistan"
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500/40 rounded-lg px-3 py-2 text-xs text-stone-200 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[9.5px] font-mono text-amber-400 uppercase tracking-widest mb-1.5">Product Reviewed</label>
                  <select
                    value={selectedReviewProduct}
                    onChange={(e) => setSelectedReviewProduct(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500/40 rounded-lg px-3 py-2 text-xs text-stone-400 outline-none transition-colors cursor-pointer"
                  >
                    {PRODUCTS.map(p => (
                      <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[9.5px] font-mono text-amber-400 uppercase tracking-widest mb-1.5">Your Rating</label>
                  <div className="flex space-x-2 py-1">
                    {[1, 2, 3, 4, 5].map((stars) => (
                      <button
                        key={stars}
                        type="button"
                        onClick={() => setNewReviewRating(stars)}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star className={`w-5 h-5 ${stars <= newReviewRating ? 'fill-amber-400 text-amber-400' : 'text-stone-800'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[9.5px] font-mono text-amber-400 uppercase tracking-widest mb-1.5">Alchemical Feedback Quote</label>
                  <textarea
                    required
                    value={newReviewQuote}
                    onChange={(e) => setNewReviewQuote(e.target.value)}
                    rows={3}
                    placeholder="Describe how your follicles look, shine depth, and fragrant impressions..."
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500/40 rounded-lg p-3 text-xs text-stone-200 outline-none transition-colors resize-none mb-1"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingReview}
                  className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-bold uppercase tracking-widest text-[9.5px] rounded active:scale-98 transition-all cursor-pointer shadow-lg disabled:opacity-40"
                >
                  {isSubmittingReview ? 'Securing Ledger Entry...' : 'Dispatch Review'}
                </button>

              </form>
            </div>

          </div>

        </div>
      </section>

      
      {/* 10. Quick Interactive Wellness Diagnostic Grid */}
      <section id="wellness-diagnostic" className="py-20 bg-stone-950 text-center px-4 relative overflow-hidden">
        <div className="max-w-2xl mx-auto space-y-6">
          <HelpCircle className="w-8 h-8 text-amber-400 mx-auto" />
          <h2 className="font-serif text-2xl tracking-widest text-stone-100 uppercase">UNSURE OF YOUR ALCHEMICAL SELECTION?</h2>
          <p className="text-stone-400 text-xs font-sans leading-relaxed tracking-wide">
            Our botanists have built a custom diagnostic index matching scalp type, crown thinness, and shine objectives to curate the ultimate private set of three hair oils.
          </p>
          <button
            onClick={() => navigateTo('shop')}
            className="inline-flex items-center space-x-2 px-6 py-3 border border-amber-500/30 hover:border-amber-400 text-amber-400 hover:text-stone-950 hover:bg-amber-400/90 rounded text-xs tracking-widest uppercase font-semibold transition-all cursor-pointer"
          >
            <span>Begin Diagnostic</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

{/* 11. AI Chatbot is handled in App.tsx - removed duplicate WhatsApp button */}
        <div className="h-12" />

     </motion.div>
   );
 }
