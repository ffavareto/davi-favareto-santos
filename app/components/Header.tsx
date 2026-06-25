'use client';

import { usePedirNoZap } from '@/app/hooks/usePedirNoZap';

export function Header() {
  const pedirNoZap = usePedirNoZap();

  return (
    <header>
      <div className="container nav-container">
        <div className="logo">
          Galinheiro do Davi
          <span>direto do produtor</span>
        </div>
        <nav>
          <ul className="nav-links">
            <li><a href="#diferenciais">Qualidade</a></li>
            <li><a href="#produtos">Comprar</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
          <button
            className="btn btn-primario nav-btn-zap"
            onClick={() => pedirNoZap('Olá, vim pelo site e quero pedir ovos!')}
          >
            Pedir no WhatsApp
          </button>
        </nav>
      </div>
    </header>
  );
}
