import { describe, expect, it, vi } from "vitest";
import {
  CONTACT_FORM_ENDPOINT,
  hasValidationErrors,
  submitContactMessage,
  validateContactPayload
} from "./contactService";

describe("contactService", () => {
  it("validates empty and malformed fields in Indonesian", () => {
    const errors = validateContactPayload({ name: "", email: "invalid", message: "  " }, "id");
    expect(hasValidationErrors(errors)).toBe(true);
    expect(errors.name).toBe("Nama wajib diisi.");
    expect(errors.email).toBe("Masukkan alamat email yang valid.");
    expect(errors.message).toBe("Pesan tidak boleh kosong.");
  });

  it("validates fields in English when lang is en", () => {
    const errors = validateContactPayload({ name: "", email: "salma@mail.com", message: "Hi" }, "en");
    expect(errors.name).toBe("Name is required.");
    expect(errors.email).toBeUndefined();
    expect(errors.message).toBeUndefined();
  });

  it("posts payload to Salma FormSubmit endpoint and returns confirmation metadata", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: "true" })
    }) as unknown as typeof fetch;

    const payload = { name: " Salma ", email: "salma@example.com", message: "Halo!" };
    expect(hasValidationErrors(validateContactPayload(payload, "id"))).toBe(false);

    const result = await submitContactMessage(payload, mockFetch);
    expect(mockFetch).toHaveBeenCalledWith(
      CONTACT_FORM_ENDPOINT,
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        }
      })
    );
    expect(result.ok).toBe(true);
    expect(result.senderName).toBe("Salma");
  });

  it("throws when email delivery fails", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500
    }) as unknown as typeof fetch;

    await expect(
      submitContactMessage({ name: "Salma", email: "salma@example.com", message: "Halo!" }, mockFetch)
    ).rejects.toThrow("Contact form request failed with status 500");
  });
});
