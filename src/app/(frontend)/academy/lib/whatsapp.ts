const NUMBER = '917907551261';

/** A WhatsApp chat link with a message ready to send. Same format on every academy page. */
export const whatsapp = (text: string) =>
  `https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}`;
