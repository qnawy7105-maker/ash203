/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Check, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useApp();

  return (
    <div className="fixed bottom-6 left-6 z-[9999] flex flex-col gap-2 max-w-sm w-full">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.9 }}
            className={`flex items-center justify-between p-4 rounded-xl shadow-lg border backdrop-blur-md text-sm ${
              toast.type === 'ok'
                ? 'bg-[#1f2815]/95 text-[#dde8c8] border-emerald-500/30'
                : 'bg-[#2a1313]/95 text-[#ffdcdc] border-red-500/30'
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full ${
                  toast.type === 'ok' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                }`}
              >
                {toast.type === 'ok' ? <Check className="h-4.5 w-4.5" /> : <X className="h-4.5 w-4.5" />}
              </span>
              <p className="font-medium text-right font-sans">{toast.text}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-[#8fa87a] hover:text-[#dde8c8] transition-colors p-1"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
