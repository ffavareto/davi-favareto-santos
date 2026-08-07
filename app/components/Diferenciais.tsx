const diferenciais = [
  {
    numero: '01',
    titulo: 'Recolhidos diariamente',
    descricao: 'Os ovos são recolhidos todos os dias como parte da rotina da nossa produção.',
  },
  {
    numero: '02',
    titulo: 'Produção familiar',
    descricao: 'Atendimento direto e próximo para a sua casa ou para o seu negócio.',
  },
  {
    numero: '03',
    titulo: 'Entrega própria',
    descricao: 'Combinamos disponibilidade e entrega em Jundiaí e Louveira pelo WhatsApp.',
  },
] as const;

export function Diferenciais() {
  return (
    <section id="cuidado" className="section care-section" aria-labelledby="titulo-cuidado">
      <div className="container">
        <div className="section-heading section-heading-split">
          <div>
            <p className="eyebrow">
              <span aria-hidden="true" />
              Nosso jeito de trabalhar
            </p>
            <h2 id="titulo-cuidado">Cuidado próximo, todos os dias.</h2>
          </div>
          <p>
            Uma produção familiar, com recolhimento diário e entrega feita por quem está perto.
          </p>
        </div>

        <div className="care-grid">
          {diferenciais.map((diferencial) => (
            <article key={diferencial.numero} className="care-item">
              <span className="care-number" aria-hidden="true">{diferencial.numero}</span>
              <h3>{diferencial.titulo}</h3>
              <p>{diferencial.descricao}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
