import { criarLinkWhatsApp } from '@/app/lib/whatsapp';
import { WhatsAppIcon } from './Icons';

const linkPedido = criarLinkWhatsApp(
  'Olá! Vim pelo site do Galinheiro do Davi e gostaria de consultar disponibilidade e entrega.',
);

export function Header() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="site-header">
        <div className="container nav-container">
          <a className="logo" href="#inicio" aria-label="Galinheiro do Davi — início">
            <strong>Galinheiro do Davi</strong>
            <span>Produção familiar</span>
          </a>

          <nav className="main-nav" aria-label="Navegação principal">
            <ul className="nav-links">
              <li><a href="#cuidado">Nosso cuidado</a></li>
              <li><a href="#opcoes">Opções</a></li>
              <li><a href="#como-pedir">Como pedir</a></li>
            </ul>

            <a
              className="btn btn-header"
              href={linkPedido}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pedir pelo WhatsApp"
            >
              <WhatsAppIcon />
              <span className="nav-cta-long">Pedir pelo WhatsApp</span>
              <span className="nav-cta-short" aria-hidden="true">Pedir</span>
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
