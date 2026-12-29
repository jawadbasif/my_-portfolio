import { useEffect, useState } from "react";
import { content, links, type Lang } from "@/content";
import "../portfolio.css";

const img = (k: string) => `./img/rakna-${k}.webp`;

export default function Home() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem("jb-lang") === "en" ? "en" : "ar";
    } catch {
      return "ar";
    }
  });
  const [live, setLive] = useState(false);
  const t = content[lang];
  const r = t.rakna;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      localStorage.setItem("jb-lang", lang);
    } catch {
      /* storage is optional */
    }
  }, [lang]);

  return (
    <div className="pf" lang={lang}>
      <a className="skip" href="#about">{t.skip}</a>
      <header className="hero">
        <div className="wrap">
          <nav aria-label={t.name}>
            <strong>{t.name}</strong>
            <div>
              <a href="#about">{t.nav.about}</a>
              <a href="#projects">{t.nav.projects}</a>
              <a href="#skills">{t.nav.skills}</a>
              <a href="#contact">{t.nav.contact}</a>
              <button className="btn line" lang={lang === "ar" ? "en" : "ar"} onClick={() => setLang(lang === "ar" ? "en" : "ar")}>
                {t.other}
              </button>
            </div>
          </nav>
          <div className="top">
            <div>
              <p className="status">{t.hero.status}</p>
              <h1>{t.name}</h1>
              <p className="sub">{t.hero.subtitle}</p>
              <p>{t.hero.text}</p>
              <div className="act">
                <a className="btn" href="#rakna">{t.hero.cta}</a>
                <a className="btn line" href="#about">{t.hero.cta2}</a>
              </div>
            </div>
            <div className="pair">
              <img src={img("har")} alt={t.hero.alt1} width={442} height={926} />
              <img src={img("hen")} alt={t.hero.alt2} width={442} height={926} />
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="about">
          <div className="wrap about">
            <div>
              <h2>{t.about.title}</h2>
              {t.about.text.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div>
              <h3>{t.about.pathTitle}</h3>
              <ol className="path">
                {t.about.path.map(([y, n, d]) => (
                  <li key={n}><b>{y}</b><div><h4>{n}</h4><p>{d}</p></div></li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="projects" className="projects">
          <div className="wrap">
            <h2>{t.projects.title}</h2>
            <article id="rakna" className="rakna">
              <div className="phone">
                {live ? (
                  <iframe src={links.rakna} title={r.frame} allow="geolocation" ref={(el) => el?.focus()} />
                ) : (
                  <button className="poster" onClick={() => setLive(true)}>
                    <img src={img(lang === "ar" ? "har" : "hen")} alt="" width={442} height={926} />
                    <span className="btn">{r.start}</span>
                  </button>
                )}
              </div>
              <div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <h4>{r.howTitle}</h4>
                <ol className="how">{r.how.map((x) => <li key={x}>{x}</li>)}</ol>
                <p className="small">{r.note}</p>
                <a href={links.rakna} target="_blank" rel="noopener noreferrer">{r.open}</a>
                <div className="seasons">
                  {r.seasons.map(([k, n]) => (
                    <figure key={k}><img src={img(k)} alt="" width={442} height={926} loading="lazy" /><figcaption>{n}</figcaption></figure>
                  ))}
                </div>
              </div>
              <div className="results">
                <h4>{r.resTitle}</h4>
                <p>{r.resText}</p>
                <dl>
                  {r.res.map(([a, b, l]) => (
                    <div key={l}><dt>{l}</dt><dd><b>{b}</b> <span>{r.from} {a}</span></dd></div>
                  ))}
                </dl>
                <p className="small">{r.limit}</p>
              </div>
            </article>

            <div className="more">
              {t.more.map((p) => (
                <article key={p.title}>
                  <h3>{p.title}</h3>
                  <p className="tag" dir="ltr">{p.tag}</p>
                  <p>{p.text}</p>
                  <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="wrap">
            <h2>{t.skills.title}</h2>
            <dl className="skills">
              {t.skills.groups.map(([h, d]) => <div key={h}><dt>{h}</dt><dd>{d}</dd></div>)}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact" className="hero">
        <div className="wrap">
          <h2>{t.contact.title}</h2>
          <p>{t.contact.text}</p>
          <p className="ways">
            <span>{t.contact.email}: <a href={`mailto:${links.email}`} dir="ltr">{links.email}</a></span>
            <span>{t.contact.place}</span>
          </p>
          <div className="act">
            <a className="btn" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn line" href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
