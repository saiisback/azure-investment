import Image from "next/image";
import InvestmentExplorer from "./components/investment-explorer";
import SiteHeader from "./components/site-header";
import {
  pillars,
  proofPoints,
  sectors,
  type Pillar,
} from "./investment-content";

function PillarIcon({ name }: { name: Pillar["icon"] }) {
  if (name === "compass") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="m15 9-2 4-4 2 2-4 4-2Z" />
      </svg>
    );
  }

  if (name === "layers") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 4 8 4-8 4-8-4 8-4Z" />
        <path d="m4 12 8 4 8-4M4 16l8 4 8-4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 15h18M5 12h14M8 9h8M12 4v3" />
      <circle cx="12" cy="15" r="1" />
    </svg>
  );
}

export default function Home() {
  return (
    <main id="top" className="outer-canvas">
      <div className="outer-brand" aria-hidden="true">
        <Image src="/logo.png" alt="" width={1920} height={819} priority />
      </div>

      <div className="site-frame">
        <section className="hero" aria-labelledby="hero-title">
          <Image
            className="hero__image"
            src="/images/azure-hero.png"
            alt="Investment leader overlooking a contemporary coastal business district"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 90vw"
          />
          <div className="hero__shade" aria-hidden="true" />
          <SiteHeader />

          <div className="hero__copy">
            <p className="eyebrow">Azure Waves Investments LLC</p>
            <h1 id="hero-title">
              Building Value
              <span>Across Every Horizon</span>
            </h1>
            <p>
              Disciplined capital. Diversified perspective. Enduring ambition.
            </p>
            <a className="text-link text-link--light" href="#investments">
              Explore our approach <span aria-hidden="true">↗</span>
            </a>
          </div>

          <a className="scroll-cue" href="#investments">
            <span aria-hidden="true">↓</span>
            Scroll to discover
          </a>
        </section>

        <section
          id="investments"
          className="investment-section"
          aria-labelledby="investment-title"
        >
          <header className="section-heading">
            <p className="eyebrow">Where we invest</p>
            <h2 id="investment-title">
              A considered range of <em>investment strategies</em>
            </h2>
          </header>

          <InvestmentExplorer />

          <div className="pillars">
            {pillars.map((pillar) => (
              <article className="pillar" key={pillar.title}>
                <PillarIcon name={pillar.icon} />
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="about"
          className="story-section"
          aria-labelledby="story-title"
        >
          <header className="story-heading">
            <p className="brand-kicker">
              <span aria-hidden="true" /> Azure Waves Investments
            </p>
            <h2 id="story-title">
              Investing with conviction,
              <em>today and for generations.</em>
            </h2>
          </header>

          <div className="story-grid">
            <div className="proof-grid">
              {proofPoints.map((point, index) => (
                <article
                  key={point.title}
                  className={`proof proof--${index + 1}`}
                >
                  <strong>{point.value}</strong>
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </article>
              ))}
            </div>

            <div id="insights" className="story-media">
              <div className="story-media__main">
                <Image
                  src="/images/azure-story-main.png"
                  alt="Investment professionals reviewing an architectural model"
                  fill
                  sizes="(max-width: 760px) 78vw, 48vw"
                />
              </div>
              <div className="story-media__detail">
                <Image
                  src="/images/azure-story-detail.png"
                  alt="Sunlit contemporary architecture beside coastal landscaping"
                  fill
                  sizes="(max-width: 760px) 22vw, 14vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="approach"
          className="sector-strip"
          aria-labelledby="sector-title"
        >
          <p id="sector-title">A connected view across markets</p>
          <div>
            {sectors.map((sector) => (
              <span key={sector}>{sector}</span>
            ))}
          </div>
        </section>

        <footer id="contact" className="site-footer">
          <div className="site-footer__top">
            <div>
              <p className="eyebrow">Start a conversation</p>
              <h2>Opportunity begins with perspective.</h2>
            </div>
            <a
              className="button button--light"
              href="mailto:info@azurewavesinvestments.com"
            >
              Contact Azure Waves
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="site-footer__bottom">
            <Image
              src="/logo.png"
              alt="Azure Waves Investments LLC"
              width={1920}
              height={819}
            />
            <p>
              © 2026 Azure Waves Investments LLC. Investments involve risk
              and may lose value.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
