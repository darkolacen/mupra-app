import { Link } from "react-router-dom";
import { company } from "../content.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <p className="footer-kicker">Gradbeni inžiniring in računalništvo</p>
          <p className="footer-brand">{company.name}</p>
          <p>
            Ustanovljeno {company.founded} · {company.city}
          </p>
        </div>
        <div>
          <p>{company.address}</p>
          <p>{company.postal}</p>
          <p>{company.office}</p>
        </div>
        <div>
          <p>
            <a href={`tel:${company.phone.replace("/", "")}`}>{company.phone}</a>
          </p>
          <p>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <p>
            <Link to="/contact">Kontakt in ekipa</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
