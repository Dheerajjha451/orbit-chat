import { Aperture, MessageCircle, Send, Orbit } from 'lucide-react';

export const THEMES = [
  { id: 'general', name: 'General', icon: Orbit },
  { id: 'insta', name: 'Insta', icon: Aperture },
  { id: 'whatsapp', name: 'WhatsApp', icon: MessageCircle },
  { id: 'telegram', name: 'Telegram', icon: Send },
] as const;

export type ThemeId = (typeof THEMES)[number]['id'];
