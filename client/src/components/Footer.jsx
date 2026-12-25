import { Link } from "react-router-dom";
import { company } from "../content/company.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div>
          <strong>{company.legalName}</strong>
          <p>
            {company.address}
            <br />
            {company.city}
          </p>
        </div>
        <div>
          <p>
            <a href={`tel:${company.phone.replace(/\//g, "")}`}>{company.phone}</a>
            <br />
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
        </div>
        <div>
          <Link to="/more-page/inziniring">Gradbeni inžiniring</Link>
          <br />
          <Link to="/more-page/racunalnistvo">Računalništvo</Link>
        </div>
        <div>
          <Link to="/contact">Kontakt</Link>
          <br />
          <Link to="/employment">Zaposlitev</Link>
        </div>
      </div>
    </footer>
  );
}
