import { projects, type Project } from "@/data/projects";
import {
  CONTACT,
  FAQ_ITEMS,
  GENERAL_WHATSAPP_MESSAGE,
  PLANS,
  PRICING_NOTES,
  PROCESS_STEPS,
  SOLUTIONS,
  formatBRL,
  whatsappUrl,
} from "@/data/commercial";
import { ArrowRight, ArrowUpRight, CheckIcon, WhatsAppIcon } from "@/components/Icons";

function getExamples(projectIds: string[]): Project[] {
  return projectIds
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is Project => project !== undefined);
}

export function SolutionsSection() {
  return (
    <section className="section solutions" id="solucoes" aria-labelledby="solutions-title">
      <div className="container">
        <div className="section-head">
          <p className="section-kicker">01 / Soluções</p>
          <h2 className="section-title" id="solutions-title">
            Três formas de organizar o seu negócio.
          </h2>
          <p className="section-lead">
            Comece pelo problema do seu dia a dia. A solução é definida pelo que o seu negócio
            precisa organizar, não por uma lista de recursos prontos.
          </p>
        </div>

        <div className="solution-list">
          {SOLUTIONS.map((solution) => {
            const examples = getExamples(solution.projectIds);

            return (
              <article
                className="solution-row"
                key={solution.id}
                aria-labelledby={`${solution.id}-title`}
              >
                <span className="solution-index" aria-hidden="true">
                  {solution.index}
                </span>

                <div className="solution-copy">
                  <p className="solution-tagline">{solution.tagline}</p>
                  <h3 id={`${solution.id}-title`}>{solution.title}</h3>
                  <p className="solution-problem">{solution.problem}</p>
                  <p className="solution-description">{solution.description}</p>
                  <ul className="solution-benefits">
                    {solution.benefits.map((benefit) => (
                      <li key={benefit}>
                        <CheckIcon />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    className="text-link"
                    href={whatsappUrl(solution.whatsappMessage)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Quero essa solução
                    <ArrowUpRight />
                  </a>
                </div>

                <div className="solution-examples">
                  <p className="solution-examples-label">Exemplos para experimentar</p>
                  <ul>
                    {examples.map((project) => (
                      <li key={project.id}>
                        <a href={project.demoUrl} target="_blank" rel="noreferrer">
                          <span>
                            <strong>{project.name}</strong>
                            <small>{project.segment}</small>
                          </span>
                          <ArrowUpRight />
                        </a>
                      </li>
                    ))}
                  </ul>
                  <a className="text-link text-link-muted" href="#projetos">
                    Explorar todos os projetos
                    <ArrowRight />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PricingSection() {
  return (
    <section className="section pricing" id="precos" aria-labelledby="pricing-title">
      <div className="container">
        <div className="section-head">
          <p className="section-kicker">03 / Preços</p>
          <h2 className="section-title" id="pricing-title">
            Preços para você decidir com clareza.
          </h2>
          <p className="section-lead">
            Compare implantação e mensalidade antes de pedir um orçamento. Sem checkout escondido,
            sem comprar uma solução que você não entenda.
          </p>
        </div>

        <p className="pricing-note">{PRICING_NOTES.intro}</p>

        <div className="plan-grid">
          {PLANS.map((plan) => (
            <article className="plan-card" key={plan.id}>
              <div className="plan-card-top">
                <span>{plan.index}</span>
                <span>Plano inicial</span>
              </div>
              <h3>{plan.name}</h3>
              <p className="plan-description">{plan.description}</p>

              <div className="plan-prices">
                <div>
                  <span>Implantação</span>
                  <strong>
                    {plan.setupFrom ? "A partir de " : ""}
                    {formatBRL(plan.setupPrice)}
                  </strong>
                </div>
                <div>
                  <span>Mensalidade</span>
                  <strong>
                    {plan.monthlyFrom ? "A partir de " : ""}
                    {formatBRL(plan.monthlyPrice)}
                  </strong>
                </div>
              </div>

              <div className="plan-includes">
                <h4>Implantação inclui</h4>
                <ul>
                  {plan.setupIncludes.map((item) => (
                    <li key={item}>
                      <CheckIcon />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="plan-includes">
                <h4>Mensalidade cobre</h4>
                <ul>
                  {plan.monthlyIncludes.map((item) => (
                    <li key={item}>
                      <CheckIcon />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                className="button button-primary plan-button"
                href={whatsappUrl(
                  `Olá, Murilo! Tenho interesse no plano ${plan.name}. Poderia analisar o escopo para o meu negócio?`,
                )}
                target="_blank"
                rel="noreferrer"
              >
                Solicitar este plano
                <ArrowUpRight />
              </a>
            </article>
          ))}
        </div>

        <div className="pricing-notes">
          <article>
            <h3>Suporte e pequenos ajustes</h3>
            <p>{PRICING_NOTES.support}</p>
          </article>
          <article>
            <h3>Serviços adicionais e funcionalidades personalizadas</h3>
            <p>{PRICING_NOTES.custom}</p>
          </article>
          <article>
            <h3>O que não está incluso automaticamente</h3>
            <p>{PRICING_NOTES.exclusions}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section process" id="processo" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head">
          <p className="section-kicker">04 / Como funciona</p>
          <h2 className="section-title" id="process-title">
            Do primeiro contato ao suporte.
          </h2>
          <p className="section-lead">
            Um processo simples, com você participando de cada decisão e escopo combinado antes da
            implantação.
          </p>
        </div>

        <ol className="process-steps">
          {PROCESS_STEPS.map((step) => (
            <li key={step.number}>
              <span className="process-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="process-cta">
          <p>Prefere começar contando o que seu negócio precisa?</p>
          <a
            className="text-link"
            href={whatsappUrl(GENERAL_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noreferrer"
          >
            Falar com Murilo no WhatsApp
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="section-head">
          <p className="section-kicker">05 / Perguntas frequentes</p>
          <h2 className="section-title" id="faq-title">
            Antes de contratar.
          </h2>
          <p className="section-lead">
            As condições são combinadas na proposta. Aqui estão as respostas iniciais para você
            chegar com as perguntas certas.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <span>{item.question}</span>
                <span className="faq-plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="contact" id="contato" aria-labelledby="contact-title">
      <div className="container contact-inner">
        <div className="contact-copy">
          <p className="section-kicker">06 / Contato</p>
          <h2 id="contact-title">Vamos entender o que seu negócio precisa?</h2>
          <p>
            Conte o problema e o que você gostaria de organizar. A mensagem já vai preenchida para
            facilitar a primeira conversa.
          </p>
        </div>
        <div className="contact-actions">
          <a
            className="button button-primary contact-button"
            href={whatsappUrl(GENERAL_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon />
            Solicitar um orçamento pelo WhatsApp
            <ArrowUpRight />
          </a>
          <p className="contact-number">{CONTACT.whatsappDisplay}</p>
          <p className="contact-note">Sem formulário e sem checkout nesta etapa.</p>
        </div>
      </div>
    </section>
  );
}
