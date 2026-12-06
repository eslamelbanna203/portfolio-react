import { useEffect, useState } from "react";
import { FaBars, FaMoon, FaSun, FaXmark } from "react-icons/fa6";
import useTheme from "../../hooks/useTheme";
import useScrollSpy from "../../hooks/useScrollSpy";
import navLinks from "../../data/navLinks";
import profile from "../../data/profile";

const SECTION_IDS = navLinks.map((link) => link.id);

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const activeId = useScrollSpy(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-nav fixed-top ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="navbar navbar-expand-lg" aria-label="Main navigation">
        <div className="container">
          <a className="navbar-brand site-nav__brand" href="#home">
            {profile.name}
          </a>

          <div className="d-flex align-items-center gap-1 ms-auto ms-lg-0 order-lg-last">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
            >
              {theme === "dark" ? <FaSun /> : <FaMoon />}
            </button>

            <button
              type="button"
              className="icon-btn d-lg-none"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="main-menu"
            >
              {open ? <FaXmark /> : <FaBars />}
            </button>
          </div>

          <div
            id="main-menu"
            className={`collapse navbar-collapse ${open ? "show" : ""}`}
          >
            <ul className="navbar-nav ms-lg-auto me-lg-3">
              {navLinks.map(({ id, label }) => (
                <li className="nav-item" key={id}>
                  <a
                    className={`nav-link ${activeId === id ? "active" : ""}`}
                    href={`#${id}`}
                    aria-current={activeId === id ? "true" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

