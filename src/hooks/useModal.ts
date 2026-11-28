import { useCallback, useEffect, useRef, useState } from "react";

export function useModal<T>() {
  const [selectedItem, setSelectedItem] = useState<T | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((item: T, triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
    setSelectedItem(item);
  }, []);

  const close = useCallback(() => {
    setSelectedItem(null);
    if (lastTriggerRef.current && typeof lastTriggerRef.current.focus === "function") {
      lastTriggerRef.current.focus();
      lastTriggerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!selectedItem) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem, close]);

  return {
    selectedItem,
    isOpen: selectedItem !== null,
    open,
    close
  };
}
