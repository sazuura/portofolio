import { Instagram, Mail } from "lucide-react";
import { m } from "motion/react";
import { useContactForm } from "../../hooks/useContactForm";
import { useLanguage } from "../../hooks/useLanguage";
import { Button } from "../atoms/Button";
import { Input } from "../atoms/Input";
import { SectionKicker } from "../atoms/SectionKicker";
import { Textarea } from "../atoms/Textarea";
import { Toast } from "../atoms/Toast";
import { TranslatableText } from "../atoms/TranslatableText";
import { ContactLinkCard } from "../molecules/ContactLinkCard";

export function ContactSection() {
  const { t } = useLanguage();
  const { values, errors, isSubmitting, toastMessage, handleChange, handleSubmit } = useContactForm();

  return (
    <section className="py-9 md:py-[68px]" id="contact">
      <div className="w-full max-w-[1120px] mx-auto px-6">
        <m.div
          className="mb-7 lg:mb-8"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.4 }}
        >
          <SectionKicker label={<TranslatableText>{t("contact.kicker")}</TranslatableText>} variant="section" />
          <h2
            className="font-editorial font-bold tracking-[-0.02em] leading-[1.08] text-[var(--ink)]"
            style={{ fontSize: "clamp(2rem, 3.6vw, 2.75rem)" }}
          >
            <TranslatableText>{t("contact.title")}</TranslatableText>
          </h2>
          <p className="max-w-[460px] text-[0.88rem] text-[var(--text-secondary)] mt-2.5">
            <TranslatableText lines={2}>{t("contact.desc")}</TranslatableText>
          </p>
        </m.div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-6 lg:gap-9 items-stretch">
          <m.div
            className="flex flex-col gap-3 h-full"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.4 }}
          >
            <ContactLinkCard
              href="mailto:salma250803@gmail.com"
              label="Email"
              value="salma250803@gmail.com"
              icon={<Mail size={17} />}
            />
            <ContactLinkCard
              href="https://www.linkedin.com/in/salmaazzahra25"
              label="LinkedIn"
              value="salmaazzahra25"
              icon={
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.96 1.96 0 1 0 5.25 7.42A1.96 1.96 0 1 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.61V19.5H20.44V13.02Z" />
                </svg>
              }
            />
            <ContactLinkCard
              href="https://www.instagram.com/salma.azr_"
              label="Instagram"
              value="@salma.azr_"
              icon={<Instagram size={17} />}
            />
            <ContactLinkCard
              href="https://www.tiktok.com/@salma.azr_"
              label="TikTok"
              value="@salma.azr_"
              icon={
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.26 8.26 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.22Z" />
                </svg>
              }
            />
          </m.div>

          <m.form
            className="h-full p-6 sm:p-7 rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border)] shadow-[var(--shadow-sm)] flex flex-col gap-4"
            id="contactForm"
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            <Input
              id="senderName"
              type="text"
              label={t("contact.formName")}
              placeholder={t("contact.formNamePh")}
              value={values.name}
              error={errors.name}
              required
              onChange={(e) => handleChange("name", e.target.value)}
            />
            <Input
              id="senderEmail"
              type="email"
              label={t("contact.formEmail")}
              placeholder={t("contact.formEmailPh")}
              value={values.email}
              error={errors.email}
              required
              onChange={(e) => handleChange("email", e.target.value)}
            />

            <Textarea
              id="senderMessage"
              label={t("contact.formMsg")}
              placeholder={t("contact.formMsgPh")}
              value={values.message}
              error={errors.message}
              required
              onChange={(e) => handleChange("message", e.target.value)}
            />

            <Button type="submit" variant="accent" className="self-start mt-auto pt-1" disabled={isSubmitting}>
              <TranslatableText>{isSubmitting ? t("contact.formSending") : t("contact.formSubmit")}</TranslatableText>
              <span aria-hidden="true">→</span>
            </Button>
          </m.form>
        </div>
      </div>

      <Toast message={toastMessage} />
    </section>
  );
}
