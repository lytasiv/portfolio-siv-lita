import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'info' | 'success';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  return (
    <AnimatePresence>
      {toast ? (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,420px)] glass-surface rounded-xl px-4 py-3 shadow-2xl shadow-slate-900/15 dark:shadow-black/50 flex items-start gap-3"
        >
          <span
            className={
              toast.tone === 'success'
                ? 'mt-0.5 text-[#0757B5] dark:text-sky-400 shrink-0'
                : 'mt-0.5 text-[#0757B5] dark:text-sky-300 shrink-0'
            }
          >
            {toast.tone === 'success' ? <Check className="w-4 h-4" /> : <Info className="w-4 h-4" />}
          </span>
          <p className="text-sm text-slate-800 dark:text-slate-200 leading-snug flex-1">
            {toast.text}
          </p>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors shrink-0 p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-cyan-400 rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
