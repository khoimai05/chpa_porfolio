import { Link } from "react-router-dom";
import { CERTS, EDUCATION, EXPERIENCE, LINKEDIN, MAIL, PORTRAIT, PROJECTS, SKILLS } from "../data.js";

export default function Home() {
  const ed = EDUCATION[0];
  return (
    <main className="home">
      <header className="intro">
        <div className="intro-text">
          <p className="kicker">{ed.school}</p>
          <h1>Anh Cao</h1>
          <p className="lede">
            At Purdue, double majoring in Finance &amp; Business Analytics.
          </p>
          <p className="intro-links">
            <a href={LINKEDIN} target="_blank" rel="noopener">
              LinkedIn
            </a>
            <a href={MAIL}>Email</a>
            <Link to="/experience">Résumé</Link>
          </p>
        </div>
        <figure className="intro-photo">
          <img src={PORTRAIT} alt="Anh Cao" />
        </figure>
      </header>

      <section className="block">
        <h2 className="label">Experience</h2>
        <div className="block-body">
          <ol className="ledger">
            {EXPERIENCE.map((e) => (
              <li key={e.id}>
                <span className="ledger-date">{e.dates}</span>
                <div className="ledger-main">
                  <h3>{e.role}</h3>
                  <p className="ledger-firm">
                    {e.firm}, <span>{e.place}</span>
                  </p>
                  <p className="ledger-note">{e.bullets[0]}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link className="more" to="/experience">
            Full résumé
          </Link>
        </div>
      </section>

      <section className="block">
        <h2 className="label">Projects</h2>
        <div className="block-body">
          <div className="work">
            {PROJECTS.map((p) => {
              const inner = (
                <>
                  <div className="work-img">
                    <img src={p.img} alt="" loading="lazy" />
                  </div>
                  <h3>{p.title}</h3>
                  <p className="work-meta">{p.meta}</p>
                  <p className="work-blurb">{p.blurb}</p>
                </>
              );
              return p.href ? (
                <a className="work-item" href={p.href} target="_blank" rel="noopener" key={p.id}>
                  {inner}
                </a>
              ) : (
                <Link className="work-item" to="/projects" key={p.id}>
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="block">
        <h2 className="label">Skills</h2>
        <div className="block-body">
          <p className="plain">{SKILLS.join(", ")}.</p>
          <p className="plain muted">{CERTS.join("; ")}.</p>
        </div>
      </section>

      <section className="block">
        <h2 className="label">Contact</h2>
        <div className="block-body contact">
          <a href={MAIL}>fuonganh103@gmail.com</a>
          <a href={LINKEDIN} target="_blank" rel="noopener">
            linkedin.com/in/anhpcao
          </a>
        </div>
      </section>
    </main>
  );
}
