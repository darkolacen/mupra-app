import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/img/logo.png";

const links = [
  { to: "/", label: "Domov" },
  { to: "/more-page/inziniring", label: "Inžiniring" },
  { to: "/more-page/racunalnistvo", label: "Računalništvo" },
  { to: "/contact", label: "Kontakt" },
  { to: "/employment", label: "Zaposlitev" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <img src={logo} alt="Mupra" />
        </NavLink>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-label="Odpri meni"
          onClick={() => setOpen((value) => !value)}
        >
          Meni
        </button>
        <nav className={`site-nav ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
