import { createFileRoute, Link } from "@tanstack/react-router";
import logoAsset from "@/assets/logo.png.asset.json";
import { BUSINESS, SERVICES, localBusinessJsonLd } from "@/lib/site-data";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Our Services — First Choice QL&CC | West Park, FL" },
      {
        name: "description",
        content:
          "Full-service auto care in West Park, FL. Oil changes, tires, brakes, A/C, suspension, batteries, and more. Honest work from a family-oriented shop. Call 754-260-5807.",
      },
      { property: "og:title", content: "Our Services — First Choice QL&CC" },
      {
        property: "og:description",
        content:
          "Oil changes, tires, brakes, A/C, suspension, and more in West Park, FL.",
      },
      { property: "og:url", content: "/services" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessJsonLd()),
      },
    ],
  }),
  component: ServicesIndexPage,
});

function SimpleNav() {
  return (
    <>
      <nav className="fc-navbar fc-navbar-simple">
        <div className="fc-nav-container">
          <Link to="/" className="fc-logo-link fc-logo-link-simple">
            <img src={logoAsset.url} alt="First Choice Logo" className="fc-logo-img" />
          </Link>
          <a href={BUSINESS.phoneHref} className="fc-phone-cta">{BUSINESS.phone}</a>
        </div>
      </nav>
      <div className="fc-navbar-spacer" />
    </>
  );
}

function SimpleFooter() {
  return (
    <footer className="fc-footer">
      <div className="fc-footer-content">
        <div className="fc-footer-section">
          <h4>First Choice QL&amp;CC</h4>
          <p>Quick Lube &amp; Car Care</p>
        </div>
        <div className="fc-footer-section">
          <h4>Contact</h4>
          <p><a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></p>
          <p>
            <a href={BUSINESS.mapLink} target="_blank" rel="noreferrer">
              {BUSINESS.street}, {BUSINESS.city}, {BUSINESS.region} {BUSINESS.postal}
            </a>
          </p>
        </div>
        <div className="fc-footer-section">
          <h4>Hours</h4>
          <p>Mon–Fri: 10am–5pm<br />Sat: 10am–3pm</p>
        </div>
      </div>
      <div className="fc-footer-bottom">
        <p>&copy; {new Date().getFullYear()} First Choice QL&amp;CC. All rights reserved.</p>
      </div>
    </footer>
  );
}

function ServicesIndexPage() {
  return (
    <div className="fc-root">
      <SimpleNav />
      <main className="fc-svc-main">
        <div className="fc-svc-wrap">
          <header className="fc-svc-header">
            <h1 className="fc-svc-h1">What We Do</h1>
            <p className="fc-svc-intro">
              From quick oil changes to A/C repair and suspension work, we handle the services
              that keep your car running smooth and safe. Every job is done with honest
              recommendations and the kind of care you'd expect from a neighbor.
            </p>
            <div className="fc-svc-cta-row">
              <Link to="/" hash="book" className="fc-cta-button">Request appointment</Link>
              <a href={BUSINESS.phoneHref} className="fc-cta-button fc-cta-ghost">
                Call {BUSINESS.phone}
              </a>
            </div>
          </header>

          <section className="fc-svc-services-list">
            <div className="fc-services-grid">
              {SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="fc-service-card"
                >
                  <div className="fc-service-icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.shortDesc}</p>
                  <span className="fc-service-more">Learn more →</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SimpleFooter />
    </div>
  );
}
