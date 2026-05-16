import {
  contact,
  differentiators,
  faqItems,
  footerLinks,
  highlights,
  processSteps,
  serviceBands,
  socialLinks,
} from "./content";

const socialIcons = {
  whatsapp: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19.05 4.94A9.9 9.9 0 0 0 12 2a10 10 0 0 0-8.66 15l-1.34 5 5.13-1.3A10 10 0 1 0 19.05 4.94Zm-7.05 15.38a8.3 8.3 0 0 1-4.23-1.16l-.3-.18-3.04.77.81-2.96-.2-.31A8.32 8.32 0 1 1 12 20.32Zm4.56-6.16c-.25-.13-1.48-.73-1.71-.81s-.4-.13-.57.13-.65.8-.8.96-.28.17-.52.04a6.72 6.72 0 0 1-1.98-1.22 7.48 7.48 0 0 1-1.37-1.7c-.14-.25-.02-.38.1-.51.11-.11.25-.28.37-.42.12-.15.16-.25.24-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.88-.2-.48-.41-.41-.57-.42h-.48c-.17 0-.45.06-.68.32-.23.25-.9.88-.9 2.15s.92 2.5 1.04 2.67c.13.17 1.8 2.74 4.36 3.84.61.26 1.09.42 1.46.53.61.19 1.16.16 1.6.1.49-.08 1.48-.6 1.69-1.18.21-.58.21-1.08.15-1.18-.05-.1-.22-.16-.47-.29Z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 1.8A3.7 3.7 0 0 0 3.8 7.5v9a3.7 3.7 0 0 0 3.7 3.7h9a3.7 3.7 0 0 0 3.7-3.7v-9a3.7 3.7 0 0 0-3.7-3.7h-9Zm9.45 1.35a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 6.85A5.15 5.15 0 1 1 6.85 12 5.16 5.16 0 0 1 12 6.85Zm0 1.8A3.35 3.35 0 1 0 15.35 12 3.36 3.36 0 0 0 12 8.65Z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.98 3.5A1.48 1.48 0 1 1 3.5 4.98 1.48 1.48 0 0 1 4.98 3.5ZM3.7 8.3h2.56V20.5H3.7Zm4.2 0h2.46v1.67h.03a2.7 2.7 0 0 1 2.43-1.34c2.6 0 3.08 1.71 3.08 3.94v7.93h-2.56v-7.03c0-1.68-.03-3.84-2.34-3.84-2.34 0-2.7 1.83-2.7 3.72v7.15H7.9Z" />
    </svg>
  ),
} as const;

