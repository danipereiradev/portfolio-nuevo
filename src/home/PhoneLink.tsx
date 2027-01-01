import type { ReactNode } from 'react';
import { PHONE_TEL_LINK, buildWhatsAppUrl } from '../config/contact';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';

type Props = {
  source: string;
  className?: string;
  label?: string;
  children: ReactNode;
};

export function PhoneLink({ source, className, label, children }: Props) {
  return (
    <a
      href={PHONE_TEL_LINK}
      className={className}
      aria-label={label}
      onClick={() => trackPhoneClick(source)}
    >
      {children}
    </a>
  );
}

export function WhatsAppLink({
  source,
  className,
  message,
  children,
}: Omit<Props, 'label'> & { message?: string }) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target='_blank'
      rel='noopener noreferrer'
      className={className}
      onClick={() => trackWhatsAppClick(source)}
    >
      {children}
    </a>
  );
}
