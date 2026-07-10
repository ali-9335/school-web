/**
 * SITE CONFIGURATION — loaded from src/data/site.json
 * Edit via admin-panel (npm run dev in ../admin-panel) or edit site.json directly.
 */

import siteData from "@/data/site.json";

export const siteConfig = {
  ...siteData,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? siteData.url,
} as const;

export type SiteConfig = typeof siteConfig;
export type WhatsAppTopic = keyof typeof siteData.whatsappMessages;

export function getWhatsAppLink(message?: WhatsAppTopic | string): string {
  const text =
    message && message in siteData.whatsappMessages
      ? siteData.whatsappMessages[message as WhatsAppTopic]
      : (message ?? siteData.contact.whatsappMessage);

  return `https://wa.me/${siteData.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const whatsappLink = getWhatsAppLink();