function App() {
  const phoneHref = contact.phone.replace(/\D/g, "");
  const territoryImage = `${import.meta.env.BASE_URL}assets/rio-grande-terreno.jpg`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Lamim Soluções Ambientais",
    description:
      "Consultoria com foco em licenciamento ambiental, inteligência territorial, regularização e documentação técnica.",
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Rio Grande do Sul",
      },
      {
        "@type": "Country",
        name: "Brasil",
      },
    ],
    image: territoryImage,
    knowsAbout: [
      "Licenciamento ambiental",
      "Georreferenciamento",
      "Regularização territorial",
      "Due diligence ambiental",
      "Memoriais descritivos",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="page-shell">
        <header className="site-header">
          <a className="brand-mark" href="#top" aria-label="Lamim Soluções Ambientais">
            <span className="brand-mark__symbol">LSA</span>
            <span className="brand-mark__text">
              <strong>Lamim Soluções Ambientais</strong>
            </span>
          </a>
          <nav className="site-nav" aria-label="Navegação principal">
            <a href="#sobre">Sobre</a>
            <a href="#atuacao">Áreas de atuação</a>
            <a href="#conteudos">Conteúdos</a>
            <a href="#contato">Contato</a>
            <a className="nav-cta" href="#contato">
              Solicitar diagnóstico
            </a>
          </nav>
        </header>

        <main id="top">
          <section className="hero section-frame">
            <div className="hero__copy fade-enter">
              <p className="eyebrow">Consultoria ambiental e inteligência territorial</p>
              <h1>
                Licenciamento, georreferenciamento e estratégia territorial para decisões que
                precisam avançar.
              </h1>
              <p className="hero__lede">
                A Lamim Soluções Ambientais organiza a complexidade técnica para que áreas,
                ativos e projetos ganhem leitura clara de viabilidade, risco e próximo passo.
              </p>
              <div className="hero__actions">
                <a className="button button--primary" href="#contato">
                  Falar sobre um projeto
                </a>
                <a className="button button--ghost" href="#atuacao">
                  Ver áreas de atuação
                </a>
              </div>
            </div>

            <div className="hero__panel fade-enter fade-enter--delayed">
              <div className="hero__signal">
                <span>Base técnica</span>
                <p>
                  Memorial descritivo, leitura locacional e comunicação executiva no mesmo
                  fluxo.
                </p>
              </div>
              <figure className="hero__figure">
                <img
                  src={territoryImage}
                  alt="Área destacada em vermelho sobre imagem aérea de terreno em Rio Grande, RS"
                />
                <figcaption>
                  Exemplo real de leitura territorial disponível no acervo do projeto.
                </figcaption>
              </figure>
            </div>
          </section>

          <section className="ticker" id="sobre">
            <div className="ticker__track">
              <div className="ticker__group">
                {highlights.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="ticker__group" aria-hidden="true">
                {highlights.map((item) => (
                  <span key={`${item}-duplicate`}>{item}</span>
                ))}
              </div>
              <div className="ticker__group" aria-hidden="true">
                {highlights.map((item) => (
                  <span key={`${item}-triplicate`}>{item}</span>
                ))}
              </div>
            </div>
          </section>

          <section className="intro-grid section-frame">
            <div className="intro-grid__headline">
              <p className="eyebrow">Posicionamento</p>
              <h2>Rigor técnico com uma presença institucional menos genérica e mais confiável.</h2>
            </div>
            <div className="intro-grid__body">
              <p>
                O mercado ambiental costuma parecer ou burocrático demais, ou publicitário
                demais. A proposta desta landing page é ocupar outro lugar: firmeza técnica,
                clareza comercial e leitura territorial como prova concreta de capacidade.
              </p>
              <p>
                O resultado é uma experiência em português, pensada para decisores que precisam
                entender rápido o que está em jogo, sem abrir mão de profundidade quando o caso
                exige.
              </p>
            </div>
          </section>

          <section className="services" id="atuacao">
            {serviceBands.map((service) => (
              <article className="service-band section-frame" key={service.id}>
                <div className="service-band__index">{service.index}</div>
                <div className="service-band__main">
                  <p className="eyebrow">Áreas de atuação</p>
                  <h2>{service.title}</h2>
                  <p>{service.body}</p>
                </div>
                <ul className="service-band__list">
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section className="territory section-frame" id="territorio">
            <div className="territory__copy">
              <p className="eyebrow">Leitura territorial</p>
              <h2>
                Quando o mapa, o memorial e o contexto conversam, a decisão deixa de ser um
                salto no escuro.
              </h2>
              <p>
                A composição abaixo usa um ativo real disponível no repositório para mostrar o
                tipo de material que fortalece estudos, regularizações e análises de viabilidade.
              </p>
              <dl className="territory__facts">
                <div>
                  <dt>Local</dt>
                  <dd>Rio Grande, RS</dd>
                </div>
                <div>
                  <dt>Área</dt>
                  <dd>502.289,018 m²</dd>
                </div>
                <div>
                  <dt>Acesso</dt>
                  <dd>BR-392, km 24</dd>
                </div>
                <div>
                  <dt>Base</dt>
                  <dd>Memorial georreferenciado</dd>
                </div>
              </dl>
            </div>
            <figure className="territory__visual">
              <img
                src={territoryImage}
                alt="Imagem aérea de área técnica em Rio Grande, RS, com perímetro destacado"
              />
            </figure>
          </section>

          <section className="process" id="processo">
            <div className="section-frame process__heading">
              <p className="eyebrow">Como conduzimos</p>
              <h2>
                Uma página institucional funciona melhor quando já revela como o trabalho é
                pensado.
              </h2>
            </div>
            <div className="process__grid section-frame">
              {processSteps.map((item, index) => (
                <article className="process__card" key={item.step}>
                  <span>{`0${index + 1}`}</span>
                  <h3>{item.step}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="differentials section-frame">
            <div className="differentials__lead">
              <p className="eyebrow">Diferenciais</p>
              <h2>
                O site já posiciona a Lamim como parceira de decisão, não só como fornecedora de
                documento.
              </h2>
            </div>
            <div className="differentials__stack">
              {differentiators.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="faq section-frame" id="conteudos">
            <div className="faq__heading">
              <p className="eyebrow">Perguntas frequentes</p>
              <h2>FAQ pensado para SEO, clareza comercial e redução de atrito na primeira conversa.</h2>
            </div>
            <div className="faq__items">
              {faqItems.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="contact section-frame" id="contato">
            <div className="contact__copy">
              <p className="eyebrow">Próximo passo</p>
              <h2>Use este bloco como ponto de entrada para projetos, ativos e diagnósticos iniciais.</h2>
              <p>
                Os dados abaixo estão como placeholder controlado. Substitua por e-mail, número
                comercial e política de privacidade finais antes da publicação.
              </p>
            </div>
            <div className="contact__card">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={`tel:${phoneHref}`}>{contact.phone}</a>
              <a href={`https://wa.me/${contact.whatsapp}`}>WhatsApp comercial</a>
              <p>{contact.city}</p>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="site-footer__inner section-frame">
            <div className="site-footer__brand">
              <span className="site-footer__mark" aria-hidden="true">
                LSA
              </span>
              <strong>Lamim Soluções Ambientais</strong>
              <p>Estratégia territorial, licenciamento e documentação técnica em português.</p>
            </div>
            <nav className="site-footer__nav" aria-label="Navegação complementar">
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="site-footer__social" aria-label="Redes sociais">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  {socialIcons[link.icon as keyof typeof socialIcons]}
                </a>
              ))}
            </div>
            <p className="site-footer__note">
              Atualize domínio, contato, política de privacidade e provas sociais antes do
              go-live.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
