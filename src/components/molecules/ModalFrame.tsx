import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { IconButton } from "../atoms/IconButton";

export interface ModalFrameProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  labelledBy: string;
  closeBtnId?: string;
  variant?: "lightbox" | "video";
  children: ReactNode;
}

export function ModalFrame({
  id,
  isOpen,
  onClose,
  labelledBy,
  closeBtnId,
  variant = "lightbox",
  children
}: ModalFrameProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (isOpen && closeBtnRef.current) {
      closeBtnRef.current.focus();
    }
  }, [isOpen]);

  const backdropClass = variant === "video" ? "video-modal-backdrop" : "lightbox-backdrop";
  const dialogClass = variant === "video" ? "video-modal-dialog" : "lightbox-dialog";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id={id}
          className={backdropClass}
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className={dialogClass}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
          >
            <IconButton
              variant="close"
              id={closeBtnId}
              aria-label="Tutup"
              onClick={onClose}
              style={{ position: "absolute", top: 12, right: 12 }}
              ref={closeBtnRef}
            >
              <X size={17} strokeWidth={2.2} />
            </IconButton>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
