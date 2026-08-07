import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Diferenciais } from './components/Diferenciais';
import { Produtos } from './components/Produtos';
import { ComoPedir } from './components/ComoPedir';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Diferenciais />
        <Produtos />
        <ComoPedir />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
