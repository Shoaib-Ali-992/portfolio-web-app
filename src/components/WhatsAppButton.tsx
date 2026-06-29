'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { WhatsAppIcon } from '@/components/SocialIcons';
import { X } from 'lucide-react';

const WA_LINK = 'https://wa.me/923259163893';

export default function WhatsAppButton() {
  const [tooltip, setTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

      {/* Tooltip bubble */}
      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="relative bg-white border border-[#BBD5DA] rounded-2xl shadow-lg px-4 py-3 max-w-[220px]"
          >
            <button
              onClick={() => setTooltip(false)}
              className="absolute top-2 right-2 text-slate-400 hover:text-slate-600"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <p className="text-slate-900 text-sm font-semibold pr-4">Chat on WhatsApp</p>
            <p className="text-slate-500 text-xs mt-0.5">Usually replies within an hour</p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 w-full py-2 bg-[#25D366] hover:bg-[#20b858] text-white text-sm font-semibold rounded-xl transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
              Start Chat
            </a>
            {/* Arrow */}
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-b border-r border-[#BBD5DA] rotate-45" aria-hidden="true" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main button */}
      <motion.button
        onClick={() => setTooltip(v => !v)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat on WhatsApp"
        className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20b858] text-white shadow-lg shadow-green-300/40 flex items-center justify-center transition-colors"
      >
        <WhatsAppIcon className="w-7 h-7" aria-hidden="true" />
        {/* Ping ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" aria-hidden="true" />
      </motion.button>

    </div>
  );
}
