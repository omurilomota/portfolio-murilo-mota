import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { projects, SEGMENTS } from "@/data/projects";
import {
  countBySegment,
  filterProjects,
  pluralizeProjects,
  type SegmentFilter,
} from "@/lib/filter";

const FILTERS: SegmentFilter[] = ["Todos", ...SEGMENTS];

export default function App() {
  const [query, setQuery] = useState("");
  const [segment, setSegment] = useState<SegmentFilter>("Todos");

  const filtered = useMemo(
    () => filterProjects(projects, { query, segment }),
    [query, segment],
  );

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#projetos">
        Pular para os projetos
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Murilo Mota, início">
            <span className="brand-mark" aria-hidden="true">
              MM
            </span>
            <span className="brand-text">
              <strong>Murilo Mota</strong>
              <small>portfólio · 2026</small>
            </span>
          </a>

          <nav className="site-nav" aria-label="Navegação principal">
            <a href="#projetos">Projetos</a>
            <a href="#processo">Como trabalho</a>
            <a href="https://github.com/omurilomota" target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-place">Junqueirópolis · Nova Alta Paulista</p>
              <h1 className="hero-title" id="hero-title">
                Seu cliente pede.
                <br />
                <em>Você recebe pronto.</em>
              </h1>
              <p className="hero-lead">
                Sites para pequenos negócios onde o pedido, a reserva e o orçamento chegam
                organizados no seu WhatsApp — <strong>em dois toques, sem cadastro para o cliente</strong>.
                Não admire o portfólio: abra uma demonstração e tente pedir como se fosse cliente.
              </p>
              <div className="hero-actions">
                <a
                  className="button button-primary"
                  href="https://wa.me/5518998133524?text=Ol%C3%A1%20Murilo!%20Vi%20seu%20portf%C3%B3lio%20e%20quero%20saber%20como%20funciona%20um%20site%20para%20o%20meu%20neg%C3%B3cio."
                  target="_blank"
                  rel="noreferrer"
                >
                  Quero um site assim
                </a>
                <a className="button button-ghost" href="#projetos">
                  Testar as demonstrações
                </a>
              </div>
              <p className="hero-proof">
                Na prática: negociar um carro em <strong>1 toque</strong> (Autovia) · pedir pão
                quente no caminho (Pão na Chapa) · agendar o corte sem telefonema (SMC Hair).
              </p>
            </div>

            <div className="hero-collage" aria-label="Telas reais das demonstrações">
              <a
                className="collage-card collage-main"
                href="https://pao-na-chapa.vercel.app"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="/screens/pao-na-chapa.jpg"
                  alt="Loja da Padaria Pão na Chapa aberta na tela inicial"
                />
                <span>Padaria — pedir em 2 toques</span>
              </a>
              <a
                className="collage-card collage-second"
                href="https://autovia-veiculos.vercel.app"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="/screens/autovia-veiculos.jpg"
                  alt="Vitrine de veículos da Autovia com estoque e financiamento"
                />
                <span>Veículos — negociar em 1 toque</span>
              </a>
              <a
                className="collage-card collage-third"
                href="https://smc-hair-studio.vercel.app"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="/screens/smc-hair-studio.jpg"
                  alt="Site da SMC Hair Studio com botão de agendamento"
                />
                <span>Barbearia — agendar sem telefonema</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="projetos" aria-labelledby="projects-title">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title" id="projects-title">
                Teste como cliente, não como quem admira portfólio.
              </h2>
              <p className="section-lead">
                Abra uma demonstração e tente <strong>pedir, agendar ou orçar</strong> de verdade.
                Se o caminho travar em mais de dois ou três toques, ele não serve — e eu quero saber onde travou.
                São vinte e três demonstrações públicas, com dados fictícios.
              </p>
            </div>

            <div className="filter-bar">
              <div className="search-field">
                <label htmlFor="busca">Buscar projeto</label>
                <input
                  id="busca"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Nome, segmento ou tecnologia"
                  autoComplete="off"
                />
              </div>

              <div className="segment-list" role="group" aria-label="Filtrar por segmento">
                {FILTERS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="segment-button"
                    aria-pressed={segment === item}
                    onClick={() => setSegment(item)}
                  >
                    {item}
                    <span aria-hidden="true">{countBySegment(projects, item)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="results-line" aria-live="polite">
              <span>{pluralizeProjects(filtered.length)}</span>
              {query ? (
                <button type="button" className="clear-button" onClick={() => setQuery("")}>
                  Limpar busca
                </button>
              ) : null}
            </div>

            {filtered.length > 0 ? (
              <div className="project-grid">
                {filtered.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>Nenhum projeto encontrado para essa combinação.</p>
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => {
                    setQuery("");
                    setSegment("Todos");
                  }}
                >
                  Ver todos os projetos
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="section process" id="processo" aria-labelledby="process-title">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title" id="process-title">
                Como eu trabalho, sem rodeio.
              </h2>
            </div>

            <div className="process-prose">
              <p>
                <strong>Primeiro, o gargalo.</strong> Como o seu cliente encontra você hoje? O pedido
                chega onde — no caderno, na memória, no telefone de todo mundo? Onde a operação
                engasga: fila, telefonema, retrabalho? Sem entender isso, não monto proposta.
              </p>
              <p>
                <strong>Depois, você testa uma demonstração clicável</strong> com a cara do seu tipo de
                negócio, executando a ação principal até o fim: pedir em dois toques, agendar um
                horário, pedir um orçamento com medida. Aí abrimos o painel e você vê o outro lado —
                o pedido chegando organizado.
              </p>
              <p>
                <strong>Implantar é trocar o fictício pelo real:</strong> nome, cardápio, fotos e
                WhatsApp verdadeiros, domínio configurado, quem atualiza treinado e o primeiro ciclo
                acompanhado. Demonstração pública usa dados inventados de propósito; no seu site, só entra dado seu.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <p className="footer-brand">Murilo Mota</p>
            <p className="footer-copy">
              Sites e sistemas que organizam a venda, o atendimento e a operação de pequenos
              negócios.
            </p>
          </div>
          <div>
            <p className="footer-label">Código</p>
            <a href="https://github.com/omurilomota" target="_blank" rel="noreferrer">
              github.com/omurilomota
            </a>
          </div>
          <div>
            <p className="footer-label">Aviso</p>
            <p className="footer-copy">
              Todas as demonstrações usam contatos e dados fictícios. Nenhum pedido,
              mensagem ou formulário é enviado a um canal real.
            </p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Murilo Mota</span>
          <span>React 19 · Vite 7 · Tailwind CSS 4</span>
          <a
            href="https://wa.me/5518998133524"
            target="_blank"
            rel="noreferrer"
            aria-label="Falar com Murilo Mota no WhatsApp"
            className="footer-credit"
          >
            Desenvolvido por Murilo Mota · 55 (18) 99813-3524
          </a>
        </div>
      </footer>
    </div>
  );
}
