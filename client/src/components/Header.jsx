import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/img/logo.png";

const links = [
  { to: "/", label: "Domov" },
  { to: "/more-page/inziniring", label: "Gradbeni inženiring" },
  { to: "/more-page/racunalnistvo", label: "Računalništvo" },
  { to: "/contact", label: "Kontakt" },
  { to: "/employment", label: "Zaposlitev" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src={logo} alt="Mupra" />
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          Meni
        </button>
        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
