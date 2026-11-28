import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  hasValidationErrors,
  submitContactMessage,
  validateContactPayload,
  type ContactValidationErrors
} from "../services/contactService";
import type { ContactPayload } from "../types/portfolio";
import { useLanguage } from "./useLanguage";

const INITIAL_VALUES: ContactPayload = {
  name: "",
  email: "",
  message: ""
};

export function useContactForm() {
  const { lang, t } = useLanguage();
  const [values, setValues] = useState<ContactPayload>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string>("");
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage("");
    }, 3600);
  }, []);

  const handleChange = useCallback((field: keyof ContactPayload, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (isSubmitting) return;

      const validation = validateContactPayload(values, lang);
      if (hasValidationErrors(validation)) {
        setErrors(validation);
        return;
      }

      setErrors({});
      setIsSubmitting(true);

      try {
        await submitContactMessage(values);
        setValues(INITIAL_VALUES);
        showToast(t("toast.sent"));
      } catch {
        showToast(t("toast.error"));
      } finally {
        setIsSubmitting(false);
      }
    },
    [values, lang, isSubmitting, showToast, t]
  );

  return {
    values,
    errors,
    isSubmitting,
    toastMessage,
    handleChange,
    handleSubmit
  };
}
