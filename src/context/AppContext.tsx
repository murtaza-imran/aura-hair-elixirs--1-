/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, User, ShippingDetails } from '../types';
import { db } from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export type PageName = 'home' | 'shop' | 'product-detail' | 'cart' | 'wishlist' | 'login' | 'register' | 'checkout' | 'profile';
export type CurrencyCode = 'PKR';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface AppContextType {
  cart: CartItem[];
  wishlist: Product[];
  currentUser: User | null;
  currentPage: PageName;
  selectedProductId: string | null;
  toasts: ToastMessage[];
  promoCode: string;
  discountPercentage: number;
  shippingDetails: ShippingDetails | null;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  formatPrice: (priceInUSD: number) => string;
  addToCart: (product: Product, quantity: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  loginUser: (email: string, password?: string) => Promise<boolean>;
  registerUser: (email: string, name: string, password?: string) => Promise<boolean>;
  logoutUser: () => void;
  addToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
  navigateTo: (page: PageName, productId?: string | null) => void;
  applyPromoCode: (code: string) => boolean;
  setShippingDetails: (details: ShippingDetails) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // Persistence Loading Safely
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('aurelia_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('aurelia_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('aurelia_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [currentPage, setCurrentPage] = useState<PageName>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [promoCode, setPromoCode] = useState<string>('');
  const [discountPercentage, setDiscountPercentage] = useState<number>(0);
  const [shippingDetails, setShippingDetailsState] = useState<ShippingDetails | null>(() => {
    try {
      const saved = localStorage.getItem('aurelia_shipping');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem('aurelia_currency');
      return (saved as CurrencyCode) === 'PKR' ? 'PKR' : 'PKR';
    } catch {
      return 'PKR';
    }
  });

  const currencies: Record<CurrencyCode, { symbol: string; rate: number }> = {
    PKR: { symbol: 'Rs. ', rate: 278.0 },
  };

  const formatPrice = (priceInUSD: number): string => {
    const config = currencies[currency] || currencies.PKR;
    const converted = priceInUSD * config.rate;
    return `${config.symbol}${Math.round(converted).toLocaleString()}`;
  };

  // Saving states
  useEffect(() => {
    localStorage.setItem('aurelia_currency', currency);
  }, [currency]);
  useEffect(() => {
    localStorage.setItem('aurelia_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aurelia_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('aurelia_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('aurelia_user');
    }
  }, [currentUser]);

  useEffect(() => {
    if (shippingDetails) {
      localStorage.setItem('aurelia_shipping', JSON.stringify(shippingDetails));
    }
  }, [shippingDetails]);

  // Toast systems
  const addToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Nav systems
  const navigateTo = (page: PageName, productId: string | null = null) => {
    setCurrentPage(page);
    if (productId) {
      setSelectedProductId(productId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart operations
  const addToCart = (product: Product, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        addToast(`Updated ${product.name} quantity in Cart`, 'success');
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      addToast(`Added ${product.name} to Cart`, 'success');
      return [...prev, { product, quantity }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    const item = cart.find((i) => i.product.id === productId);
    if (item) {
      addToast(`Removed ${item.product.name} from Cart`, 'info');
    }
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        addToast(`Removed ${product.name} from Wishlist`, 'info');
        return prev.filter((item) => item.id !== product.id);
      } else {
        addToast(`Added ${product.name} to Wishlist`, 'success');
        return [...prev, product];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  // Auth operations
  const getLocalUsers = (): Record<string, any> => {
    try {
      const saved = localStorage.getItem('aurelia_local_users');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  };

  const saveLocalUser = (emailKey: string, userData: any) => {
    try {
      const users = getLocalUsers();
      users[emailKey] = userData;
      localStorage.setItem('aurelia_local_users', JSON.stringify(users));
    } catch (e) {
      console.error('Local storage save failed:', e);
    }
  };

  const loginUser = async (email: string, password?: string): Promise<boolean> => {
    const emailKey = email.toLowerCase().trim();
    const userRef = doc(db, 'users', emailKey);
    try {
      let data: any = null;
      try {
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          data = userSnap.data();
        }
      } catch (dbError) {
        console.warn('Firestore user fetch failed, trying local fallback:', dbError);
      }

      // Check offline fallback if not found in Firestore
      if (!data) {
        const localUsers = getLocalUsers();
        if (localUsers[emailKey]) {
          data = localUsers[emailKey];
        }
      }

      if (!data) {
        addToast('No account matches this email. Please register first.', 'error');
        return false;
      }

      if (password && data.password !== password) {
        addToast('Incorrect password for this sovereign account.', 'error');
        return false;
      }

      const user: User = {
        uid: data.uid || ('u_' + Math.random().toString(36).substring(2, 10)),
        email: data.email,
        fullName: data.fullName,
        avatarUrl: data.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
        isAuthenticated: true,
      };
      setCurrentUser(user);
      addToast(`Welcome back, ${data.fullName}!`, 'success');
      navigateTo('home');
      return true;
    } catch (err) {
      // Direct local storage bypass
      const localUsers = getLocalUsers();
      if (localUsers[emailKey] && (!password || localUsers[emailKey].password === password)) {
        const data = localUsers[emailKey];
        const user: User = {
          uid: data.uid,
          email: data.email,
          fullName: data.fullName,
          avatarUrl: data.avatarUrl,
          isAuthenticated: true,
        };
        setCurrentUser(user);
        addToast(`Welcome back (offline bypass), ${data.fullName}!`, 'success');
        navigateTo('home');
        return true;
      }
      addToast('Sign in failed. Please try again.', 'error');
      console.error(err);
      return false;
    }
  };

  const registerUser = async (email: string, name: string, password?: string): Promise<boolean> => {
    const emailKey = email.toLowerCase().trim();
    const userRef = doc(db, 'users', emailKey);
    const AVATARS = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop', // Victoria
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop', // Julian
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop', // Amara
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop', // Alessandro
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&auto=format&fit=crop'  // Selene
    ];
    const charCodeSum = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const selectedAvatar = AVATARS[charCodeSum % AVATARS.length];

    const uid = 'u_' + Math.random().toString(36).substring(2, 11);
    const userDoc = {
      uid,
      email: emailKey,
      fullName: name,
      avatarUrl: selectedAvatar,
      password: password || '123456',
      createdAt: new Date().toISOString()
    };

    try {
      let exists = false;
      try {
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          exists = true;
        }
      } catch (dbError) {
        console.warn('Firestore user check failed, fallback to local users:', dbError);
        const localUsers = getLocalUsers();
        if (localUsers[emailKey]) {
          exists = true;
        }
      }

      if (exists) {
        addToast('Email is already registered. Please sign in instead.', 'error');
        return false;
      }

      // Try saving to remote Firestore
      try {
        await setDoc(userRef, userDoc);
      } catch (dbError) {
        console.warn('Firestore failed to save user, fallback to local persistence:', dbError);
      }

      // Secure key locally in localStorage database always
      saveLocalUser(emailKey, userDoc);

      const user: User = {
        uid,
        email: emailKey,
        fullName: name,
        avatarUrl: selectedAvatar,
        isAuthenticated: true,
      };
      setCurrentUser(user);
      addToast(`Account created successfully. Welcome, ${name}!`, 'success');
      navigateTo('home');
      return true;
    } catch (err) {
      console.error('Fatal user register error, utilizing offline recovery:', err);
      try {
        saveLocalUser(emailKey, userDoc);
        const user: User = {
          uid,
          email: emailKey,
          fullName: name,
          avatarUrl: selectedAvatar,
          isAuthenticated: true,
        };
        setCurrentUser(user);
        addToast(`Account created successfully. Welcome, ${name}!`, 'success');
        navigateTo('home');
        return true;
      } catch (recoveryError) {
        addToast('Registration unsuccessful. Let us try again.', 'error');
        return false;
      }
    }
  };

  const logoutUser = () => {
    if (currentUser) {
      addToast('Signed out of account', 'info');
    }
    setCurrentUser(null);
    navigateTo('home');
  };

  // Checkout adjustments
  const applyPromoCode = (code: string) => {
    const norm = code.trim().toUpperCase();
    if (norm === 'AURELIA20') {
      setPromoCode('AURELIA20');
      setDiscountPercentage(20);
      addToast('Promo Code AURELIA20 applied: 20% off!', 'success');
      return true;
    } else if (norm === 'GOLDEN') {
      setPromoCode('GOLDEN');
      setDiscountPercentage(15);
      addToast('Promo Code GOLDEN applied: 15% off!', 'success');
      return true;
    } else {
      addToast('Invalid promotion code', 'error');
      return false;
    }
  };

  const setShippingDetails = (details: ShippingDetails) => {
    setShippingDetailsState(details);
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        currentUser,
        currentPage,
        selectedProductId,
        toasts,
        promoCode,
        discountPercentage,
        shippingDetails,
        currency,
        setCurrency,
        formatPrice,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isInWishlist,
        loginUser,
        registerUser,
        logoutUser,
        addToast,
        removeToast,
        navigateTo,
        applyPromoCode,
        setShippingDetails,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
