import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Cursor from "./Cursor.jsx";
import { LINKEDIN, MAIL } from "./data.js";

export default function Layout() {
  const loc = useLocation();
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const t = dark ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
    try {
      localStorage.setItem("theme", t);
    } catch {}
  }, [dark]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [loc.pathname]);

  return (
    <>
      <Cursor />
      <nav className="nav" aria-label="Site">
        <NavLink className="nav-brand" to="/">
          Anh Cao
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/experience">Experience</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <button type="button" onClick={() => setDark((d) => !d)}>
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </nav>

      <div className="page" key={loc.pathname}>
        <Outlet />
      </div>

      {loc.pathname !== "/projects" && (
        <footer>
          <span className="sign">Anh Cao</span>
          <span className="footer-links">
            <a href={MAIL}>Email</a>
            <a href={LINKEDIN} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </span>
        </footer>
      )}
    </>
  );
}
