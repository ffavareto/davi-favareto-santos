'use client';

import { usePedirNoZap } from '@/app/hooks/usePedirNoZap';

const IconeZap = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.553 4.117 1.524 5.854L.057 23.215a.75.75 0 0 0 .928.928l5.361-1.467A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.844 0-3.574-.476-5.08-1.313l-.364-.21-3.18.87.87-3.18-.21-.364A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

export function CTA() {
  const pedirNoZap = usePedirNoZap();

  return (
    <section id="contato" className="secao cta-section">
      <div className="container">
        <h2 className="titulo-secao">Ainda com dúvida?</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fale diretamente comigo pelo WhatsApp. Atendimento rápido e pessoal.
        </p>
        <button
          className="btn btn-zap-grande"
          onClick={() => pedirNoZap('Olá, tenho uma dúvida sobre os ovos.')}
        >
          <IconeZap />
          Falar no WhatsApp
        </button>
      </div>
    </section>
  );
}
