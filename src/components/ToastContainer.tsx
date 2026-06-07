/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { Check, Info, AlertTriangle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ToastContainer() {
  const { toasts, removeToast } = useApp();

  return (
    <div id="toast-wrapper" className="fixed top-24 right-4 md:right-8 z-50 flex flex-col space-y-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          let Icon = Check;
          let colorStyle = 'border-amber-500 bg-stone-900/95 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.15)]';

          if (toast.type === 'error') {
            Icon = AlertTriangle;
            colorStyle = 'border-red-500 bg-stone-900/95 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.15)]';
          } else if (toast.type === 'info') {
            Icon = Info;
            colorStyle = 'border-stone-500 bg-stone-900/95 text-stone-300 shadow-[0_0_15px_rgba(255,255,255,0.05)]';
          }

          return (
            <motion.div
              layout
              id={`toast-item-${toast.id}`}
              key={toast.id}
              initial={{ opacity: 0, x: 50, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className={`pointer-events-auto flex items-center justify-between p-4 rounded border ${colorStyle} backdrop-blur-md`}
            >
              <div className="flex items-center space-x-3">
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="font-sans text-xs font-semibold tracking-wide text-stone-200">
                  {toast.message}
                </span>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="ml-4 p-1 rounded-full text-stone-500 hover:text-stone-300 transition-colors focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}