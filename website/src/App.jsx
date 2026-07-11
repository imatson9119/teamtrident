import { useEffect, useRef, useState } from "react";
import {
  AirplaneTilt,
  ArrowRight,
  Briefcase,
  CaretDown,
  EnvelopeSimple,
  FacebookLogo,
  Lightning,
  LinkedinLogo,
  List,
  MagnifyingGlass,
  Medal,
  Phone,
  Quotes,
  User,
  UsersThree,
  X,
} from "@phosphor-icons/react";
import "@fontsource/oswald/latin-400.css";
import "@fontsource/oswald/latin-500.css";
import "@fontsource/oswald/latin-600.css";
import "@fontsource/oswald/latin-700.css";
import "@fontsource/league-gothic/latin-400.css";
import "@fontsource/source-sans-3/latin-400.css";
import "@fontsource/source-sans-3/latin-500.css";
import "@fontsource/source-sans-3/latin-600.css";
import "@fontsource/source-sans-3/latin-700.css";

const BASE_URL = import.meta.env.BASE_URL;
const asset = (name) => `${BASE_URL}assets/${name}`;

const URLS = {
  employers: "https://teamtrident.com/employer-staffing-services/",
  recruitment: "https://teamtrident.com/recruiting-services/",
  staffing: "https://teamtrident.com/staffing-support/",
  offshore: "https://teamtrident.com/offshore-staffing-services/",
  jobseekers: "https://teamtrident.com/jobseekers/",
  jobs: "https://teamtrident.com/jobs/",
  veterans:
    "https://teamtrident.com/jobseekers/military-veteran-recruiting/",
  about: "https://teamtrident.com/about-us/",
  mission: "https://teamtrident.com/about-us/mission-vision/",
  team: "https://teamtrident.com/about-us/our-team/",
  news: "https://teamtrident.com/news/",
  directFaq: "https://teamtrident.com/staffing-support/staffing-faq/",
  jobseekerFaq: "https://teamtrident.com/jobseekers/jobseeker-faq/",
  offshoreFaq: "https://teamtrident.com/offshore-faq/",
  contact: "https://teamtrident.com/contact/",
  privacy: "https://teamtrident.com/privacy-policy/",
  linkedin:
    "https://www.linkedin.com/company/team-trident/?viewAsMember=true",
  facebook: "https://www.facebook.com/TeamTridentLLC",
};

const navItems = [
  {
    id: "employers",
    label: "Employers",
    href: URLS.employers,
    children: [
      { label: "Recruitment Services", href: URLS.recruitment },
      { label: "Staffing Services", href: URLS.staffing },
      { label: "Offshore Staffing", href: URLS.offshore },
    ],
  },
  {
    id: "jobseekers",
    label: "Jobseekers",
    href: URLS.jobseekers,
    children: [
      { label: "Jobs", href: URLS.jobs },
      { label: "Military & Veteran Recruitment", href: URLS.veterans },
    ],
  },
  {
    id: "about",
    label: "About Us",
    href: URLS.about,
    children: [
      { label: "Mission & Vision", href: URLS.mission },
      { label: "Our Team", href: URLS.team },
    ],
  },
  { id: "news", label: "News", href: URLS.news },
  {
    id: "faq",
    label: "FAQ",
    children: [
      { label: "Direct Placement FAQ", href: URLS.directFaq },
      { label: "Jobseeker FAQ", href: URLS.jobseekerFaq },
      { label: "Offshore FAQ", href: URLS.offshoreFaq },
    ],
  },
  { id: "contact", label: "Contact", href: URLS.contact },
];

const imageRail = [
  {
    src: "port-fourchon-dusk.webp",
    alt: "Offshore vessels at Port Fourchon at dusk",
    position: "50% 57%",
  },
  {
    src: "solar-jobs.jpg",
    alt: "Energy professionals working at a solar site",
    position: "50% 50%",
  },
  {
    src: "david-dewar-ursa-tlp.webp",
    alt: "Team Trident offshore worker at an illuminated platform",
    position: "61% 50%",
  },
  {
    src: "aerospace-jobs.jpg",
    alt: "Aerospace technician working beside an aircraft",
    position: "50% 50%",
  },
  {
    src: "allan-cortez-cassio-peneluppi-offshore.webp",
    alt: "Two Team Trident professionals working offshore",
    position: "46% 48%",
  },
];

