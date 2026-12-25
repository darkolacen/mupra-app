import { company, team } from "../content/company.js";
import badge from "../assets/img/aaa_2024.png";
import mariborDay from "../assets/img/maribor-day.jpg";

export default function ContactPage() {
  return (
    <>
      <section className="section page-hero">
        <div className="wrap">
          <p className="eyebrow">Maribor</p>
          <h1>{company.contactTitle}</h1>
          <p className="lede">{company.tagline}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <figure className="wide-photo">
            <img src={mariborDay} alt="Maribor v dnevni svetlobi" />
          </figure>
          <div className="contact-page-grid">
            <article className="info-card">
              <h2>{company.legalName}</h2>
              <p>
                {company.address}
                <br />
                {company.city}
              </p>
              <p>
                <a href={`tel:${company.phone.replace(/\//g, "")}`}>{company.phone}</a>
                <br />
                <a href={`mailto:${company.email}`}>{company.email}</a>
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
              <img className="aaa-inline" src={badge} alt="AAA 2024 Platinasta odličnost" />
            </article>
            <div className="team-grid">
              {team.map((person) => (
                <article key={person.name} className="info-card">
                  <h3>{person.name}</h3>
                  <p>{person.role}</p>
                  <p>
                    <a href={`tel:${person.phone.replace(/\//g, "")}`}>{person.phone}</a>
                    <br />
                    <a href={`mailto:${person.email}`}>{person.email}</a>
                    <br />
                    {person.office}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
