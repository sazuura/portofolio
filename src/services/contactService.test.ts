import { describe, expect, it } from "vitest";
import {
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

  it("passes validation and returns confirmation metadata on valid submit", () => {
    const payload = { name: " Salma ", email: "salma@example.com", message: "Halo!" };
    expect(hasValidationErrors(validateContactPayload(payload, "id"))).toBe(false);
    const result = submitContactMessage(payload);
    expect(result.ok).toBe(true);
    expect(result.senderName).toBe("Salma");
  });
});
