import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Phone, MapPin, Clock, ChevronDown, Instagram } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import logoAsset from "@/assets/logo.png.asset.json";
import { BUSINESS, SERVICES, localBusinessJsonLd } from "@/lib/site-data";
import { submitBookingRequest } from "@/lib/booking.functions";
import { ServiceIcon } from "@/components/service-icon";

const INSTAGRAM_POSTS: string[] = [
  "https://www.instagram.com/p/DZGJ7ASDF7D/",
  "https://www.instagram.com/p/DWC9XzFjQgu/",
  "https://www.instagram.com/p/DUuBb4Rgdvq/",
  "https://www.instagram.com/p/DUUXHhoja3H/",
  "https://www.instagram.com/p/DYqaezDFY9B/",
  "https://www.instagram.com/p/DXNOwyjDZDV/",
];

const FAQS = [
  {
    q: "Do I need an appointment?",
    a: "Walk-ins are welcome for most services, but booking ahead helps us get you in and out faster — especially on Saturdays. New tire installs are by appointment only.",
  },
  {
    q: "How long does an oil change take?",
    a: "Most full synthetic oil changes are done in about 30–60 minutes, including a multi-point visual inspection and fluid top-off.",
  },
  {
    q: "What kind of oil do you use?",
    a: "We're a provider partner of Liqui Moly and stock quality full synthetic that meets or exceeds your manufacturer's spec. A new filter goes on every service.",
  },
  {
    q: "Do you give estimates before starting work?",
    a: "Always. We walk you through what your vehicle actually needs, show you what we find, and quote it up front. No surprise charges.",
  },
  {
    q: "What areas do you serve?",
    a: "We're based in West Park and proudly serve drivers from Hollywood, Pembroke Park, Miramar, Hallandale Beach, and the surrounding South Florida area.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "First Choice QL&CC — Oil Change, Tires & Brakes | West Park, FL" },
      {
        name: "description",
        content:
          "Quick, professional, honest auto care in West Park, FL. Oil changes, tires, brakes, batteries, and more. Call 754-260-5807 or book online.",
      },
      { property: "og:title", content: "First Choice QL&CC — Quick Lube & Car Care" },
      {
        property: "og:description",
        content: "Honest, professional auto care in West Park, FL. Oil changes in about 30-60 minutes.",
      },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessJsonLd()),
      },
    ],
  }),
  component: Index,
});

const HEADLINE = "TRUSTED CARE FOR THE CAR YOU LOVE";

