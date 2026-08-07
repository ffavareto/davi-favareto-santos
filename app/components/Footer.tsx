export function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="logo logo-footer" href="#inicio" aria-label="Galinheiro do Davi — início">
            <strong>Galinheiro do Davi</strong>
            <span>Produção familiar</span>
          </a>
          <p>Atendimento e entrega combinada em Jundiaí e Louveira, SP.</p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <a href="#cuidado">Nosso cuidado</a>
          <a href="#opcoes">Opções</a>
          <a href="#como-pedir">Como pedir</a>
        </nav>

        <p className="footer-copy">&copy; {anoAtual} Galinheiro do Davi.</p>
      </div>
    </footer>
  );
}
