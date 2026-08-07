import Image from "next/image";
import { criarLinkWhatsApp } from "@/app/lib/whatsapp";
import { ArrowUpRightIcon } from "./Icons";

type Produto = {
  id: string;
  tag: string;
  titulo: string;
  descricao: string;
  preco: string;
  imagem: string;
  imagemAlt: string;
  mensagem: string;
  buttonText: string;
};

const formatarMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const produtos: Produto[] = [
  {
    id: "avulso",
    tag: "Pedido avulso",
    titulo: "Pente com 30 ovos",
    descricao:
      "Uma opção simples para comprar quando precisar e combinar a entrega pelo WhatsApp.",
    preco: formatarMoeda.format(45),
    imagem: "/images/ovos-pente.webp",
    imagemAlt: "Ovos em uma cesta da produção do Galinheiro do Davi",
    mensagem:
      "Olá! Gostaria de pedir 1 pente com 30 ovos por R$ 45,00. Pode me informar a disponibilidade e as condições de entrega?",
    buttonText: "Pedir 1 pente",
  },
  {
    id: "assinatura",
    tag: "Semanal ou quinzenal",
    titulo: "Assinatura de ovos",
    descricao:
      "Escolha receber toda semana ou a cada 15 dias, conforme a rotina da sua casa.",
    preco: "Consulte as condições",
    imagem: "/images/ovos-assinatura.webp",
    imagemAlt: "Cesta de ovos sobre uma mesa de madeira",
    mensagem:
      "Olá! Tenho interesse na assinatura de ovos. Pode me explicar as opções semanal e quinzenal?",
    buttonText: "Quero assinar",
  },
  {
    id: "comercio",
    tag: "Sob consulta",
    titulo: "Atacado para comércios",
    descricao:
      "Para padarias, restaurantes, mercados e outros negócios. Quantidade e frequência combinadas.",
    preco: "Solicite uma cotação",
    imagem: "/images/ovos-comercio.webp",
    imagemAlt: "Pentes de ovos preparados para fornecimento a comércios",
    mensagem:
      "Olá! Tenho um comércio e gostaria de solicitar uma cotação para compra de ovos em quantidade.",
    buttonText: "Cotar para meu comércio",
  },
];

export function Produtos() {
  return (
    <section
      id="opcoes"
      className="section products-section"
      aria-labelledby="titulo-opcoes"
    >
      <div className="container">
        <div className="section-heading section-heading-center">
          <p className="eyebrow">
            <span aria-hidden="true" />
            Para casa ou comércio
          </p>
          <h2 id="titulo-opcoes">Escolha a melhor opção para você.</h2>
          <p>
            Compre quando precisar, receba com frequência ou solicite uma
            cotação para o seu negócio.
          </p>
        </div>

        <div className="products-grid">
          {produtos.map((produto) => (
            <article
              key={produto.id}
              className={`product-card product-${produto.id}`}
            >
              <div className="product-image-wrap">
                <Image
                  src={produto.imagem}
                  alt={produto.imagemAlt}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1020px) 50vw, 33vw"
                  className="product-image"
                />
              </div>
              <div className="product-content">
                <p className="product-tag">{produto.tag}</p>
                <h3>{produto.titulo}</h3>
                <p className="product-description">{produto.descricao}</p>
                <p className="product-price">{produto.preco}</p>
                <a
                  className="product-link"
                  href={criarLinkWhatsApp(produto.mensagem)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {produto.buttonText}
                  <ArrowUpRightIcon />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
