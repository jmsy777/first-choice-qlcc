import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import logoAsset from "@/assets/logo.png.asset.json";
import { ServiceIcon } from "@/components/service-icon";
import {
  BUSINESS,
  SERVICE_BY_SLUG,
  SERVICES,
  localBusinessJsonLd,
  type ServiceSlug,
} from "@/lib/site-data";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const svc = SERVICE_BY_SLUG[params.slug as ServiceSlug];
    if (!svc) throw notFound();
    return { svc };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "Service — First Choice QL&CC" }] };
    }
    const { svc } = loaderData;
    const url = `/services/${params.slug}`;
    return {
      meta: [
        { title: svc.metaTitle },
        { name: "description", content: svc.metaDescription },
        { property: "og:title", content: svc.metaTitle },
        { property: "og:description", content: svc.metaDescription },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: svc.h1,
            serviceType: svc.title,
            description: svc.metaDescription,
            provider: localBusinessJsonLd(),
            areaServed: {
              "@type": "City",
              name: "West Park, FL",
            },
          }),
        },
      ],
    };
  },
  errorComponent: ({ reset }) => (
    <ServiceShell>
      <h1 className="fc-svc-h1">Service unavailable</h1>
      <p>Something went wrong loading this page.</p>
      <button className="fc-cta-button" onClick={reset}>Try again</button>
    </ServiceShell>
  ),
  notFoundComponent: () => (
    <ServiceShell>
      <h1 className="fc-svc-h1">Service not found</h1>
      <p>We don't have a page for that service.</p>
      <Link to="/" className="fc-cta-button">Back to home</Link>
    </ServiceShell>
  ),
  component: ServicePage,
});

function ServiceShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="fc-root">
      <SimpleNav />
      <main className="fc-svc-main">
        <div className="fc-svc-wrap">{children}</div>
      </main>
      <SimpleFooter />
    </div>
  );
}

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

function ServicePage() {
  const { svc } = Route.useLoaderData();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const others = SERVICES.filter((s) => s.slug !== svc.slug);

  return (
    <ServiceShell>
      <header className="fc-svc-header">
        <div className="fc-svc-icon"><ServiceIcon slug={svc.slug} size={56} strokeWidth={1.5} /></div>
        <h1 className="fc-svc-h1">{svc.h1}</h1>
        <p className="fc-svc-intro">{svc.intro}</p>
        <div className="fc-svc-cta-row">
          <Link to="/" hash="book" className="fc-cta-button">Request appointment</Link>
          <a href={BUSINESS.phoneHref} className="fc-cta-button fc-cta-ghost">
            Call {BUSINESS.phone}
          </a>
        </div>
      </header>

      <section className="fc-svc-body">
        <h2 className="fc-svc-h2">What's included</h2>
        <ul className="fc-svc-bullets">
          {svc.bullets.map((b: string) => <li key={b}>{b}</li>)}
        </ul>
        <p className="fc-svc-prose">{svc.body}</p>
      </section>

      <section className="fc-svc-where">
        <h2 className="fc-svc-h2">Find us</h2>
        <p>{BUSINESS.street}, {BUSINESS.city}, {BUSINESS.region} {BUSINESS.postal}</p>
        <iframe
          title="Map to First Choice QL&CC"
          src={BUSINESS.mapEmbedSrc}
          className="fc-map-iframe"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <section className="fc-svc-other">
        <h2 className="fc-svc-h2">Other services</h2>
        <div className="fc-svc-other-grid">
          {others.map((s) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="fc-svc-other-card"
            >
              <span className="fc-svc-other-icon"><ServiceIcon slug={s.slug} size={20} /></span>
              <span>{s.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </ServiceShell>
  );
}
