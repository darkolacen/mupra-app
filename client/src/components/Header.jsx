import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/img/logo.png";

const links = [
  { to: "/", label: "Domov" },
  { to: "/contact", label: "Kontakt" },
  { to: "/employment", label: "Zaposlitev" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src={logo} alt="Mupra" />
        </Link>
        <nav className={`site-nav ${open ? "is-open" : ""}`} aria-label="Glavna navigacija">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => (isActive ? "is-active" : undefined)}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-label="Odpri meni"
          onClick={() => setOpen((value) => !value)}
        >
          Meni
        </button>
      </div>
    </header>
  );
}
