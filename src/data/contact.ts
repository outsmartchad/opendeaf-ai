export const OPENDEAF_CONTACT = {
  email: 'support@opendeaf.ai',
  founderEmail: 'vincent@opendeaf.ai',
  whatsappDisplay: '+852 5617 1671',
  whatsappDigits: '85256171671',
  mailto(subject: string, body?: string): string {
    const params = new URLSearchParams({ subject });
    if (body) params.set('body', body);
    return `mailto:support@opendeaf.ai?${params.toString().replace(/\+/g, '%20')}`;
  },
  whatsappUrl(text: string): string {
    return `https://wa.me/85256171671?text=${encodeURIComponent(text)}`;
  },
} as const;
