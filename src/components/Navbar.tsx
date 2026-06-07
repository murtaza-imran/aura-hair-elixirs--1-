/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp, PageName } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { ShoppingBag, User, Menu, X, Droplet, Sparkles, Search, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const { cart, wishlist, currentUser, currentPage, navigateTo, logoutUser, formatPrice } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  const [searchVal, setSearchVal] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalWishlistItems = wishlist.length;

  const navItems: { label: string; page: PageName }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Products', page: 'shop' },
    { label: 'Wishlist', page: 'wishlist' },
  ];

  const handleNav = (page: PageName) => {
    navigateTo(page);
    setMobileMenuOpen(false);
  };

  

  const filtered = PRODUCTS.filter((p) => {
    if (!searchVal.trim()) return false;
    const q = searchVal.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.benefits.some((b) => b.toLowerCase().includes(q)) ||
      p.ingredients.some((ing) => ing.toLowerCase().includes(q))
    );
  }).slice(0, 5);

  const handleSelectProduct = (id: string) => {
    setSearchVal('');
    setShowDropdown(false);
    navigateTo('product-detail', id);
  };

  return (
    <nav id="navbar-main" className="sticky top-0 z-50 bg-stone-950/80 backdrop-blur-md border-b border-amber-950/20 px-4 md:px-8 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          id="-nav-logo" 
          onClick={() => handleNav('home')} 
          className="flex items-center space-x-2 cursor-pointer group shrink-0"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-amber-500/30 bg-stone-950 shadow-[0_0_15px_rgba(245,158,11,0.1)] group-hover:border-amber-400/60 transition-colors">
            <Droplet className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform duration-300" />
            <motion.div 
              className="absolute -inset-0.5 rounded-full bg-gradient-to-t from-amber-500 to-yellow-300 opacity-20 blur group-hover:opacity-40 transition-opacity"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg tracking-widest font-semibold bg-gradient-to-r from-stone-100 via-amber-200 to-stone-100 bg-clip-text text-transparent group-hover:from-stone-50 group-hover:via-amber-300 group-hover:to-stone-50 transition-all uppercase">
              Chamak Dubai Walay
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-amber-500 font-mono -mt-1 font-semibold">
             Premium Organic Oils
            </span>
          </div>
        </div>

        {/* Global Search Bar (Desktop) */}
        <div className="relative hidden md:block max-w-xs w-full mx-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search benefits ('growth', 'scalp')..."
              value={searchVal}
              onChange={(e) => {
                setSearchVal(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 240)}
              className="w-full bg-stone-900 border border-amber-950/20 hover:border-amber-500/10 focus:border-amber-500/50 rounded-full py-1.5 pl-9 pr-8 text-[11px] text-stone-200 placeholder-stone-600 focus:outline-none transition-all selection:bg-amber-900"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-500" />
            {searchVal && (
              <button 
                onClick={() => setSearchVal('')} 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300 focus:outline-none"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <AnimatePresence>
            {showDropdown && filtered.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-11 left-0 right-0 bg-stone-900 border border-amber-950/40 rounded-lg p-2 shadow-2xl z-50 text-left divide-y divide-amber-950/10 max-h-72 overflow-y-auto"
              >
                {filtered.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => handleSelectProduct(p.id)}
                    className="flex items-center space-x-3 p-2 hover:bg-stone-800 rounded cursor-pointer transition-colors"
                  >
                    <img src={p.imageUrl || 'https://images.unsplash.com/photo-1608248597279-f99d165bfcbc?q=80&w=600&auto=format&fit=crop'} alt={p.name} className="w-8 h-10 object-cover rounded bg-stone-950" />
                    <div className="flex-grow min-w-0">
                      <p className="text-[11px] font-serif tracking-widest text-stone-200 font-semibold uppercase truncate">{p.name}</p>
                      <p className="text-[9px] text-amber-500 font-mono truncate">{p.tagline}</p>
                    </div>
                    <span className="text-[10px] font-mono text-stone-400 font-bold">{formatPrice(p.price)}</span>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop Navigation Link Cluster */}
        <div id="desktop-links" className="hidden md:flex items-center space-x-10 text-xs font-semibold tracking-widest uppercase">
          {navItems.map((item) => (
            <button
              id={`nav-link-${item.page}`}
              key={item.page}
              onClick={() => handleNav(item.page)}
              className={`relative py-1 cursor-pointer transition-colors duration-300 hover:text-amber-400 ${
                currentPage === item.page ? 'text-amber-300' : 'text-stone-300'
              }`}
            >
              {item.label}
              {currentPage === item.page && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-amber-500 to-yellow-300"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Action Controls */}
        <div id="navbar-actions" className="flex items-center space-x-5 md:space-x-6">
          
          {/* Cart Link with Badge */}
          <button
            id="nav-cart-btn"
            onClick={() => handleNav('cart')}
            className="relative p-2 text-stone-300 hover:text-amber-400 transition-colors flex items-center group"
            title="Shopping Bag"
          >
            <ShoppingBag className="w-5.5 h-5.5 group-hover:scale-105 transition-transform" />
            <AnimatePresence>
              {totalCartItems > 0 && (
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute -top-1 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-amber-600 to-amber-400 text-[10px] font-bold text-stone-950 shadow-[0_0_10px_rgba(245,158,11,0.4)]"
                >
                  {totalCartItems}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

        
          {/* Luxury Authentication Dropdown / Button */}
          <div id="nav-user-container" className="relative">
            {currentUser ? (
              <div>
                <button
                  id="nav-user-menu-btn"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  onBlur={() => setTimeout(() => setUserDropdownOpen(false), 200)}
                  className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-stone-300 hover:text-amber-400 transition-colors focus:outline-none"
                >
                  <User className="w-5 h-5 text-amber-500" />
                  <span className="hidden lg:inline-block max-w-[100px] truncate">{currentUser.fullName.split(' ')[0]}</span>
                </button>
                
                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      className="absolute right-0 mt-3 w-48 rounded-lg bg-stone-900 border border-amber-950/50 p-2 shadow-2xl z-50 text-left"
                    >
                      <div className="px-3 py-2 border-b border-amber-950/20">
                        <p className="text-[10px] text-stone-500 tracking-wider uppercase font-mono">Signed In As</p>
                        <p className="text-xs font-semibold text-stone-200 truncate">{currentUser.fullName}</p>
                        <p className="text-[9px] text-stone-400 truncate">{currentUser.email}</p>
                      </div>
                      <button
                        onClick={() => handleNav('profile')}
                        className="w-full text-left px-3 py-2 mt-1 text-xs text-stone-300 hover:bg-stone-800 hover:text-amber-400 rounded transition-colors cursor-pointer"
                      >
                        Profile & Order History
                      </button>
                      <button
                        onClick={() => handleNav('wishlist')}
                        className="w-full text-left px-3 py-2 text-xs text-stone-300 hover:bg-stone-800 hover:text-amber-400 rounded transition-colors cursor-pointer"
                      >
                        My Wishlist
                      </button>
                      <button
                        onClick={logoutUser}
                        className="w-full text-left px-3 py-2 text-xs text-red-400 hover:bg-red-950/20 rounded transition-colors"
                      >
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                id="nav-login-btn"
                onClick={() => handleNav('login')}
                className="flex items-center space-x-1 px-4 py-1.5 rounded-full border border-amber-500/30 hover:border-amber-400 bg-stone-950 text-[10px] font-bold uppercase tracking-widest text-amber-400 hover:text-stone-950 hover:bg-amber-400 transition-all duration-300"
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Icon */}
          <button
            id="nav-mobile-hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1 text-stone-300 hover:text-amber-400 focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t border-amber-950/20 mt-4 bg-stone-950/95"
          >
            <div id="mobile-menu-links" className="py-4 px-2 flex flex-col space-y-4 text-xs font-semibold uppercase tracking-widest text-stone-300">
              {navItems.map((item) => (
                <button
                  id={`mobile-nav-link-${item.page}`}
                  key={item.page}
                  onClick={() => handleNav(item.page)}
                  className={`text-left py-2 border-b border-amber-950/10 ${
                    currentPage === item.page ? 'text-amber-400 pl-2 border-l border-amber-500' : 'hover:text-amber-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              {!currentUser ? (
                <button
                  onClick={() => handleNav('login')}
                  className="w-full text-center py-2.5 rounded border border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-stone-950 transition-colors"
                >
                  Sign In / Sign Up
                </button>
              ) : (
                <button
                  onClick={logoutUser}
                  className="w-full text-center py-2.5 rounded border border-red-500 text-red-400 hover:bg-red-500 hover:text-stone-950 transition-colors"
                >
                  Sign Out ({currentUser.fullName.split(' ')[0]})
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}