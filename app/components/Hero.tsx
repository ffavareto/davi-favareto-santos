'use client';

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />

      <div className="container hero-content">
        <h1>Do galinheiro<br />pra sua mesa.</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Ovos caipiras colhidos com cuidado, direto do sítio para a sua família.
        </p>
        <button
          className="btn btn-secundario"
          onClick={() => {
            document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Ver opções
        </button>
      </div>
    </section>
  );
}
