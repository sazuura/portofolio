import type { ContactPayload, Language } from "../types/portfolio";

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(
  payload: ContactPayload,
  lang: Language = "id"
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (!payload.name.trim()) {
    errors.name = lang === "en" ? "Name is required." : "Nama wajib diisi.";
  }

  if (!payload.email.trim() || !EMAIL_PATTERN.test(payload.email.trim())) {
    errors.email = lang === "en" ? "Please enter a valid email." : "Masukkan alamat email yang valid.";
  }

  if (!payload.message.trim()) {
    errors.message = lang === "en" ? "Message cannot be empty." : "Pesan tidak boleh kosong.";
  }

  return errors;
}

export function hasValidationErrors(errors: ContactValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function submitContactMessage(payload: ContactPayload): {
  ok: true;
  submittedAt: string;
  senderName: string;
} {
  return {
    ok: true,
    submittedAt: new Date().toISOString(),
    senderName: payload.name.trim()
  };
}
