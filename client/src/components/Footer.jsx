import { Link } from "react-router-dom";
import { company } from "../content/company.js";
import aaa from "../assets/img/aaa_2024.png";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="eyebrow">Mupra d.o.o.</p>
          <p>
            {company.address}
            <br />
            {company.city}
          </p>
          <p>
            <a href={`tel:${company.phone.replace("/", "")}`}>{company.phone}</a>
            <br />
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
        </div>
        <div>
          <p className="eyebrow">Podatki</p>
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
        <div className="footer-badge">
          <img src={aaa} alt="AAA 2024 Platinasta odličnost" />
          <Link to="/contact">Kontakt in ekipa</Link>
        </div>
      </div>
    </footer>
  );
}
