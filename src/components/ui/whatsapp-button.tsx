import * as React from "react";

import { getWhatsAppLink, type WhatsAppTopic } from "@/config/site";
import { Button, type ButtonProps } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps extends Omit<ButtonProps, "asChild"> {
  /** A preset message topic ("admission", "visit"…) or a custom string. */
  topic?: WhatsAppTopic | string;
  /** Show the WhatsApp glyph (default true). */
  showIcon?: boolean;
  children: React.ReactNode;
}

/**
 * Primary enquiry CTA. Opens WhatsApp with a pre-filled message.
 * Used everywhere an "Apply / Enquire / Visit" action is needed —
 * the site is completely frontend-only (no forms, no email service).
 */
export function WhatsAppButton({
  topic,
  showIcon = true,
  variant = "accent",
  className,
  children,
  ...props
}: WhatsAppButtonProps) {
  return (
    <Button asChild variant={variant} className={cn(className)} {...props}>
      <a href={getWhatsAppLink(topic)} target="_blank" rel="noopener noreferrer">
        {showIcon ? <WhatsAppIcon className="size-4" /> : null}
        {children}
      </a>
    </Button>
  );
}