const serviceCards = [
  {
    title: "Specialized Staffing",
    description:
      "Flexible workforce support for complex projects and critical operations.",
    href: URLS.staffing,
    image: "offshore-crew.webp",
    imageAlt: "Four offshore crew members in safety equipment",
    position: "50% 40%",
    icon: UsersThree,
    tone: "deep",
  },
  {
    title: "Direct Placement Recruitment",
    description:
      "Targeted search for permanent, high-impact technical and leadership roles.",
    href: URLS.recruitment,
    image: "direct-placement.jpg",
    imageAlt: "Professionals shaking hands",
    position: "58% 50%",
    icon: Briefcase,
    tone: "steel",
  },
  {
    title: "Veteran Recruitment",
    description:
      "Connecting mission-ready veterans with employers who value their experience.",
    href: URLS.veterans,
    image: "veteran-support.webp",
    imageAlt: "A service member carrying a child with an American flag",
    position: "0% 48%",
    icon: Medal,
    tone: "deep",
  },
  {
    title: "Aerospace",
    description:
      "Specialized talent for aviation, aerospace, quality and engineering roles.",
    href: URLS.employers,
    image: "aviation-jobs.jpg",
    imageAlt: "Aviation technician working on an aircraft engine",
    position: "50% 50%",
    icon: AirplaneTilt,
    tone: "steel",
  },
  {
    title: "Energy / Renewables",
    description:
      "Skilled people for offshore, conventional and renewable energy projects.",
    href: URLS.employers,
    image: "brandon-ward-worksite.webp",
    imageAlt: "Team Trident worker looking across an offshore worksite at sunset",
    position: "100% 50%",
    icon: Lightning,
    tone: "deep",
  },
];

function SearchForm({ className = "", inputRef, compact = false }) {
  return (
    <form
      className={`search-form ${compact ? "search-form--compact" : ""} ${className}`}
      action="https://teamtrident.com/"
      method="get"
      role="search"
    >
      <label htmlFor={compact ? "mobile-search" : "desktop-search"}>
        Search Team Trident
      </label>
      <div className="search-form__row">
        <input
          ref={inputRef}
          id={compact ? "mobile-search" : "desktop-search"}
          name="s"
          type="search"
          placeholder="Search jobs, services, news…"
          required
        />
        <button type="submit" aria-label="Submit search">
          <MagnifyingGlass size={20} weight="bold" aria-hidden="true" />
          <span>Search</span>
        </button>
      </div>
    </form>
  );
}

