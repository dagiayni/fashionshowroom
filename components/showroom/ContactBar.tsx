'use client';

import { Phone, Send, MessageCircle, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Boutique } from '@/types';

interface ContactBarProps {
  boutique: Boutique;
}

export default function ContactBar({ boutique }: ContactBarProps) {
  const actions = [
    {
      label: 'Call',
      icon: <Phone size={18} />,
      href: `tel:${boutique.phone}`,
      show: !!boutique.phone,
    },
    {
      label: 'Telegram',
      icon: <Send size={18} />,
      href: `https://t.me/${boutique.telegram?.replace('@', '')}`,
      show: !!boutique.telegram,
    },
    {
      label: 'WhatsApp',
      icon: <MessageCircle size={18} />,
      href: `https://wa.me/${boutique.whatsapp?.replace('+', '')}`,
      show: !!boutique.whatsapp,
    },
    {
      label: 'Visit',
      icon: <MapPin size={18} />,
      href: `#branches`,
      show: true,
    },
  ].filter((a) => a.show);

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="bg-[var(--glass-bg-heavy)] backdrop-blur-xl border-t border-[var(--glass-border)] shadow-[0_-4px_24px_rgba(0,0,0,0.1)]">
        <div className="grid grid-cols-4 py-2">
          {actions.map((action) => (
            <a
              key={action.label}
              href={action.href}
              target={action.href.startsWith('http') ? '_blank' : undefined}
              rel={action.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex flex-col items-center gap-1 py-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-gold)] transition-colors"
            >
              {action.icon}
              <span className="text-[9px] font-sans tracking-wider uppercase">
                {action.label}
              </span>
            </a>
          ))}
        </div>
        {/* Safe area spacer for notched devices */}
        <div className="h-[env(safe-area-inset-bottom)]" />
      </div>
    </motion.div>
  );
}
