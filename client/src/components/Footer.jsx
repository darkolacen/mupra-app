import { Link } from "react-router-dom";
import { company } from "../data/company.js";
import badge from "../assets/img/aaa_2024.png";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <p className="eyebrow">Mupra d.o.o.</p>
          <p>{company.tagline}</p>
        </div>
        <div>
          <p className="eyebrow">Kontakt</p>
          <p>
            {company.address}
            <br />
            {company.city}
            <br />
            {company.phone}
            <br />
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
        </div>
        <div>
          <p className="eyebrow">Podjetje</p>
          <p>
            ID za DDV: {company.vat}
            <br />
            Matična številka: {company.registration}
            <br />
            TRR: {company.iban}
            <br />
            Odprt pri: {company.bank}
          </p>
        </div>
        <div className="site-footer__badge">
          <img src={badge} alt="AAA 2024 Platinasta odličnost" />
          <Link to="/contact">Kontakt in informacije</Link>
        </div>
      </div>
    </footer>
  );
}
