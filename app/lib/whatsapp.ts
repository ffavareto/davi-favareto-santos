const NUMERO_WHATSAPP = '5511956506867';

export function criarLinkWhatsApp(mensagem: string) {
  return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
}
