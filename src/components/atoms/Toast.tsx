import { AnimatePresence, m } from "motion/react";

export interface ToastProps {
  message: string;
}

export function Toast({ message }: ToastProps) {
  return (
    <div id="toast" role="status" aria-live="polite">
      <AnimatePresence>
        {message && (
          <m.div
            className="fixed bottom-[22px] right-[22px] z-[300] px-[18px] py-3 rounded-[18px] bg-[var(--ink)] text-[var(--bg-page)] text-[0.85rem] font-semibold shadow-[var(--shadow-lg)]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.24 }}
          >
            {message}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
