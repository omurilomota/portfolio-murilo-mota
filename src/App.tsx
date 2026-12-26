import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import {
  ContactSection,
  FaqSection,
  PricingSection,
  ProcessSection,
  SolutionsSection,
} from "@/components/CommercialSections";
import { ArrowRight, ArrowUpRight, WhatsAppIcon } from "@/components/Icons";
import { projects, SEGMENTS, type Project } from "@/data/projects";
import { CONTACT, GENERAL_WHATSAPP_MESSAGE, whatsappUrl } from "@/data/commercial";
import {
  countBySegment,
  filterProjects,
  pluralizeProjects,
  type SegmentFilter,
} from "@/lib/filter";

const FILTERS: SegmentFilter[] = ["Todos", ...SEGMENTS];
const HERO_PROJECT_IDS = ["pao-na-chapa", "autovia-veiculos", "smc-hair-studio"];
const heroProjects = HERO_PROJECT_IDS.map((id) =>
  projects.find((project) => project.id === id),
).filter((project): project is Project => project !== undefined);

export default function App() {
  const [query, setQuery] = useState("");
  const [segment, setSegment] = useState<SegmentFilter>("Todos");

  const filtered = useMemo(
    () => filterProjects(projects, { query, segment }),
    [query, segment],
  );

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Murilo Mota, início">
            <span className="brand-mark" aria-hidden="true">
              MM
            </span>
            <span className="brand-text">
              <strong>Murilo Mota</strong>
              <small>soluções digitais</small>
            </span>
          </a>

          <nav className="site-nav" aria-label="Navegação principal">
            <a href="#solucoes">Soluções</a>
            <a href="#projetos">Demonstrações</a>
            <a href="#precos">Preços</a>
            <a href="#processo">Como funciona</a>
          </nav>

          <a
            className="header-cta"
            href={whatsappUrl(GENERAL_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            aria-label="Falar com Murilo Mota no WhatsApp"
          >
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </a>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-place">
                <span className="hero-place-dot" aria-hidden="true" />
                {CONTACT.location}
              </p>
              <h1 className="hero-title" id="hero-title">
                Seu negócio merece uma <em>presença digital</em> que trabalha por você.
              </h1>
              <p className="hero-lead">
                Desenvolvemos <strong>sites, catálogos digitais e sistemas</strong> para pequenos
                negócios da Nova Alta Paulista. A presença digital apresenta o que seu negócio faz e organiza o que
                precisa acontecer depois do primeiro contato.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#solucoes">
                  Conhecer nossas soluções
                  <ArrowRight />
                </a>
                <a
                  className="button button-whatsapp"
                  href={whatsappUrl(GENERAL_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon />
                  Solicitar um orçamento pelo WhatsApp
                </a>
              </div>
              <div className="hero-meta" role="group" aria-label="Resumo do site">
                <span>
                  <strong>{projects.length}</strong> projetos para experimentar
                </span>
                <span>
                  <strong>Preços iniciais</strong> visíveis desde o início
                </span>
              </div>
            </div>

            <div className="hero-showcase">
              <div className="showcase-heading">
                <span>Exemplos para experimentar</span>
                <span>{projects.length} projetos</span>
              </div>
              <div className="showcase-grid">
                {heroProjects.map((project, index) => (
                  <a
                    className={`hero-shot hero-shot-${index + 1}`}
                    key={project.id}
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Experimentar a demonstração ${project.name}`}
                  >
                    <img
                      src={project.image}
                      alt={`Captura da tela inicial da demonstração ${project.name}`}
                      loading={index === 0 ? "eager" : "lazy"}
                      fetchPriority={index === 0 ? "high" : "auto"}
                      decoding="async"
                      width="960"
                      height="600"
                    />
                    <span className="hero-shot-caption">
                      <strong>{project.name}</strong>
                      <small>{project.segment}</small>
                    </span>
                  </a>
                ))}
              </div>
              <p className="showcase-note">Capturas reais dos projetos · dados fictícios</p>
            </div>
          </div>
        </section>

        <SolutionsSection />

        <section className="section demos" id="projetos" aria-labelledby="projects-title">
          <div className="container">
            <div className="section-head section-head-wide">
              <div>
                <p className="section-kicker">02 / Demonstrações</p>
                <h2 className="section-title" id="projects-title">
                  Veja como cada solução funciona.
                </h2>
              </div>
              <p className="section-lead">
                Filtre por segmento, busque um problema ou abra um projeto para testar o fluxo como
                cliente. As capturas mostram o ponto de partida de cada demonstração.
              </p>
            </div>

            <div className="demo-notice" role="note">
              <strong>Estes são projetos demonstrativos, não clientes em produção.</strong>
              <p>
                Contatos, documentos, produtos, preços e dados de clientes são fictícios ou de
                referência. Alguns envios são simulados ou ficam apenas no navegador; cada card traz
                uma nota quando necessário.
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
                  placeholder="Nome, problema, segmento ou tecnologia"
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

        <PricingSection />
        <ProcessSection />
        <FaqSection />
        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <p className="footer-brand">Murilo Mota</p>
            <p className="footer-copy">
              Sites, catálogos e sistemas para organizar a presença digital e a operação de pequenos
              negócios.
            </p>
          </div>
          <div>
            <p className="footer-label">Navegue</p>
            <div className="footer-links">
              <a href="#solucoes">Soluções</a>
              <a href="#projetos">Demonstrações</a>
              <a href="#precos">Preços</a>
              <a href="#faq">Perguntas frequentes</a>
            </div>
          </div>
          <div>
            <p className="footer-label">Aviso</p>
            <p className="footer-copy">
              Os projetos são exemplos com dados fictícios ou de referência. Nenhum deles deve ser tratado como
              sistema em produção sem revisar autenticação, permissões, backups e LGPD.
            </p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Murilo Mota</span>
          <a href={CONTACT.githubUrl} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight />
          </a>
          <a
            href={whatsappUrl(GENERAL_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            aria-label="Falar com Murilo Mota no WhatsApp"
            className="footer-credit"
          >
            WhatsApp · {CONTACT.whatsappDisplay}
          </a>
        </div>
      </footer>
    </div>
  );
}
