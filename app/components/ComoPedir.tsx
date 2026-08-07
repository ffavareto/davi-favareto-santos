import { criarLinkWhatsApp } from '@/app/lib/whatsapp';
import { ArrowUpRightIcon, MapPinIcon } from './Icons';

const passos = [
  {
    numero: '01',
    titulo: 'Escolha sua opção',
    descricao: 'Pedido avulso, assinatura ou fornecimento para o seu comércio.',
  },
  {
    numero: '02',
    titulo: 'Conte o que precisa',
    descricao: 'Informe a quantidade desejada e a cidade da entrega.',
  },
  {
    numero: '03',
    titulo: 'Combine a entrega',
    descricao: 'Confirmamos disponibilidade, dias e condições diretamente com você.',
  },
] as const;

const linkEntrega = criarLinkWhatsApp(
  'Olá! Gostaria de consultar a disponibilidade e as condições de entrega em Jundiaí ou Louveira.',
);

export function ComoPedir() {
  return (
    <section id="como-pedir" className="section process-section" aria-labelledby="titulo-como-pedir">
      <div className="container">
        <div className="process-grid">
          <div className="process-intro">
            <p className="eyebrow eyebrow-light">
              <span aria-hidden="true" />
              Simples e direto
            </p>
            <h2 id="titulo-como-pedir">Combine tudo pelo WhatsApp.</h2>
            <p>
              Sem formulário e sem complicação. Você fala diretamente com a gente e combina cada detalhe do pedido.
            </p>
          </div>

          <ol className="process-steps">
            {passos.map((passo) => (
              <li key={passo.numero}>
                <span aria-hidden="true">{passo.numero}</span>
                <div>
                  <h3>{passo.titulo}</h3>
                  <p>{passo.descricao}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div id="entregas" className="delivery-card">
          <div className="delivery-icon"><MapPinIcon /></div>
          <div>
            <p className="delivery-label">Área de atendimento</p>
            <h3>Entregas em Jundiaí e Louveira</h3>
            <p>Consulte disponibilidade, dias e condições de entrega pelo WhatsApp.</p>
          </div>
          <a
            className="delivery-link"
            href={linkEntrega}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar entrega
            <ArrowUpRightIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
