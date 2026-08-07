import Image from 'next/image';
import { criarLinkWhatsApp } from '@/app/lib/whatsapp';
import { ArrowUpRightIcon, WhatsAppIcon } from './Icons';

const imagemHero = '/images/galinheiro-hero.webp';
const linkPedido = criarLinkWhatsApp(
  'Olá! Vim pelo site do Galinheiro do Davi e gostaria de consultar disponibilidade e entrega.',
);

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="titulo-principal">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span aria-hidden="true" />
            Jundiaí e Louveira
          </p>
          <h1 id="titulo-principal">
            Produção familiar <span>perto de você.</span>
          </h1>
          <p className="hero-description">
            Ovos recolhidos diariamente, com entrega própria em Jundiaí e Louveira.
            Escolha entre pedido avulso, assinatura ou fornecimento para o seu negócio.
          </p>

          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={linkPedido}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Fazer um pedido
            </a>
            <a className="btn btn-secondary" href="#opcoes">
              Ver opções
              <ArrowUpRightIcon />
            </a>
          </div>

          <p className="hero-note">
            <span aria-hidden="true" />
            Disponibilidade e entrega combinadas pelo WhatsApp.
          </p>
        </div>

        <div className="hero-visual">
          <div className="hero-image-wrap">
            <Image
              src={imagemHero}
              alt="Galinhas na produção familiar do Galinheiro do Davi"
              fill
              priority
              sizes="(max-width: 860px) 100vw, 52vw"
              className="hero-image"
            />
          </div>
          <div className="hero-stamp">
            <span>Recolhidos</span>
            <strong>todos os dias</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
