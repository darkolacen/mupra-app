import { useState } from "react";
import aaaBadge from "../assets/img/aaa_2024.png";
import mariborDay from "../assets/img/maribor-day.jpg";
import TiltCard from "../components/TiltCard.jsx";
import { company, heroLead, team } from "../content.js";

export default function ContactPage() {
  const [active, setActive] = useState(team[0].name);
  const person = team.find((member) => member.name === active) || team[0];

  return (
    <>
      <section className="section page-hero">
        <p className="eyebrow">Maribor</p>
        <h1>{company.name}</h1>
        <p>{heroLead}</p>
      </section>

      <section className="section contact-section" data-testid="contact-page">
        <div className="section-heading">
          <h2>Kontakt in informacije</h2>
        </div>
        <div className="contact-layout">
          <TiltCard className="contact-card">
            <h3>{company.legalName}</h3>
            <p>{company.address}</p>
            <p>{company.postal}</p>
            <p>
              <a href={`tel:${company.phone.replace("/", "")}`}>{company.phone}</a>
            </p>
            <p>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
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
            <img className="inline-badge" src={aaaBadge} alt="AAA 2024 Platinasta odličnost" />
          </TiltCard>

          <div>
            <div className="team-tabs" role="tablist" aria-label="Ekipa">
              {team.map((member) => (
                <button
                  key={member.name}
                  type="button"
                  role="tab"
                  aria-selected={active === member.name}
                  className={active === member.name ? "is-active" : ""}
                  onClick={() => setActive(member.name)}
                >
                  {member.name}
                </button>
              ))}
            </div>
            <TiltCard className="team-card">
              <h3>{person.role}</h3>
              <p className="team-name">{person.name}</p>
              <p>
                <a href={`tel:${person.phone.replace("/", "")}`}>{person.phone}</a>
              </p>
              <p>
                <a href={`mailto:${person.email}`}>{person.email}</a>
              </p>
              <p>{person.office}</p>
            </TiltCard>
            <figure className="city-figure">
              <img src={mariborDay} alt="Maribor ob reki Dravi" />
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
