/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { PRODUCTS } from '../data/products';
import { ShoppingBag, LogOut, ShieldAlert, BadgeCheck, Compass, Calendar, CheckCircle2, Package, MapPin, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

interface OrderHistoryItem {
  id: string;
  orderNumber: string;
  totalAmount: number;
  createdAt: string;
  items: OrderItem[];
  shippingDetails: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  paymentMethod?: string;
}

export default function Profile() {
  const { currentUser, logoutUser, navigateTo, addToast, formatPrice } = useApp();
  const [orders, setOrders] = useState<OrderHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUserOrders() {
      if (!currentUser || !currentUser.uid) {
        setLoading(false);
        return;
      }

      setLoading(true);
      const fetchedOrders: OrderHistoryItem[] = [];
      try {
        const ordersRef = collection(db, 'orders');
        const q = query(
          ordersRef,
          where('userId', '==', currentUser.uid)
        );

        const snapshot = await getDocs(q);

        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          fetchedOrders.push({
            id: docSnap.id,
            orderNumber: data.orderNumber || 'AUREL-UNKNOWN',
            totalAmount: Number(data.totalAmount) || 0,
            createdAt: data.createdAt || new Date().toISOString(),
            items: (data.items || []) as OrderItem[],
            shippingDetails: data.shippingDetails || {
              fullName: '',
              email: '',
              address: '',
              city: '',
              postalCode: '',
              country: '',
            },
            paymentMethod: data.paymentMethod || 'Credit Card',
          });
        });
      } catch (err) {
        console.warn('Could not retrieve orders from Firestore:', err);
      }

      // Merge & load local storage backup matching the current user context
      try {
        const localSaved = localStorage.getItem('aurelia_local_orders');
        const localOrdersList: any[] = localSaved ? JSON.parse(localSaved) : [];
        
        const matchedLocal = localOrdersList
          .filter(
            (o) =>
              o.userId === currentUser.uid ||
              (currentUser.email && o.shippingDetails?.email === currentUser.email)
          )
          .map((o, idx) => ({
            id: `local-order-${idx}-${o.orderNumber}`,
            orderNumber: o.orderNumber,
            totalAmount: Number(o.totalAmount) || 0,
            createdAt: o.createdAt || new Date().toISOString(),
            items: (o.items || []) as OrderItem[],
            shippingDetails: o.shippingDetails || {
              fullName: '',
              email: '',
              address: '',
              city: '',
              postalCode: '',
              country: '',
            },
            paymentMethod: o.paymentMethod || 'Credit Card',
          }));

        // Keep local or remote de-duplicated by orderNumber
        matchedLocal.forEach((lo) => {
          if (!fetchedOrders.some((fo) => fo.orderNumber === lo.orderNumber)) {
            fetchedOrders.push(lo);
          }
        });
      } catch (localError) {
        console.error('Error reading local orders copy:', localError);
      }

      // Sort locally by date descending
      fetchedOrders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setOrders(fetchedOrders);
      setLoading(false);
    }

    fetchUserOrders();
  }, [currentUser]);

  // Authenticate user check banner
  if (!currentUser) {
    return (
      <div id="profile-unauth" className="max-w-xl mx-auto px-4 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-stone-900 border border-amber-950/20 rounded-xl p-8 space-y-6 shadow-2xl"
        >
          <div className="w-16 h-16 rounded-full bg-amber-500/5 border border-amber-500/20 flex items-center justify-center mx-auto text-amber-500">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="font-serif text-xl tracking-widest text-stone-100 uppercase">ACCESS REVOLVED</h2>
            <p className="text-stone-400 text-xs leading-relaxed max-w-sm mx-auto font-sans">
              To review archived luxury treatments, verify transaction ledgers, and manage your botanical ritual profile, please register or authenticate first.
            </p>
          </div>
          <button
            onClick={() => navigateTo('login')}
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 text-[10px] tracking-widest uppercase font-bold rounded shadow-lg active:scale-95 transition-all cursor-pointer"
          >
            Authenticate Member Account
          </button>
        </motion.div>
      </div>
    );
  }

  // Find a matching product image for visual reference
  const getProductImage = (productId: string, productName: string) => {
    const matched = PRODUCTS.find((p) => p.id === productId || p.name.toLowerCase() === productName.toLowerCase());
    return matched ? matched.imageUrl : 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=600&auto=format&fit=crop';
  };

  return (
    <div id="profile-view-wrap" className="max-w-7xl mx-auto px-4 md:px-8 py-12 text-stone-100">
      
      {/* Profile Header Block */}
      <section id="user-profile-header" className="bg-stone-900 border border-amber-950/15 p-6 md:p-8 rounded-xl shadow-xl flex flex-col md:flex-row items-center md:justify-between gap-6 mb-12">
        <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
          <div className="relative">
            <img
              src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop'}
              alt={currentUser.fullName}
              className="w-20 h-20 rounded-full object-cover border border-amber-500/40 p-1 shadow-2xl shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="absolute bottom-0 right-0 p-1 bg-amber-500 text-stone-950 rounded-full border border-stone-900">
              <Sparkles className="w-3 h-3 fill-stone-950" />
            </span>
          </div>

          <div className="text-center md:text-left space-y-1">
            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 justify-center md:justify-start gap-1">
              <h1 className="font-serif text-xl tracking-wider text-stone-100 uppercase">{currentUser.fullName}</h1>
              <span className="inline-flex items-center space-x-1 text-[8px] font-mono tracking-widest text-amber-500 border border-amber-500/20 bg-amber-500/5 px-2 py-0.5 rounded uppercase">
                <BadgeCheck className="w-2.5 h-2.5 shrink-0" />
                <span>Sovereign Patron</span>
              </span>
            </div>
            <p className="text-stone-400 text-xs font-mono">{currentUser.email}</p>
            <p className="text-stone-600 text-[10px] uppercase tracking-widest">Active Member since Jun 2026</p>
          </div>
        </div>

        <button
          onClick={logoutUser}
          className="flex items-center space-x-2 border border-red-500/20 hover:border-red-500 text-stone-400 hover:text-red-400 px-4 py-2 rounded text-[10px] tracking-widest uppercase font-mono transition-all cursor-pointer bg-red-950/5 hover:bg-red-950/10 active:scale-95"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out Account</span>
        </button>
      </section>

      {/* Profile Ledger Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Summary and Membership perks card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-stone-900 border border-amber-950/15 p-6 rounded-lg space-y-4">
            <h3 className="font-serif text-sm tracking-widest text-stone-200 uppercase border-b border-amber-950/10 pb-3 font-semibold">
              BOTANICAL CLUB STATEMENT
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed font-sans">
              As an authorized Sovereign Patron, your orders are processed directly through our cold-press pharmaceutical extraction centers. Enjoy complimentary luxury delivery on matches exceeding $50.00.
            </p>
            <div className="border-t border-amber-950/10 pt-4 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-stone-500">Tier Status</span>
                <span className="text-amber-400 font-mono tracking-wider font-semibold">Imperial Gold</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-stone-500">Reward Rate</span>
                <span className="text-stone-300 font-mono">15% Complimentary Points</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-stone-500">Active Treatments</span>
                <span className="text-stone-300 font-mono font-semibold">{orders.length} Formulations Preserved</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Luxurious Order Ledger with Shimmers */}
        <div className="lg:col-span-8 space-y-6">
          <header className="flex justify-between items-center bg-stone-900/40 p-3 rounded-lg border border-amber-950/10">
            <h2 className="font-serif text-sm tracking-widest uppercase text-stone-200 font-bold flex items-center space-x-2">
              <ShoppingBag className="w-4 h-4 text-amber-500" />
              <span>YOUR BOTANICAL LEDGER HISTORIES</span>
            </h2>
            <span className="font-mono text-[10px] text-stone-500">{orders.length} entries</span>
          </header>

          {loading ? (
            /* Shimmer loading skeleton list */
            <div className="space-y-4">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="bg-stone-900 border border-amber-950/5 rounded-lg p-5 space-y-4 animate-pulse">
                  <div className="flex justify-between items-center border-b border-amber-950/5 pb-3">
                    <div className="h-3 bg-stone-800 rounded w-1/3" />
                    <div className="h-3 bg-stone-800 rounded w-1/4" />
                  </div>
                  <div className="flex space-x-3 items-center">
                    <div className="w-10 h-12 bg-stone-800 rounded" />
                    <div className="flex-grow space-y-2">
                      <div className="h-3 bg-stone-800 rounded w-2/3" />
                      <div className="h-2 bg-stone-800 rounded w-1/3" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : orders.length === 0 ? (
            /* Elegant empty drawer placeholder */
            <div className="text-center py-20 bg-stone-900/30 border border-dashed border-amber-950/20 rounded-xl space-y-6">
              <div className="w-16 h-16 rounded-full border border-amber-500/10 flex items-center justify-center mx-auto text-stone-600">
                <Compass className="w-8 h-8 font-thin" />
              </div>
              <div className="space-y-2 max-w-sm mx-auto">
                <h3 className="font-serif text-sm tracking-widest text-stone-300 uppercase">LEDGER HAS NO RECORDS</h3>
                <p className="text-stone-500 text-xs leading-relaxed font-sans">
                  No luxury formulation requests have been written to this account yet. Begin your crown ritual treatment catalog to archive.
                </p>
              </div>
              <button
                onClick={() => navigateTo('shop')}
                className="px-5 py-2 hover:bg-amber-400 bg-amber-500 text-stone-950 text-[10px] tracking-widest uppercase font-mono font-bold rounded transition-colors cursor-pointer"
              >
                Dispensary Treatment Catalog
              </button>
            </div>
          ) : (
            /* Historical Orders Iterations output */
            <div className="space-y-6">
              {orders.map((order) => {
                const orderDate = new Date(order.createdAt).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                });

                return (
                  <div
                    key={order.id}
                    className="bg-stone-900 border border-amber-950/15 hover:border-amber-500/10 rounded-lg p-5 md:p-6 space-y-4 shadow-xl transition-all"
                  >
                    {/* Header Details */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-amber-950/10 pb-3 gap-2">
                      <div className="space-y-1">
                        <span className="font-mono text-[10px] uppercase text-stone-400 block tracking-wider font-semibold">Order ID Reference</span>
                        <div className="flex items-center space-x-2">
                          <Package className="w-4 h-4 text-amber-500" />
                          <span className="font-serif text-xs text-stone-200 uppercase tracking-widest font-bold font-semibold">{order.orderNumber}</span>
                        </div>
                      </div>
                      <div className="flex sm:flex-col sm:items-end justify-between items-center gap-1.5">
                        <div className="flex items-center space-x-1 text-stone-500">
                          <Calendar className="w-3.5 h-3.5" />
                          <span className="font-mono text-[10px]">{orderDate}</span>
                        </div>
                        <div className="flex items-center space-x-1.5 flex-wrap justify-end">
                          {order.paymentMethod && (
                            <span className="text-[8px] font-mono tracking-wider font-bold uppercase text-amber-500 bg-amber-950/30 px-2 py-0.5 border border-amber-500/20 rounded">
                              {order.paymentMethod}
                            </span>
                          )}
                          <span className="text-[8px] font-mono tracking-wider font-semibold uppercase text-emerald-400 bg-emerald-950/20 px-2 py-0.5 border border-emerald-500/20 rounded inline-flex items-center space-x-0.5">
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            <span>Dispensed</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Order Items List */}
                    <div className="divide-y divide-amber-950/5">
                      {order.items.map((item, idx) => {
                        const productImg = getProductImage(item.productId, item.productName);
                        return (
                          <div key={idx} className="py-3 flex items-center justify-between gap-4 font-sans text-xs">
                            <div className="flex items-center space-x-4">
                              <img
                                src={productImg}
                                alt={item.productName}
                                className="w-10 h-12 rounded object-cover border border-amber-950/15"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <h5 className="font-serif text-xs tracking-wider text-stone-200 uppercase font-semibold">{item.productName}</h5>
                                <p className="text-[10px] text-stone-500 font-mono">
                                  Qty: {item.quantity} • Unit: {formatPrice(item.price)}
                                </p>
                              </div>
                            </div>
                            <span className="font-mono font-bold text-amber-400">{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Footer Totals block */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-t border-amber-950/10 pt-4 gap-4">
                      <div className="flex items-start space-x-2 text-[11px] text-stone-500 max-w-sm font-sans leading-relaxed">
                        <MapPin className="w-3.5 h-3.5 text-stone-600 shrink-0 mt-0.5" />
                        <span>
                          Shipped to: <strong>{order.shippingDetails?.fullName}</strong>. {order.shippingDetails?.address}, {order.shippingDetails?.city}, {order.shippingDetails?.postalCode}.
                        </span>
                      </div>
                      <div className="self-end sm:self-auto text-right">
                        <span className="text-[10px] font-mono text-stone-600 block uppercase">Total Transacted</span>
                        <span className="font-serif text-base text-amber-400 font-bold font-semibold">{formatPrice(order.totalAmount)}</span>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
