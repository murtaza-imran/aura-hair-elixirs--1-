/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, ArrowRight, Check, CreditCard, ShoppingBag, Truck, Calendar, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function Checkout() {
  const {
    cart,
    currentUser,
    clearCart,
    discountPercentage,
    promoCode,
    shippingDetails,
    setShippingDetails,
    addToast,
    navigateTo,
    formatPrice,
  } = useApp();

  // Step state: 1 = Shipping, 2 = Payment, 3 = Success Order Receipt
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [orderId, setOrderId] = useState('');
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');

  // Dynamic estimated delivery date (+7 days)
  const getEstimatedDeliveryDate = () => {
    const today = new Date();
    const deliveryDate = new Date();
    deliveryDate.setDate(today.getDate() + 7);
    return deliveryDate.toLocaleDateString(undefined, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Shipping Form
  const [fullName, setFullName] = useState(shippingDetails?.fullName || currentUser?.fullName || '');
  const [shippingEmail, setShippingEmail] = useState(shippingDetails?.email || currentUser?.email || '');
  const [address, setAddress] = useState(shippingDetails?.address || '');
  const [city, setCity] = useState(shippingDetails?.city || '');
  const [postalCode, setPostalCode] = useState(shippingDetails?.postalCode || '');
  const [country, setCountry] = useState(shippingDetails?.country || 'United States');
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Payment Form
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [paymentErrors, setPaymentErrors] = useState<{ [key: string]: string }>({});

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discount = (subtotal * discountPercentage) / 100;
  const shippingFee = subtotal > 50 || subtotal === 0 ? 0 : 15;
  const total = subtotal - discount + shippingFee;

  // Validate Step 1 (Shipping)
  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};

    if (!fullName.trim()) errors.fullName = 'Full Name is required';
    if (!shippingEmail.trim()) {
      errors.shippingEmail = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(shippingEmail)) {
      errors.shippingEmail = 'Valid email is required';
    }
    if (!address.trim()) errors.address = 'A shipping address is required';
    if (!city.trim()) errors.city = 'City of residency is required';
    if (!postalCode.trim()) errors.postalCode = 'Postal zip code is required';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      addToast('Please complete shipping details first', 'error');
      return;
    }

    setFormErrors({});
    setShippingDetails({
      fullName,
      email: shippingEmail,
      address,
      city,
      postalCode,
      country,
    });
    setStep(2);
  };

  // Format credit card spaced inputs
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const formatted = raw.match(/.{1,4}/g)?.join(' ') || raw;
    setCardNumber(formatted.slice(0, 19)); // 16 digits + 3 spaces
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/gi, '');
    let formatted = raw;
    if (raw.length > 2) {
      formatted = `${raw.slice(0, 2)}/${raw.slice(2, 4)}`;
    }
    setCardExpiry(formatted.slice(0, 5));
  };

  // Validate Step 2 (Secure Real-Time Payment or COD Option)
  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingOrder) return;
    const errors: { [key: string]: string } = {};

    if (paymentMethod === 'card') {
      if (!cardName.trim()) errors.cardName = 'Cardholder Name is required';
      if (cardNumber.replace(/\s/g, '').length !== 16) {
        errors.cardNumber = 'Provide a valid 16-digit credit card number';
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) {
        errors.cardExpiry = 'Provide expiry as MM/YY format';
      }
      if (cardCvv.length < 3) errors.cardCvv = 'Provide CVV on back';

      if (Object.keys(errors).length > 0) {
        setPaymentErrors(errors);
        addToast('Please fill out correct card parameters', 'error');
        return;
      }
    }

    setPaymentErrors({});
    setIsSubmittingOrder(true);
    const randomOrderId = `AUREL-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(randomOrderId);

    const orderPayload = {
      userId: currentUser?.uid || 'guest_user',
      orderNumber: randomOrderId,
      paymentMethod: paymentMethod === 'cod' ? 'Cash on Delivery' : 'Credit Card',
      items: cart.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
      })),
      totalAmount: total,
      shippingDetails: {
        fullName,
        email: shippingEmail,
        address,
        city,
        postalCode,
        country,
      },
      createdAt: new Date().toISOString(),
    };

    try {
      // Try to save into 'orders' collection in Firestore
      try {
        await addDoc(collection(db, 'orders'), orderPayload);
      } catch (dbError) {
        console.warn('Firestore write failed for order, defaulting to local persistence backup:', dbError);
      }

      // Always backup order list locally in localStorage
      let localOrders: any[] = [];
      try {
        const saved = localStorage.getItem('aurelia_local_orders');
        localOrders = saved ? JSON.parse(saved) : [];
      } catch {}
      localOrders.push(orderPayload);
      localStorage.setItem('aurelia_local_orders', JSON.stringify(localOrders));
      
      if (paymentMethod === 'cod') {
        addToast('Order placed successfully via Cash on Delivery!', 'success');
      } else {
        addToast('Payment secured. Processing your order!', 'success');
      }
      setStep(3);
      setIsSuccessModalOpen(true);
    } catch (err) {
      console.error('Error saving order:', err);
      addToast('Failed to register order history.', 'error');
      // Go to step 3 still as a fallback so they get their modal/code receipt details
      setStep(3);
      setIsSuccessModalOpen(true);
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const handleCompleteOrder = () => {
    clearCart();
    navigateTo('home');
  };

  return (
    <motion.div
      id="checkout-root"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      className="max-w-7xl mx-auto px-4 md:px-8 py-12 text-stone-100"
    >
      {/* 3-Step visual progress circles */}
      {step < 3 && (
        <div id="checkout-progress" className="flex items-center justify-center space-x-4 mb-12 select-none">
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10px] font-bold ${
              step >= 1 ? 'bg-amber-500 text-stone-950 font-bold border-amber-500' : 'border border-stone-700 text-stone-500'
            }`}>
              1
            </span>
            <span className={`text-[10px] uppercase font-mono tracking-widest ${step >= 1 ? 'text-stone-200' : 'text-stone-500'}`}>
              Shipping
            </span>
          </div>
          <div className="w-8 h-[1px] bg-amber-950/30" />
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10px] font-bold ${
              step >= 2 ? 'bg-amber-500 text-stone-950 border-amber-500' : 'border border-stone-700 text-stone-500'
            }`}>
              2
            </span>
            <span className={`text-[10px] uppercase font-mono tracking-widest ${step >= 2 ? 'text-stone-200' : 'text-stone-500'}`}>
              Payment
            </span>
          </div>
        </div>
      )}

      {/* Main grids depending on steps */}
      <AnimatePresence mode="wait">
        
        {/* Step 1: Shipping Form Input */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12"
          >
            <div className="lg:col-span-7 bg-stone-900 border border-amber-950/20 rounded-lg p-6 md:p-8 space-y-6">
              <h2 className="font-serif text-lg tracking-widest text-stone-100 uppercase border-b border-amber-950/10 pb-3">
                Sovereign Shipping Address
              </h2>
              
              <form onSubmit={handleShippingSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-mono text-stone-400">Recipient Name</label>
                    <input
                      id="shipping-name"
                      type="text"
                      placeholder="Lady Victoria"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-stone-950 border border-amber-950/30 rounded px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                    />
                    {formErrors.fullName && <p className="text-[9px] text-red-400 font-mono">{formErrors.fullName}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-mono text-stone-400">Communication Email</label>
                    <input
                      id="shipping-email"
                      type="email"
                      placeholder="victoria@aurelia.com"
                      value={shippingEmail}
                      onChange={(e) => setShippingEmail(e.target.value)}
                      className="w-full bg-stone-950 border border-amber-950/30 rounded px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                    />
                    {formErrors.shippingEmail && <p className="text-[9px] text-red-400 font-mono">{formErrors.shippingEmail}</p>}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-mono text-stone-400">Residency Address</label>
                  <input
                    id="shipping-address"
                    type="text"
                    placeholder="100 Aurelia Boulevard, Suite A"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-stone-950 border border-amber-950/30 rounded px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                  />
                  {formErrors.address && <p className="text-[9px] text-red-400 font-mono">{formErrors.address}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-mono text-stone-400">City</label>
                    <input
                      id="shipping-city"
                      type="text"
                      placeholder="Los Angeles"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-stone-950 border border-amber-950/30 rounded px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                    />
                    {formErrors.city && <p className="text-[9px] text-red-400 font-mono">{formErrors.city}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-mono text-stone-400">Postal / ZIP Code</label>
                    <input
                      id="shipping-zip"
                      type="text"
                      placeholder="90001"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="w-full bg-stone-950 border border-amber-950/30 rounded px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                    />
                    {formErrors.postalCode && <p className="text-[9px] text-red-400 font-mono">{formErrors.postalCode}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-mono text-stone-400">Country</label>
                    <select
                      id="shipping-country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-stone-950 border border-amber-950/30 rounded px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500 font-mono"
                    >
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Canada">Canada</option>
                      <option value="France">France</option>
                      <option value="Germany">Germany</option>
                      <option value="Japan">Japan</option>
                    </select>
                  </div>
                </div>

                <button
                  id="shipping-submit"
                  type="submit"
                  className="w-full h-11 pointer bg-gradient-to-r from-amber-600 to-amber-400 hover:from-amber-500 hover:to-amber-300 text-stone-950 font-bold uppercase tracking-widest text-[10px] rounded shadow-[0_4px_25px_rgba(245,158,11,0.2)] hover:shadow-[0_8px_30px_rgba(245,158,11,0.3)] active:scale-98 transition-all flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Right Summary Block */}
            <div className="lg:col-span-5 bg-stone-900 border border-amber-950/20 p-6 rounded-lg space-y-6">
              <h3 className="font-serif text-sm tracking-widest text-stone-100 uppercase border-b border-amber-950/10 pb-3">Your Selection</h3>
              <div className="divide-y divide-amber-950/10 max-h-72 overflow-y-auto pr-2">
                {cart.map((item) => (
                  <div key={item.product.id} className="py-3 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-12 rounded bg-stone-950 overflow-hidden border border-amber-950/10">
                        <img src={item.product.imageUrl || 'https://images.unsplash.com/photo-1608248597279-f99d165bfcbc?q=80&w=600&auto=format&fit=crop'} alt={item.product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <h5 className="font-serif text-xs text-stone-200 uppercase tracking-widest font-semibold">{item.product.name}</h5>
                        <p className="text-[9px] text-stone-500 font-mono">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-serif text-xs font-semibold text-stone-300">${item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-amber-950/15 pt-4 space-y-2 text-xs">
                <div className="flex justify-between text-stone-400">
                  <span>Subtotal</span>
                  <span className="font-mono text-stone-300">${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Voucher Applied</span>
                    <span className="font-mono">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-400">
                  <span>Luxury Delivery</span>
                  <span className="font-mono text-stone-300">{shippingFee === 0 ? 'Complimentary' : `$${shippingFee.toFixed(2)}`}</span>
                </div>
                <div className="border-t border-amber-950/15 pt-3 flex justify-between text-base">
                  <span className="font-serif text-stone-200 uppercase tracking-widest font-semibold">Absolute Total</span>
                  <span className="font-serif text-amber-400 font-bold font-semibold">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 2: Simulated Secure Credit/Debit Payment Portal */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12"
          >
            <div className="lg:col-span-7 bg-stone-900 border border-amber-950/20 rounded-lg p-6 md:p-8 space-y-6">
              
              <div className="flex items-center justify-between border-b border-amber-950/10 pb-3">
                <h2 className="font-serif text-lg tracking-widest text-stone-100 uppercase">
                  Privilege Payment Selection
                </h2>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-amber-500 text-[10px] uppercase font-mono tracking-widest hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Edit Address
                </button>
              </div>

              {/* Payment Method Selector */}
              <div className="grid grid-cols-2 gap-4 border-b border-amber-950/10 pb-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`flex items-center justify-center space-x-2 py-3 px-3 rounded border font-mono text-[9px] uppercase tracking-wider transition-all cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-400 font-bold shadow-[0_0_15px_rgba(245,158,11,0.1)]'
                      : 'border-amber-950/25 text-stone-400 hover:text-stone-300 hover:border-amber-950/50'
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5 text-amber-500/85" />
                  <span>Credit / Debit Card</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex items-center justify-center space-x-2 py-3 px-3 rounded border font-mono text-[9px] uppercase tracking-wider transition-all cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-400 font-bold shadow-[0_0_15px_rgba(245,158,11,0.1)]'
                      : 'border-amber-950/25 text-stone-400 hover:text-stone-300 hover:border-amber-950/50'
                  }`}
                >
                  <Truck className="w-3.5 h-3.5 text-amber-500/85" />
                  <span>Cash on Delivery</span>
                </button>
              </div>

              <form onSubmit={handlePaymentSubmit} className="space-y-6">
                {paymentMethod === 'card' ? (
                  <div className="space-y-6">
                    {/* Graphical Luxury Card Mirror */}
                    <div className="relative w-full h-44 rounded-xl bg-gradient-to-tr from-stone-950 via-amber-950/30 to-stone-950 border border-amber-500/10 p-5 flex flex-col justify-between overflow-hidden shadow-xl">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[9px] text-amber-500 uppercase font-mono tracking-widest font-semibold">Aurelia Secure Privilege</span>
                          <p className="font-serif text-[11px] uppercase tracking-wider text-stone-400 mt-1">Private Ledger</p>
                        </div>
                        <CreditCard className="w-7 h-7 text-amber-500/60" />
                      </div>
                      <div className="space-y-4">
                        <p className="font-mono text-base md:text-lg tracking-[0.2em] text-stone-100 font-semibold truncate">
                          {cardNumber || '•••• •••• •••• ••••'}
                        </p>
                        <div className="flex justify-between text-[10px] font-mono text-stone-500 uppercase tracking-wider">
                          <div>
                            <span className="block text-[8px] text-stone-600">Cardholder</span>
                            <span className="font-bold uppercase truncate max-w-[150px] inline-block">{cardName || 'Victoria Montgomery'}</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-stone-600">Expiry</span>
                            <span>{cardExpiry || 'MM/YY'}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-wider font-mono text-stone-400">Cardholder Authorized Name</label>
                        <input
                          id="card-name"
                          type="text"
                          placeholder="Victoria Montgomery"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          className="w-full bg-stone-950 border border-amber-950/30 rounded px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                        />
                        {paymentErrors.cardName && <p className="text-[9px] text-red-400 font-mono">{paymentErrors.cardName}</p>}
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-wider font-mono text-stone-400">16-Digit Card Number</label>
                        <input
                          id="card-number"
                          type="text"
                          placeholder="0000 0000 0000 0000"
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          className="w-full bg-stone-950 border border-amber-950/30 rounded px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500 font-mono"
                        />
                        {paymentErrors.cardNumber && <p className="text-[9px] text-red-400 font-mono">{paymentErrors.cardNumber}</p>}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider font-mono text-stone-400">Expiry Date</label>
                          <input
                            id="card-expiry"
                            type="text"
                            placeholder="MM/YY"
                            value={cardExpiry}
                            onChange={handleExpiryChange}
                            className="w-full bg-stone-950 border border-amber-950/30 rounded px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500 font-mono"
                          />
                          {paymentErrors.cardExpiry && <p className="text-[9px] text-red-400 font-mono">{paymentErrors.cardExpiry}</p>}
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider font-mono text-stone-400">CVV Guard</label>
                          <input
                            id="card-cvv"
                            type="password"
                            placeholder="•••"
                            maxLength={4}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/gi, ''))}
                            className="w-full bg-stone-950 border border-amber-950/30 rounded px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500 font-mono"
                          />
                          {paymentErrors.cardCvv && <p className="text-[9px] text-red-400 font-mono">{paymentErrors.cardCvv}</p>}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-stone-950/70 border border-amber-500/10 rounded-xl p-6 space-y-4 text-center">
                    <div className="w-12 h-12 bg-amber-500/5 border border-amber-500/20 rounded-full flex items-center justify-center mx-auto text-amber-500">
                      <Truck className="w-6 h-6 animate-pulse" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-serif text-xs tracking-widest uppercase text-stone-100">Botanical Delivery Transaction</h3>
                      <p className="text-stone-400 text-[11px] leading-relaxed max-w-sm mx-auto font-sans">
                        Complete your purchase in cash upon fulfillment. Our logistics partners will deliver your premium organic hair oil formulations right to your door.
                      </p>
                    </div>
                    <div className="font-mono text-[8px] text-amber-500/60 uppercase tracking-widest border-t border-amber-950/10 pt-4">
                      COD Dispatch Fee: <strong className="text-emerald-400">FREE / COMPLIMENTARY</strong>
                    </div>
                  </div>
                )}

                <button
                  id="payment-submit"
                  type="submit"
                  disabled={isSubmittingOrder}
                  className="w-full h-11 pointer bg-gradient-to-r from-amber-600 to-amber-400 hover:from-amber-500 hover:to-amber-300 text-stone-950 font-bold uppercase tracking-widest text-[10px] rounded shadow-[0_4px_25px_rgba(245,158,11,0.2)] hover:shadow-[0_8px_30px_rgba(245,158,11,0.3)] active:scale-98 transition-all flex items-center justify-center space-x-1-2 cursor-pointer disabled:opacity-55"
                >
                  {paymentMethod === 'cod' ? (
                    <>
                      <Check className="w-3.5 h-3.5 mr-1" />
                      <span>{isSubmittingOrder ? 'Processing...' : `Confirm Cash on Delivery Order • ${formatPrice(total)}`}</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5 mr-1" />
                      <span>{isSubmittingOrder ? 'Encrypting Details...' : `Secure Payment • ${formatPrice(total)}`}</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right Summary Block */}
            <div className="lg:col-span-5 bg-stone-900 border border-amber-950/20 p-6 rounded-lg space-y-6">
              <h3 className="font-serif text-sm tracking-widest text-stone-100 uppercase border-b border-amber-950/10 pb-3">Review & Secure</h3>
              <div className="space-y-4 text-xs font-sans">
                <div>
                  <p className="text-[10px] text-stone-500 uppercase tracking-widest font-mono">Recipient Details</p>
                  <p className="font-semibold text-stone-200 mt-1">{fullName}</p>
                  <p className="text-stone-400 text-[11px] leading-relaxed mt-0.5">{address}, {city}, {postalCode}</p>
                </div>
                <div>
                  <p className="text-[10px] text-stone-500 uppercase tracking-widest font-mono">Grand Total Summary</p>
                  <p className="font-serif text-base text-amber-400 mt-1 font-semibold">{formatPrice(total)}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 3: Beautiful Receipt Invoice compiled */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl mx-auto bg-stone-900 border border-amber-500/20 p-6 md:p-8 rounded-lg shadow-2xl text-center space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-amber-500" />
            </div>

            <div className="space-y-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-500 font-bold">Transaction Confirmed</span>
              <h2 className="font-serif text-2xl tracking-widest text-stone-100 uppercase">ORDER COMPLETED</h2>
              <p className="text-stone-400 text-xs">
                Your luxury request has been confirmed in our ledger. Thank you for choosing Aurelia Botanical Elixirs.
              </p>
            </div>

            {/* Actual receipt invoice list */}
            <div id="receipt-invoice" className="bg-stone-950 border border-amber-950/30 rounded p-6 text-left space-y-4">
              <div className="flex justify-between text-[10px] text-stone-500 font-mono uppercase tracking-wider border-b border-amber-950/10 pb-3">
                <span>Receipt : {orderId}</span>
                <span>Date: June 7, 2026</span>
              </div>

              <div className="divide-y divide-amber-950/5 max-h-40 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.product.id} className="py-2.5 flex justify-between text-xs items-center">
                    <div>
                      <span className="font-serif uppercase tracking-widest font-semibold text-stone-300">{item.product.name}</span>
                      <span className="text-[10px] text-stone-500 font-mono ml-2">x{item.quantity}</span>
                    </div>
                    <span className="font-mono text-stone-300 font-medium">{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-amber-950/15 pt-3 space-y-2 text-xs">
                <div className="flex justify-between text-stone-500">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Voucher Applied</span>
                    <span className="font-mono">-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-500">
                  <span>Luxury Delivery</span>
                  <span>{shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}</span>
                </div>
                <div className="border-t border-amber-950/15 pt-3 flex justify-between text-sm font-semibold">
                  <span className="font-serif text-stone-200">Total Charged</span>
                  <span className="font-serif text-amber-400">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Delivery and updates */}
              <div className="border-t border-amber-950/15 pt-3 flex items-start space-x-2.5 text-stone-500 font-sans text-[11px] leading-relaxed">
                <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="text-stone-300 font-semibold uppercase font-mono text-[9px] tracking-wider block">Eco-Luxury Delivery estimates</span>
                  <span>Your hand-filled amber models are scheduled for fulfillment. Expect delivery on <strong className="text-emerald-400 font-semibold font-serif">{getEstimatedDeliveryDate()}</strong>. Tracking code diagnostics will follow to {shippingEmail}.</span>
                </div>
              </div>
            </div>

            <button
              id="checkout-complete-finish"
              onClick={handleCompleteOrder}
              className="w-full h-11 pointer bg-gradient-to-r from-amber-600 to-amber-400 hover:from-amber-500 text-stone-950 font-bold uppercase tracking-widest text-[10px] rounded transition-all flex items-center justify-center cursor-pointer"
            >
              <span>Acknowledge & Finish</span>
            </button>

          </motion.div>
        )}

      </AnimatePresence>

      {/* Sleek Confirmation Modal */}
      <AnimatePresence>
        {isSuccessModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsSuccessModalOpen(false);
                handleCompleteOrder();
              }}
              className="absolute inset-0 bg-stone-950/92 backdrop-blur-md"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative bg-stone-900 border border-amber-500/20 max-w-lg w-full max-h-[90vh] overflow-y-auto rounded-xl p-6 md:p-8 space-y-6 shadow-[0_10px_50px_rgba(245,158,11,0.25)] select-none"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6 text-emerald-400 animate-pulse" />
              </div>

              <div className="text-center space-y-1">
                <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-amber-500 font-extrabold">Exclusive Botanical Dispatch</span>
                <h3 className="font-serif text-xl tracking-widest text-stone-100 uppercase">Order Confirmed</h3>
                <p className="text-stone-400 text-[11px] max-w-xs mx-auto">
                  A verification receipt has been logged. Your organic elixirs are reserved for priority dispatch.
                </p>
              </div>

              {/* Order specifications card */}
              <div className="bg-stone-950 border border-amber-950/30 rounded-lg p-4 text-left space-y-4">
                <div className="flex justify-between items-center text-[9px] text-stone-500 font-mono uppercase tracking-wider border-b border-amber-950/10 pb-2.5">
                  <span>ID: {orderId}</span>
                  <span>Estimated: {getEstimatedDeliveryDate()}</span>
                </div>

                {/* Items loop */}
                <div className="divide-y divide-amber-950/5 max-h-36 overflow-y-auto pr-1 space-y-1.5">
                  {cart.map((item) => (
                    <div key={item.product.id} className="pt-2.5 flex justify-between text-xs items-center">
                      <div className="flex items-center space-x-2.5">
                        <img
                          src={item.product.imageUrl || 'https://images.unsplash.com/photo-1608248597279-f99d165bfcbc?q=80&w=600&auto=format&fit=crop'}
                          alt={item.product.name}
                          className="w-7 h-9 object-cover rounded bg-stone-900"
                        />
                        <div>
                          <span className="font-serif text-[11px] uppercase tracking-wider font-semibold text-stone-300 block leading-tight">{item.product.name}</span>
                          <span className="text-[9px] text-stone-500 font-mono">Qty: {item.quantity}</span>
                        </div>
                      </div>
                      <span className="font-mono text-stone-300 text-xs font-semibold">{formatPrice(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                {/* Totals table segment */}
                <div className="border-t border-amber-950/15 pt-3 space-y-1.5 text-xs">
                  <div className="flex justify-between text-stone-500">
                    <span>Subtotal</span>
                    <span className="font-mono">{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Privilege Discount</span>
                      <span className="font-mono">-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-stone-500">
                    <span>Priority Shipping</span>
                    <span>{shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}</span>
                  </div>
                  <div className="flex justify-between text-stone-500 text-[11px]">
                    <span>Payment Method</span>
                    <span className="font-mono text-amber-500 font-semibold">{paymentMethod === 'cod' ? 'CASH ON DELIVERY' : 'CREDIT CARD'}</span>
                  </div>
                  <div className="border-t border-amber-950/15 pt-2 flex justify-between text-sm font-semibold">
                    <span className="font-serif text-stone-200">Total Secured</span>
                    <span className="font-serif text-amber-400 font-bold">{formatPrice(total)}</span>
                  </div>
                </div>

                {/* Estimated delivery date component details */}
                <div className="border-t border-amber-950/15 pt-3 flex items-start space-x-2 text-[10px] text-stone-400">
                  <Calendar className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-stone-200 font-bold uppercase font-mono text-[8.5px] tracking-wider block">Estimated Delivery Date</span>
                    <span className="text-emerald-400 font-serif font-semibold">{getEstimatedDeliveryDate()}</span>
                    <span className="block text stone-500 mt-0.5 leading-relaxed">Fulfillment tracking links will be sent directly to <strong className="text-stone-300">{shippingEmail}</strong>.</span>
                  </div>
                </div>
              </div>

              {/* Confirm CTA */}
              <button
                onClick={() => {
                  setIsSuccessModalOpen(false);
                  handleCompleteOrder();
                }}
                className="w-full h-11 pointer bg-gradient-to-r from-amber-600 to-amber-400 hover:from-amber-500 hover:to-amber-300 text-stone-950 font-bold uppercase tracking-widest text-[9.5px] rounded transition-all flex items-center justify-center cursor-pointer shadow-[0_4px_25px_rgba(245,158,11,0.25)]"
              >
                <span>Acknowledge Order & Keep Exploring</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
