import { AnimatePresence, motion } from "motion/react";

export interface ToastProps {
  message: string;
}

export function Toast({ message }: ToastProps) {
  return (
    <div id="toast" role="status" aria-live="polite">
      <AnimatePresence>
        {message && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.24 }}
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
