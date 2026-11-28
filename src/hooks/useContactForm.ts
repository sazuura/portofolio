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
    }, 3200);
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
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const validation = validateContactPayload(values, lang);
      if (hasValidationErrors(validation)) {
        setErrors(validation);
        return;
      }
      submitContactMessage(values);
      setErrors({});
      setValues(INITIAL_VALUES);
      showToast(t("toast.sent"));
    },
    [values, lang, showToast, t]
  );

  return {
    values,
    errors,
    toastMessage,
    handleChange,
    handleSubmit
  };
}
