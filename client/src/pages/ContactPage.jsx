import { useState } from "react";
import { company, team } from "../content/company.js";
import mariborPlot from "../assets/img/mupra-maribor-plot.jpg";
import aaa from "../assets/img/aaa_2024.png";

export default function ContactPage() {
  const [active, setActive] = useState(team[0].name);
  const person = team.find((member) => member.name === active) || team[0];

  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">Maribor</p>
        <h1>{company.name}</h1>
        <p className="lede">{company.tagline}</p>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <p className="eyebrow">Kontakt in informacije</p>
          <h2>Pisarna in ekipa</h2>
        </div>
        <div className="contact-grid contact-page-grid">
          <article className="info-card">
            <h3>{company.legalName}</h3>
            <p>{company.address}</p>
            <p>{company.city}</p>
            <p>{company.phone}</p>
            <p>{company.email}</p>
            <p>{company.office}</p>
            <p>
              <small>ID za DDV:</small> {company.vat}
            </p>
            <p>
              <small>Matična številka:</small> {company.registration}
            </p>
            <p>
              <small>TRR:</small> {company.iban}
            </p>
            <p>
              <small>Odprt pri:</small> {company.bank}
            </p>
            <img className="inline-badge" src={aaa} alt="AAA 2024 Platinasta odličnost" />
          </article>
          <div className="team-panel">
            <div className="team-tabs" role="tablist" aria-label="Ekipa">
              {team.map((member) => (
                <button
                  key={member.name}
                  type="button"
                  role="tab"
                  aria-selected={member.name === active}
                  className={member.name === active ? "is-active" : ""}
                  onClick={() => setActive(member.name)}
                >
                  {member.name}
                </button>
              ))}
            </div>
            <article className="info-card">
              <h3>{person.role}</h3>
              <p>{person.name}</p>
              <p>{person.phone}</p>
              <p>{person.email}</p>
              <p>{person.address}</p>
            </article>
          </div>
        </div>
        <figure className="wide-photo">
          <img
            src={mariborPlot}
            alt="Zakoličena parcela ob stanovanjski ulici v Mariboru"
          />
        </figure>
      </section>
    </>
  );
}