const REVIEWS = [
  { text: "Great service at a fair price. They had me in and out without the runaround.", author: "Maria G." },
  { text: "Been bringing my car here for years. Always honest about what it actually needs.", author: "John D." },
  { text: "The best quick lube in West Park. They know their craft and treat you like family.", author: "Sarah M." },
  { text: "Fast, friendly, and they walk you through everything. I recommend them to everyone.", author: "David T." },
  { text: "The whole crew is fantastic — patient with my questions and quality work every time.", author: "Lisa K." },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedService, setSelectedService] = useState("");

  // Smooth-scroll to the booking form, optionally pre-selecting a service.
  const goToBooking = (service?: string) => {
    setMenuOpen(false);
    if (service) setSelectedService(service);
    const el = document.querySelector("#book");
    if (el) {
      const top = (el as HTMLElement).offsetTop - 100;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);


  useEffect(() => {
    const onScroll = () => {
      const y = window.pageYOffset;
      setShowBackTop(y > 600);
      document.querySelector(".fc-navbar")?.classList.toggle("fc-navbar--scrolled", y > 50);
      document.querySelectorAll<HTMLElement>(".fc-hero-decoration").forEach((el, i) => {
        const speed = 0.5 + i * 0.1;
        el.style.transform = `translateY(${y * speed}px)`;
        el.style.opacity = `${Math.max(0, 0.3 - y / 1500)}`;
      });
      const svg = document.querySelector<HTMLElement>(".fc-hero-svg-accents");
      if (svg) {
        svg.style.transform = `translateY(${y * 0.4}px)`;
        svg.style.opacity = `${Math.max(0, 1 - y / 1200)}`;
      }
      const bot = document.querySelector<HTMLElement>(".fc-hero-bottom-accent");
      if (bot) {
        bot.style.transform = `translateY(${y * 0.6}px)`;
        bot.style.opacity = `${Math.max(0, 1 - y / 1000)}`;
      }
      // Hero content stays fully visible & interactive — no parallax fade

      document.querySelectorAll<HTMLElement>("section[id]").forEach((section) => {
        const top = section.offsetTop - 100;
        const h = section.clientHeight;
        const id = section.getAttribute("id");
        if (y >= top && y < top + h && id) {
          document.querySelectorAll(".fc-nav-links a").forEach((a) => a.classList.remove("active"));
          document.querySelector(`.fc-nav-links a[href="#${id}"]`)?.classList.add("active");
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Handle inbound hash on first load (from /services/$slug → /#book)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const h = window.location.hash;
    if (h) {
      setTimeout(() => {
        document.querySelector(h)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    }
  }, []);

  // Load Instagram embed script and process blockquotes
  useEffect(() => {
    const SRC = "https://www.instagram.com/embed.js";
    const process = () => {
      const w = window as unknown as { instgrm?: { Embeds: { process: () => void } } };
      w.instgrm?.Embeds.process();
    };
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    if (existing) {
      process();
      return;
    }
    const s = document.createElement("script");
    s.src = SRC;
    s.async = true;
    s.onload = process;
    document.body.appendChild(s);
  }, []);


  const navbarOffset = () => {
    const nav = document.querySelector(".fc-navbar");
    return (nav ? nav.getBoundingClientRect().height : 115) + 12;
  };

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (hash === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.querySelector(hash);
      if (el) {
        const top = (el as HTMLElement).offsetTop - 100;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  const reviewsLoop = [...REVIEWS, ...REVIEWS];

  return (
    <div className="fc-root">
      <Toaster richColors position="top-center" />
      <nav className="fc-navbar">
        <div className="fc-nav-container">
          <button
            className={`fc-hamburger ${menuOpen ? "open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
          <a href="#top" className="fc-logo-link" onClick={(e) => handleAnchor(e, "#top")}>
            <img src={logoAsset.url} alt="First Choice Logo" className="fc-logo-img" />
          </a>
          <ul className="fc-nav-links">
            <li><a href="#services" onClick={(e) => handleAnchor(e, "#services")}>Services</a></li>
            <li><a href="#about" onClick={(e) => handleAnchor(e, "#about")}>About</a></li>
            <li><a href="#faq" onClick={(e) => handleAnchor(e, "#faq")}>FAQ</a></li>
            <li><a href="#reviews" onClick={(e) => handleAnchor(e, "#reviews")}>Reviews</a></li>
            <li><a href="#instagram" onClick={(e) => handleAnchor(e, "#instagram")}>Instagram</a></li>
            <li><a href="#book" onClick={(e) => handleAnchor(e, "#book")}>Book</a></li>
          </ul>
          <a href={BUSINESS.phoneHref} className="fc-phone-cta">
            <span className="fc-phone-text">{BUSINESS.phone}</span>
            <Phone className="fc-phone-icon" size={18} aria-hidden="true" />
          </a>
        </div>
      </nav>
      {menuOpen && (
        <div className="fc-mobile-menu" role="menu">
          <a href="#services" onClick={(e) => handleAnchor(e, "#services")}>Services</a>
          <a href="#about" onClick={(e) => handleAnchor(e, "#about")}>About</a>
          <a href="#faq" onClick={(e) => handleAnchor(e, "#faq")}>FAQ</a>
          <a href="#reviews" onClick={(e) => handleAnchor(e, "#reviews")}>Reviews</a>
          <a href="#instagram" onClick={(e) => handleAnchor(e, "#instagram")}>Instagram</a>
          <a href="#book" onClick={(e) => handleAnchor(e, "#book")}>Book Appointment</a>
          <a href={BUSINESS.phoneHref} className="fc-mobile-phone">Call {BUSINESS.phone}</a>
        </div>
      )}
      <div className="fc-navbar-spacer" />

      <section className="fc-hero">
        <img src={logoAsset.url} alt="First Choice Quick Lube & Car Care Logo" className="fc-hero-logo" width={500} height={500} decoding="async" fetchPriority="high" />
        <div className="fc-hero-decoration fc-hero-deco-tl" />
        <div className="fc-hero-decoration fc-hero-deco-tr" />
        <div className="fc-hero-decoration fc-hero-deco-bl" />
        <div className="fc-hero-decoration fc-hero-deco-br" />
        <svg className="fc-hero-svg-accents" viewBox="0 0 1200 900" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="100" x2="250" y2="0" stroke="#C41E3A" strokeWidth="2" opacity="0.4" />
          <line x1="1200" y1="100" x2="950" y2="0" stroke="#C41E3A" strokeWidth="2" opacity="0.4" />
          <line x1="600" y1="0" x2="600" y2="200" stroke="#C41E3A" strokeWidth="1.5" opacity="0.3" />
          <line x1="100" y1="350" x2="100" y2="600" stroke="#C41E3A" strokeWidth="1" opacity="0.25" />
          <line x1="1100" y1="350" x2="1100" y2="600" stroke="#C41E3A" strokeWidth="1" opacity="0.25" />
        </svg>
        <div className="fc-hero-content">
          <h1 className="fc-hero-headline">
            {HEADLINE.split(" ").map((word, wi, words) => {
              const prevChars = words.slice(0, wi).reduce((n, w) => n + w.length + 1, 0);
              return (
                <span key={wi} className="word">
                  {Array.from(word).map((ch, ci) => (
                    <span
                      key={ci}
                      className="char"
                      style={{ animationDelay: `${0.05 * (prevChars + ci + 1)}s` }}
                    >
                      {ch}
                    </span>
                  ))}
                  {wi < words.length - 1 ? " " : ""}
                </span>
              );
            })}
          </h1>
          <p className="fc-hero-subheading">A family-oriented shop built on honest work and quick, dependable service.</p>
          <div className="fc-hero-rule" />
          <a href="#book" onClick={(e) => handleAnchor(e, "#book")} className="fc-cta-button">
            Book Service Now
          </a>
          <div className="fc-hero-chips" aria-label="Quick book a service">
            {SERVICES.slice(0, 6).map((s) => (
              <button
                key={s.slug}
                type="button"
                className="fc-hero-chip"
                onClick={() => goToBooking(s.title)}
              >
                <ServiceIcon slug={s.slug} size={16} />
                <span>{s.title}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="fc-hero-bottom-accent" />
      </section>

      <section className="fc-trust-bar">
        <div className="fc-trust-item">
          <div className="fc-trust-number">1000+</div>
          <div className="fc-trust-label">Cars Serviced</div>
        </div>
        <div className="fc-trust-item">
          <div className="fc-trust-number">30-60 min</div>
          <div className="fc-trust-label">Avg Service Time</div>
        </div>
        <div className="fc-trust-item">
          <div className="fc-trust-number">4.9★</div>
          <div className="fc-trust-label">Customer Rating</div>
        </div>
      </section>

      <section id="services" className="fc-services">
        <h2>What We Do</h2>
        <div className="fc-services-grid">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="fc-service-card"
            >
              <div className="fc-service-icon"><ServiceIcon slug={s.slug} size={40} /></div>
              <h3>{s.title}</h3>
              <p>{s.shortDesc}</p>
              <span className="fc-service-more">Learn more →</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="about" className="fc-why-us">
        <div className="fc-why-us-content">
          <div className="fc-why-us-text">
            <h2>Why Choose First Choice?</h2>
            <p>
              We're a family-oriented shop built on a simple idea: take care of people the way
              you'd take care of your own. Every car that rolls in gets honest answers, fair
              pricing, and quality work from a crew that genuinely enjoys what we do.
            </p>
            <ul className="fc-why-us-list">
              <li>Skilled technicians with years of hands-on experience</li>
              <li>Straightforward pricing and honest recommendations</li>
              <li>Quick turnaround without ever cutting corners</li>
              <li>A warm, welcoming shop where you're treated like a neighbor</li>
            </ul>
            <a href={BUSINESS.phoneHref} className="fc-cta-button">Call Now</a>
          </div>
          <div className="fc-why-us-info">
            <div className="fc-info-box">
              <h3><MapPin size={18} strokeWidth={2} aria-hidden="true" /> Location</h3>
              <p>{BUSINESS.street}<br />{BUSINESS.city}, {BUSINESS.region} {BUSINESS.postal}</p>
              <iframe
                title="Map to First Choice QL&CC"
                src={BUSINESS.mapEmbedSrc}
                className="fc-info-map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="fc-info-box">
              <h3><Clock size={18} strokeWidth={2} aria-hidden="true" /> Hours</h3>
              <p>
                Mon–Fri: 10am–5pm<br />Saturday: 10am–3pm<br />
                <span className="fc-hint">(with leniency)</span>
              </p>
            </div>
            <div className="fc-info-box">
              <h3><Phone size={18} strokeWidth={2} aria-hidden="true" /> Contact</h3>
              <p><a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="fc-faq">
        <h2>Frequently Asked</h2>
        <p className="fc-faq-sub">Quick answers to what people ask us most.</p>
        <div className="fc-faq-list">
          {FAQS.map((item, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={i} className={`fc-faq-item ${isOpen ? "open" : ""}`}>
                <button
                  type="button"
                  className="fc-faq-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                >
                  <span>{item.q}</span>
                  <ChevronDown size={20} strokeWidth={2.25} className="fc-faq-chev" aria-hidden="true" />
                </button>
                <div className="fc-faq-a" hidden={!isOpen}>
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="book" className="fc-book">
        <div className="fc-book-inner">
          <h2>Request an Appointment</h2>
          <p className="fc-book-sub">
            Fill this out and we'll call you back to confirm a time. Need it today?
            Call <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>.
          </p>
          <BookingForm defaultService={selectedService} />
        </div>
      </section>

      <section id="reviews" className="fc-reviews">
        <h2>Customer Reviews</h2>
        <p className="fc-reviews-subtitle">Real feedback from real customers</p>
        <div className="fc-reviews-container">
          <div className="fc-reviews-scroll">
            {reviewsLoop.map((r, i) => (
              <div key={i} className="fc-review-card">
                <div className="fc-review-stars">★★★★★</div>
                <p className="fc-review-text">"{r.text}"</p>
                <p className="fc-review-author">- {r.author}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="fc-reviews-note">See more reviews on Google Maps</p>
      </section>

      <section id="instagram" className="fc-instagram">
        <h2>Follow Us on Instagram</h2>
        <a href="https://www.instagram.com/firstchoicequicklube/" target="_blank" rel="noreferrer" className="fc-instagram-handle">
          <Instagram size={20} aria-hidden="true" /> @firstchoicequicklube
        </a>
        <div className="fc-instagram-widget">
          {INSTAGRAM_POSTS.map((url) => (
            <div key={url} className="fc-instagram-card">
              <blockquote
                className="instagram-media"
                data-instgrm-permalink={`${url}?utm_source=ig_embed&utm_campaign=loading`}
                data-instgrm-version="14"
                data-instgrm-captioned="false"
                style={{
                  background: "#FFF",
                  border: 0,
                  borderRadius: 3,
                  boxShadow: "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
                  margin: 0,
                  maxWidth: 540,
                  minWidth: 280,
                  padding: 0,
                  width: "100%",
                }}
              >
                <a href={url} target="_blank" rel="noreferrer">View on Instagram</a>
              </blockquote>
            </div>
          ))}
        </div>
      </section>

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
          <div className="fc-footer-section">
            <h4>Services</h4>
            {SERVICES.map((s) => (
              <p key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }}>{s.title}</Link>
              </p>
            ))}
          </div>
        </div>
        <div className="fc-footer-bottom">
          <p>&copy; {new Date().getFullYear()} First Choice QL&amp;CC. All rights reserved.</p>
        </div>
      </footer>

      <a
        href={BUSINESS.phoneHref}
        className="fc-floating-call"
        aria-label={`Call ${BUSINESS.phone}`}
      >
        <Phone size={20} strokeWidth={2.5} aria-hidden="true" />
        <span>Call</span>
      </a>

      <button
        type="button"
        className={`fc-back-top${showBackTop ? " visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <img src={logoAsset.url} alt="" aria-hidden="true" />
      </button>
    </div>
  );
}

function BookingForm({ defaultService = "" }: { defaultService?: string }) {
  const submit = useServerFn(submitBookingRequest);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [service, setService] = useState(defaultService);

  // Sync when a service is picked elsewhere on the page (hero chips, etc.).
  useEffect(() => {
    if (defaultService) setService(defaultService);
  }, [defaultService]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      vehicle: String(fd.get("vehicle") ?? ""),
      service: String(fd.get("service") ?? ""),
      preferredDate: String(fd.get("preferredDate") ?? ""),
      contactMethod: String(fd.get("contactMethod") ?? "phone") as "phone" | "text" | "email",
      notes: String(fd.get("notes") ?? ""),
      website: String(fd.get("website") ?? ""),
    };

    if (!payload.name || !payload.phone || !payload.email || !payload.vehicle || !payload.service) {
      toast.error("Please fill out all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      await submit({ data: payload });
      setDone(true);
      toast.success("Request sent! We'll call you back shortly.");
      (e.target as HTMLFormElement).reset();
      setService("");
    } catch (err) {
      console.error(err);
      toast.error("Couldn't submit. Please call 754-260-5807.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="fc-book-success">
        <h3>Thanks — we got it.</h3>
        <p>We'll reach out shortly to confirm a time. Need it today? Call {BUSINESS.phone}.</p>
        <button className="fc-cta-button fc-cta-ghost" onClick={() => setDone(false)}>
          Submit another
        </button>
      </div>
    );
  }

  return (
    <form className="fc-book-form" onSubmit={onSubmit} noValidate>
      {/* honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="fc-honeypot"
        aria-hidden="true"
      />
      <div className="fc-book-row">
        <label className="fc-book-field">
          <span>Name *</span>
          <input name="name" type="text" required maxLength={100} autoComplete="name" />
        </label>
        <label className="fc-book-field">
          <span>Phone *</span>
          <input name="phone" type="tel" required maxLength={30} autoComplete="tel" />
        </label>
      </div>
      <div className="fc-book-row">
        <label className="fc-book-field">
          <span>Email *</span>
          <input name="email" type="email" required maxLength={255} autoComplete="email" />
        </label>
        <label className="fc-book-field">
          <span>Vehicle (Year, Make, Model) *</span>
          <input name="vehicle" type="text" required maxLength={200} placeholder="e.g. 2017 Honda Civic" />
        </label>
      </div>
      <div className="fc-book-row">
        <label className="fc-book-field">
          <span>Service *</span>
          <select
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            <option value="" disabled>Select a service…</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>{s.title}</option>
            ))}
            <option value="Other">Other / Not sure</option>
          </select>
        </label>
        <label className="fc-book-field">
          <span>Preferred date</span>
          <input name="preferredDate" type="date" />
        </label>
      </div>
      <div className="fc-book-field">
        <span>Best way to reach you? *</span>
        <div className="fc-contact-options">
          <label className="fc-contact-option">
            <input type="radio" name="contactMethod" value="phone" defaultChecked />
            <span>Phone call</span>
          </label>
          <label className="fc-contact-option">
            <input type="radio" name="contactMethod" value="text" />
            <span>Text message</span>
          </label>
          <label className="fc-contact-option">
            <input type="radio" name="contactMethod" value="email" />
            <span>Email</span>
          </label>
        </div>
      </div>
      <label className="fc-book-field">
        <span>Notes</span>
        <textarea name="notes" rows={4} maxLength={2000} placeholder="Anything we should know?" />
      </label>
      <button type="submit" className="fc-cta-button" disabled={submitting}>
        {submitting ? "Sending…" : "Send Request"}
      </button>
    </form>
  );
}
