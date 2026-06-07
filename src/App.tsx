/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/ToastContainer';
import Chatbot from './components/Chatbot';

// Page Imports
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Auth from './pages/Auth';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';

import { AnimatePresence, motion } from 'motion/react';
import { ChevronUp } from 'lucide-react';

function AppContent() {
  const { currentPage } = useApp();
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor page scroll coordinates to toggle display
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Soft smooth return to top sequence
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Whenever we change pages, scroll to top instantly to prevent starting in the middle of a page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // Navigation router switch
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home key="home" />;
      case 'shop':
        return <Shop key="shop" />;
      case 'product-detail':
        return <ProductDetail key="detail" />;
      case 'cart':
        return <Cart key="cart" />;
      case 'wishlist':
        return <Wishlist key="wishlist" />;
      case 'login':
      case 'register':
        return <Auth key="auth" />;
      case 'checkout':
        return <Checkout key="checkout" />;
      case 'profile':
        return <Profile key="profile" />;
      default:
        return <Home key="home_fallback" />;
    }
  };

  return (
    <div id="app-viewport" className="bg-stone-950 min-h-screen text-stone-100 flex flex-col justify-between selection:bg-amber-800 selection:text-amber-100">
      
      {/* Absolute floating notifications container */}
      <ToastContainer />

      <div>
        {/* Persistent Luxury Navigation header */}
        <Navbar />

        {/* Floating animated page space with a beautiful blur-in transition */}
        <main id="main-content-flow">
          <AnimatePresence mode="wait">
            <motion.div
              layout
              key={currentPage}
              initial={{ opacity: 0, y: 15, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -15, filter: 'blur(10px)' }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floated Scroll to Top action anchor */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="scroll-to-top"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 z-50 p-3.5 rounded-full bg-stone-900/90 hover:bg-amber-500 border border-amber-500/25 text-amber-400 hover:text-stone-950 transition-all shadow-[0_0_20px_rgba(245,158,11,0.15)] focus:outline-none cursor-pointer group"
            title="Scroll to top"
          >
            <ChevronUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating conversational alchemist assistant */}
      <Chatbot />

      {/* Sustainable footer cluster */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
