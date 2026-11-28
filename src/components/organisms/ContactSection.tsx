import { Instagram, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useContactForm } from "../../hooks/useContactForm";
import { useLanguage } from "../../hooks/useLanguage";
import { Button } from "../atoms/Button";
import { Input } from "../atoms/Input";
import { SectionKicker } from "../atoms/SectionKicker";
import { Textarea } from "../atoms/Textarea";
import { Toast } from "../atoms/Toast";
import { ContactLinkCard } from "../molecules/ContactLinkCard";

export function ContactSection() {
  const { t } = useLanguage();
  const { values, errors, toastMessage, handleChange, handleSubmit } = useContactForm();

  return (
    <section className="section" id="contact">
      <div className="container contact-grid">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5 }}
        >
          <SectionKicker label={t("contact.kicker")} variant="section" />
          <h2 className="section-title">{t("contact.title")}</h2>
          <p className="section-desc" style={{ marginTop: 10 }}>
            {t("contact.desc")}
          </p>

          <div className="contact-pills">
            <ContactLinkCard
              href="mailto:salma.portfolio@example.com"
              label="Email"
              value="salma.portfolio@example.com"
              icon={<Mail size={17} />}
            />
            <ContactLinkCard
              href="#hero"
              label="LinkedIn"
              value="linkedin.com/in/salma-azzahra"
              icon={
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.96 1.96 0 1 0 5.25 7.42A1.96 1.96 0 1 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.61V19.5H20.44V13.02Z" />
                </svg>
              }
            />
            <ContactLinkCard
              href="#hero"
              label="Instagram & TikTok"
              value="@salma.creative / @salma.works"
              icon={<Instagram size={17} />}
            />
          </div>
        </motion.div>

        <motion.form
          className="contact-form"
          id="contactForm"
          noValidate
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, delay: 0.06 }}
        >
          <div className="form-row">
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
          </div>

          <Textarea
            id="senderMessage"
            label={t("contact.formMsg")}
            placeholder={t("contact.formMsgPh")}
            value={values.message}
            error={errors.message}
            required
            onChange={(e) => handleChange("message", e.target.value)}
          />

          <Button type="submit" variant="accent" style={{ alignSelf: "flex-start" }}>
            <span>{t("contact.formSubmit")}</span>
            <span aria-hidden="true">→</span>
          </Button>
        </motion.form>
      </div>

      <Toast message={toastMessage} />
    </section>
  );
}
