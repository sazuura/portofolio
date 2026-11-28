import type { ReactNode } from "react";

export interface ContactLinkCardProps {
  href: string;
  label: string;
  value: string;
  icon: ReactNode;
}

export function ContactLinkCard({ href, label, value, icon }: ContactLinkCardProps) {
  return (
    <a href={href} className="contact-pill">
      <span className="contact-icon" aria-hidden="true">
        {icon}
      </span>
      <div>
        <span className="contact-label">{label}</span>
        <span className="contact-val">{value}</span>
      </div>
    </a>
  );
}
