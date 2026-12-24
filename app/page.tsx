import Nav from "@/components/Nav";
import HeroTitle from "@/components/HeroTitle";
import ShowcaseCarousel from "@/components/ShowcaseCarousel";
import WorkStack from "@/components/WorkStack";
import Playground from "@/components/Playground";
import LiveClock from "@/components/LiveClock";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import Reveal from "@/components/Reveal";
import { hero, heroRole, projects, about, roles, location, playground } from "@/lib/content";
import { getCaseStudy } from "@/lib/work";

export default function Home() {
  // Only projects with a written case study are shown
  const work = projects
    .filter((p) => getCaseStudy(p.slug))
    .map((p) => ({ ...p, tags: getCaseStudy(p.slug)!.tags.slice(0, 3) }));

  return (
    <>
      <Intro />
      <Nav />
      <main id="top">
        <section className="hero wrap">
          <HeroTitle lines={hero} />
          <div className="hero-meta">
            <p className="hero-clock mono-label">
              <LiveClock city={location.city} timeZone={location.timeZone} />
            </p>
            <p className="hero-role mono-label" aria-label={heroRole}>
              {Array.from(heroRole).map((ch, n) => (
                <span key={n} className="hero-role-char" aria-hidden="true" style={{ "--n": n } as React.CSSProperties}>
                  {ch}
                </span>
              ))}
            </p>
          </div>
        </section>

        <section className="showcase" id="showcase" aria-labelledby="showcase-title">
          <div className="sec-head wrap">
            <p className="mono-label sec-kicker" data-reveal>[ 01 — Motion &amp; UI ]</p>
            <h2 className="section-title" id="showcase-title" data-split>Interfaces in motion</h2>
          </div>
          <ShowcaseCarousel />
        </section>

        <section className="work wrap" id="work">
          <div className="sec-head">
            <p className="mono-label sec-kicker" data-reveal>[ 02 — Case studies ]</p>
            <h2 className="section-title" data-split>Selected Work</h2>
          </div>
          <WorkStack items={work} />
        </section>

        <section className="playground wrap" id="playground">
          <div className="sec-head sec-head-split">
            <div>
              <p className="mono-label sec-kicker" data-reveal>[ 03 — Playground ]</p>
              <h2 className="section-title" data-split>{playground.title}</h2>
            </div>
            <p className="sec-lead" data-reveal>{playground.lead}</p>
          </div>
          <Playground />
        </section>

        <section className="about wrap" id="about">
          <p className="mono-label sec-kicker" data-reveal>[ 04 — About ]</p>
          <h2 className="section-title" data-split>About</h2>
          <div className="about-grid">
            <p className="about-highlight" data-split style={{ "--step": "25ms" } as React.CSSProperties}>
              {about.highlight}
            </p>
            <div className="about-desc">
              {about.paragraphs.map((t, i) => (
                <p key={t.slice(0, 20)} data-reveal style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}>
                  {t}
                </p>
              ))}
            </div>
          </div>

          <p className="mono-label roles-label" data-reveal>Recent Roles</p>
          <div className="jobs">
            {roles.map((r) => (
              <div className="job" key={r.company} data-reveal>
                <h4 className="job-years">{r.years}</h4>
                <div className="job-title">
                  <h4 className="job-company">{r.company}</h4>
                  <p className="job-role">{r.title}</p>
                  <p className="job-location">{r.location}</p>
                </div>
                <p className="job-desc">{r.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <Reveal />
    </>
  );
}
