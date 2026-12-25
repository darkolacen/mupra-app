import { useState } from "react";
import { company } from "../data/company.js";
import Reveal from "../components/Reveal.jsx";
import badge from "../assets/img/aaa_2024.png";

export default function ContactPage() {
  const [active, setActive] = useState(0);
  const person = company.team[active];

  return (
    <>
      <section className="page-hero page-offset">
        <p className="eyebrow">Maribor · od aprila 2008</p>
        <h1>Mupra d.o.o.</h1>
        <p>{company.tagline}</p>
      </section>
      <section className="section section--paper">
        <Reveal className="section__intro">
          <h2>{company.contactTitle}</h2>
        </Reveal>
        <div className="contact-grid">
          <Reveal className="contact-card contact-card--paper">
            <h3>{company.legalName}</h3>
            <p>
              {company.address}
              <br />
              {company.city}
            </p>
            <p>
              {company.phone}
              <br />
              {company.email}
              <br />
              {company.office}
            </p>
            <p>
              <small>ID za DDV:</small> {company.vat}
              <br />
              <small>Matična številka:</small> {company.registration}
              <br />
              <small>TRR:</small> {company.iban}
              <br />
              <small>Odprt pri:</small> {company.bank}
            </p>
            <img className="aaa-badge" src={badge} alt="AAA 2024 Platinasta odličnost" />
          </Reveal>
          <Reveal className="contact-card contact-card--paper">
            <div className="team-tabs" role="tablist" aria-label="Ekipa">
              {company.team.map((member, index) => (
                <button
                  key={member.name}
                  type="button"
                  role="tab"
                  aria-selected={index === active}
                  className={index === active ? "is-active" : undefined}
                  onClick={() => setActive(index)}
                >
                  {member.name}
                </button>
              ))}
            </div>
            <h3>{person.role}</h3>
            <p>
              {person.phone}
              <br />
              {person.email}
              <br />
              {person.office}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
