import type { ContactPayload, Language } from "../types/portfolio";

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const CONTACT_RECIPIENT_EMAIL = "salma250803@gmail.com";
export const CONTACT_FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_RECIPIENT_EMAIL}`;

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

export async function submitContactMessage(
  payload: ContactPayload,
  fetcher: typeof fetch = fetch
): Promise<{
  ok: true;
  submittedAt: string;
  senderName: string;
}> {
  const senderName = payload.name.trim();
  const senderEmail = payload.email.trim();
  const senderMessage = payload.message.trim();

  const response = await fetcher(CONTACT_FORM_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify({
      name: senderName,
      email: senderEmail,
      message: senderMessage,
      _subject: `Pesan Portofolio baru dari ${senderName}`,
      _replyto: senderEmail,
      _template: "table",
      _captcha: "false"
    })
  });

  if (!response.ok) {
    throw new Error(`Contact form request failed with status ${response.status}`);
  }

  const data = (await response.json()) as { success?: boolean | string; message?: string };
  if (data.success === false || data.success === "false") {
    throw new Error(data.message || "Contact form delivery failed.");
  }

  return {
    ok: true,
    submittedAt: new Date().toISOString(),
    senderName
  };
}
