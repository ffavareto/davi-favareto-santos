import { criarLinkWhatsApp } from '@/app/lib/whatsapp';
import { WhatsAppIcon } from './Icons';

const linkContato = criarLinkWhatsApp(
  'Olá! Vim pelo site do Galinheiro do Davi e gostaria de consultar disponibilidade e entrega.',
);

export function CTA() {
  return (
    <section id="contato" className="section cta-section" aria-labelledby="titulo-contato">
      <div className="container">
        <div className="cta-card">
          <div>
            <p className="eyebrow">
              <span aria-hidden="true" />
              Fale direto com a gente
            </p>
            <h2 id="titulo-contato">Quer fazer seu pedido?</h2>
            <p>
              Consulte a disponibilidade, combine a entrega ou peça uma cotação para o seu comércio.
            </p>
          </div>
          <a
            className="btn btn-primary btn-large"
            href={linkContato}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Chamar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
