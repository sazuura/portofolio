import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, m } from "motion/react";
import { X } from "lucide-react";
import { cn } from "../../utils/cn";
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

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          id={id}
          className={cn(
            "fixed inset-0 flex items-center justify-center p-5 backdrop-blur-[6px]",
            variant === "video" ? "z-[210] bg-[#141416]/82" : "z-[200] bg-[#141416]/78"
          )}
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
          <m.div
            className={cn(
              "relative w-full overflow-y-auto bg-[var(--bg-page)] border border-[var(--border)] rounded-[24px] shadow-[var(--shadow-lg)]",
              variant === "video" ? "max-w-[860px] max-h-[92vh]" : "max-w-[720px] max-h-[90vh]"
            )}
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
              className="absolute top-3 right-3"
              ref={closeBtnRef}
            >
              <X size={17} strokeWidth={2.2} />
            </IconButton>
            {children}
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