function DesktopNavigation({ openMenu, setOpenMenu, triggerRefs }) {
  return (
    <nav className="desktop-nav" aria-label="Primary navigation">
      <ul>
        {navItems.map((item) => {
          const isOpen = openMenu === item.id;
          return (
            <li
              key={item.id}
              className={`nav-item ${item.children ? "nav-item--has-children" : ""}`}
              onMouseEnter={() => item.children && setOpenMenu(item.id)}
              onMouseLeave={() => item.children && setOpenMenu(null)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setOpenMenu(null);
                }
              }}
            >
              <div className="nav-item__label">
                {item.href ? (
                  <a href={item.href}>{item.label}</a>
                ) : (
                  <span>{item.label}</span>
                )}
                {item.children && (
                  <button
                    ref={(node) => {
                      triggerRefs.current[item.id] = node;
                    }}
                    type="button"
                    className="nav-disclosure"
                    aria-label={`${isOpen ? "Close" : "Open"} ${item.label} submenu`}
                    aria-expanded={isOpen}
                    aria-controls={`desktop-${item.id}-submenu`}
                    onClick={() => setOpenMenu(isOpen ? null : item.id)}
                  >
                    <CaretDown
                      size={14}
                      weight="bold"
                      aria-hidden="true"
                    />
                  </button>
                )}
              </div>
              {item.children && isOpen && (
                <ul
                  id={`desktop-${item.id}-submenu`}
                  className="desktop-submenu"
                >
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <a href={child.href} onClick={() => setOpenMenu(null)}>
                        {child.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function MobileNavigation({ open, onClose, drawerRef, closeButtonRef }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <>
      <button
        type="button"
        className={`mobile-scrim ${open ? "is-open" : ""}`}
        aria-label="Close navigation"
        tabIndex={-1}
        onClick={onClose}
      />
      <aside
        ref={drawerRef}
        id="mobile-navigation"
        className={`mobile-drawer ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
      >
        <div className="mobile-drawer__header">
          <a href={BASE_URL} aria-label="Team Trident home" onClick={onClose}>
            <img src={asset("team-trident-logo.png")} alt="Team Trident" />
          </a>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-button icon-button--light"
            aria-label="Close navigation"
            onClick={onClose}
          >
            <X size={28} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <SearchForm compact />

        <nav className="mobile-nav" aria-label="Mobile navigation">
          <ul>
            {navItems.map((item) => {
              const isExpanded = expanded === item.id;
              return (
                <li key={item.id}>
                  <div className="mobile-nav__row">
                    {item.href ? (
                      <a href={item.href} onClick={onClose}>
                        {item.label}
                      </a>
                    ) : (
                      <span>{item.label}</span>
                    )}
                    {item.children && (
                      <button
                        type="button"
                        aria-label={`${isExpanded ? "Collapse" : "Expand"} ${item.label}`}
                        aria-expanded={isExpanded}
                        aria-controls={`mobile-${item.id}-submenu`}
                        onClick={() => setExpanded(isExpanded ? null : item.id)}
                      >
                        <CaretDown
                          size={18}
                          weight="bold"
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>
                  {item.children && isExpanded && (
                    <ul
                      id={`mobile-${item.id}-submenu`}
                      className="mobile-submenu"
                    >
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <a href={child.href} onClick={onClose}>
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mobile-drawer__contacts">
          <a href="mailto:Sales@TeamTrident.com">Sales@TeamTrident.com</a>
          <a href="mailto:Jobs@TeamTrident.com">Jobs@TeamTrident.com</a>
          <a href="tel:+12816001412">+1 (281) 600-1412</a>
        </div>

        <div className="mobile-drawer__socials" aria-label="Social media">
          <a
            href={URLS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Team Trident on LinkedIn"
          >
            <LinkedinLogo size={24} weight="fill" aria-hidden="true" />
          </a>
          <a
            href={URLS.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Team Trident on Facebook"
          >
            <FacebookLogo size={24} weight="fill" aria-hidden="true" />
          </a>
        </div>
      </aside>
    </>
  );
}

function ActionLink({ href, tone = "navy", icon: Icon, children }) {
  return (
    <a className={`action-link action-link--${tone}`} href={href}>
      {Icon && <Icon size={22} weight="regular" aria-hidden="true" />}
      <span>{children}</span>
      <ArrowRight size={18} weight="bold" aria-hidden="true" />
    </a>
  );
}

export function App() {
  const [openMenu, setOpenMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
  const triggerRefs = useRef({});
  const searchButtonRef = useRef(null);
  const searchInputRef = useRef(null);
  const mobileToggleRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const mobileCloseRef = useRef(null);

  useEffect(() => {
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenMenu(null);
        setSearchOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;

      if (mobileOpen) {
        setMobileOpen(false);
        window.requestAnimationFrame(() => mobileToggleRef.current?.focus());
        return;
      }

      if (searchOpen) {
        setSearchOpen(false);
        searchButtonRef.current?.focus();
        return;
      }

      if (openMenu) {
        const activeMenu = openMenu;
        setOpenMenu(null);
        triggerRefs.current[activeMenu]?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, openMenu, searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileCloseRef.current?.focus();

    const trapFocus = (event) => {
      if (event.key !== "Tab" || !mobileDrawerRef.current) return;
      const focusable = Array.from(
        mobileDrawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled])',
        ),
      ).filter((node) => node.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", trapFocus);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", trapFocus);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const mobileMedia = window.matchMedia("(max-width: 960px)");
    const onBreakpointChange = (event) => {
      const hadMobileDrawer = mobileOpen;
      const hadDesktopOverlay = Boolean(searchOpen || openMenu);

      setMobileOpen(false);
      setSearchOpen(false);
      setOpenMenu(null);

      if (event.matches && hadDesktopOverlay) {
        window.requestAnimationFrame(() => mobileToggleRef.current?.focus());
      } else if (!event.matches && hadMobileDrawer) {
        window.requestAnimationFrame(() =>
          headerRef.current?.querySelector(".brand")?.focus(),
        );
      }
    };

    mobileMedia.addEventListener("change", onBreakpointChange);
    return () => mobileMedia.removeEventListener("change", onBreakpointChange);
  }, [mobileOpen, openMenu, searchOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    window.requestAnimationFrame(() => mobileToggleRef.current?.focus());
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header ref={headerRef} className="site-header">
        <div className="header-inner">
          <a className="brand" href={BASE_URL} aria-label="Team Trident home">
            <img src={asset("team-trident-logo.png")} alt="Team Trident" />
          </a>

          <DesktopNavigation
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            triggerRefs={triggerRefs}
          />

          <div className="header-utility">
            <button
              ref={searchButtonRef}
              type="button"
              className="utility-search"
              aria-label={`${searchOpen ? "Close" : "Open"} site search`}
              aria-expanded={searchOpen}
              aria-controls="desktop-search-panel"
              onClick={() => setSearchOpen((value) => !value)}
            >
              <MagnifyingGlass size={19} weight="bold" aria-hidden="true" />
              <span>Search</span>
            </button>
            <a
              href={URLS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Team Trident on LinkedIn"
            >
              <LinkedinLogo size={20} weight="fill" aria-hidden="true" />
            </a>
            <a
              href={URLS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Team Trident on Facebook"
            >
              <FacebookLogo size={20} weight="fill" aria-hidden="true" />
            </a>
          </div>

          <button
            ref={mobileToggleRef}
            type="button"
            className="mobile-toggle"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(true)}
          >
            <List size={31} weight="bold" aria-hidden="true" />
          </button>

          {searchOpen && (
            <div id="desktop-search-panel" className="search-panel">
              <SearchForm inputRef={searchInputRef} />
              <button
                type="button"
                className="search-panel__close"
                aria-label="Close search"
                onClick={() => {
                  setSearchOpen(false);
                  searchButtonRef.current?.focus();
                }}
              >
                <X size={21} weight="bold" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </header>

      <MobileNavigation
        open={mobileOpen}
        onClose={closeMobile}
        drawerRef={mobileDrawerRef}
        closeButtonRef={mobileCloseRef}
      />

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow eyebrow--rule">
                Specialized staffing &amp; direct-hire recruitment
              </p>
              <h1 id="hero-heading">
                <span>Highly skilled people.</span>
                <span>Ready for the hard-to-fill.</span>
              </h1>
              <p className="hero-copy__intro">
                For nearly 20 years, Team Trident has provided highly skilled
                people worldwide in the most challenging work environments.
              </p>
              <div className="hero-actions" aria-label="Choose your path">
                <ActionLink href={URLS.employers} icon={User}>
                  I need to hire
                </ActionLink>
                <ActionLink href={URLS.jobseekers} tone="outline" icon={Briefcase}>
                  I&apos;m looking for work
                </ActionLink>
              </div>
            </div>
            <div className="hero-media">
              <img
                src={asset("jrod-worksite.webp")}
                alt="A Team Trident technician performing precision electrical work"
                fetchPriority="high"
              />
              <p className="hero-media__location">
                <span>Katy, Texas</span>
                <span>Worldwide reach</span>
              </p>
            </div>
          </div>
        </section>

        <section className="image-rail" aria-label="Team Trident industries and people">
          {imageRail.map((image) => (
            <figure key={image.src}>
              <img
                src={asset(image.src)}
                alt={image.alt}
                loading="lazy"
                style={{ objectPosition: image.position }}
              />
            </figure>
          ))}
        </section>

        <section className="trust-section" aria-labelledby="trust-heading">
          <div className="section-grid section-grid--trust">
            <div className="trust-copy">
              <p className="eyebrow eyebrow--rule">The team you trust</p>
              <h2 id="trust-heading">
                Built on trust.
                <span>Focused on people.</span>
              </h2>
              <div className="heading-rule" aria-hidden="true" />
              <p>
                One key component of any successful business is the caliber and
                competence of its people. In a world where finding the best
                people is getting more complicated, partnering with an agency
                that has a successful track record doing just that is essential.
              </p>
              <p>
                Companies trust Team Trident to provide highly skilled people
                worldwide in challenging work environments. Let us help empower
                your team with the right people.
              </p>
              <ActionLink href={URLS.about}>About Team Trident</ActionLink>
            </div>
            <figure className="trust-media">
              <img
                src={asset("team-trident-staff.webp")}
                alt="Offshore platform at sunset"
                loading="lazy"
              />
              <figcaption>Katy, Texas · serving teams worldwide</figcaption>
            </figure>
          </div>
        </section>

        <section className="services-section" aria-labelledby="services-heading">
          <div className="section-shell">
            <p className="eyebrow eyebrow--rule">Services &amp; industries</p>
            <h2 id="services-heading">Specialized people. Critical industries.</h2>
            <div className="service-grid">
              {serviceCards.map((card) => {
                const Icon = card.icon;
                return (
                  <a
                    key={card.title}
                    className={`service-card service-card--${card.tone}`}
                    href={card.href}
                    aria-label={`Learn more about ${card.title}`}
                  >
                    <img
                      src={asset(card.image)}
                      alt={card.imageAlt}
                      loading="lazy"
                      style={{ objectPosition: card.position }}
                    />
                    <span className="service-card__body">
                      <Icon size={34} weight="regular" aria-hidden="true" />
                      <h3>{card.title}</h3>
                      <span>{card.description}</span>
                      <ArrowRight
                        className="service-card__arrow"
                        size={24}
                        weight="bold"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="testimonial" aria-labelledby="testimonial-heading">
          <div className="testimonial-copy">
            <Quotes size={56} weight="fill" aria-hidden="true" />
            <div>
              <h2 id="testimonial-heading" className="sr-only">
                Client testimonial
              </h2>
              <blockquote>
                “After months of looking for a Robotics/Automation Engineer
                with little success, we engaged Team Trident for help. Within
                30 days, we interviewed three good candidates and made a $180K
                base offer to an exceptional professional. Timely, accurate,
                amazing!”
              </blockquote>
              <cite>President · Energy Industry Automation Controls Company</cite>
            </div>
          </div>
          <figure>
            <img
              src={asset("early-morning-q5k.webp")}
              alt="Offshore vessel at sunrise"
              loading="lazy"
            />
          </figure>
        </section>

        <section className="pathways" aria-label="Employer and jobseeker pathways">
          <div className="pathway">
            <p className="eyebrow eyebrow--light">For employers</p>
            <h2>Let&apos;s build your team.</h2>
            <p>
              Partner with Team Trident to find specialized people who get the
              job done.
            </p>
            <ActionLink href={URLS.employers} tone="light" icon={User}>
              I need to hire
            </ActionLink>
            <a className="pathway__contact" href="mailto:Sales@TeamTrident.com">
              <EnvelopeSimple size={18} aria-hidden="true" />
              Sales@TeamTrident.com
            </a>
          </div>
          <div className="pathway">
            <p className="eyebrow eyebrow--light">For jobseekers</p>
            <h2>Find your next mission.</h2>
            <p>
              Explore opportunities with leading companies in aerospace,
              energy, renewables and beyond.
            </p>
            <ActionLink href={URLS.jobs} tone="light" icon={Briefcase}>
              View open roles
            </ActionLink>
            <a className="pathway__contact" href="mailto:Jobs@TeamTrident.com">
              <EnvelopeSimple size={18} aria-hidden="true" />
              Jobs@TeamTrident.com
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="footer-brand" href={BASE_URL} aria-label="Team Trident home">
            <img src={asset("team-trident-logo.png")} alt="" />
            <span>Team Trident</span>
          </a>

          <nav className="footer-nav" aria-label="Footer navigation">
            <a href={URLS.employers}>Employers</a>
            <a href={URLS.jobseekers}>Jobseekers</a>
            <a href={URLS.about}>About Us</a>
            <a href={URLS.news}>News</a>
            <a href={URLS.contact}>Contact</a>
            <a href={URLS.privacy}>Privacy</a>
          </nav>

          <div className="footer-socials" aria-label="Social media">
            <a
              href={URLS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Team Trident on LinkedIn"
            >
              <LinkedinLogo size={21} weight="fill" aria-hidden="true" />
            </a>
            <a
              href={URLS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Team Trident on Facebook"
            >
              <FacebookLogo size={21} weight="fill" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-resources">
          <div>
            <strong>Employer resources</strong>
            <a href={URLS.recruitment}>Recruitment Services</a>
            <a href={URLS.staffing}>Staffing Services</a>
            <a href={URLS.offshore}>Offshore Staffing</a>
            <a href={URLS.directFaq}>Direct Placement FAQ</a>
          </div>
          <div>
            <strong>Jobseeker resources</strong>
            <a href={URLS.jobs}>Job Openings</a>
            <a href={URLS.veterans}>Military &amp; Veteran Recruitment</a>
            <a href={URLS.jobseekerFaq}>Jobseeker FAQ</a>
            <a href={URLS.offshoreFaq}>Offshore FAQ</a>
          </div>
          <div>
            <strong>Get in touch</strong>
            <a href="mailto:Sales@TeamTrident.com">Sales@TeamTrident.com</a>
            <a href="mailto:Jobs@TeamTrident.com">Jobs@TeamTrident.com</a>
            <a href="tel:+12816001412">
              <Phone size={16} aria-hidden="true" /> +1 (281) 600-1412
            </a>
            <span>23242 Kingsplace Drive, Katy, TX 77494</span>
          </div>
        </div>

        <div className="footer-legal">
          <span>© {new Date().getFullYear()} Team Trident. All rights reserved.</span>
          <span>Empowering our world with highly skilled people.</span>
        </div>
      </footer>
    </>
  );
}
