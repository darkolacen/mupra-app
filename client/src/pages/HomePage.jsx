import { Link } from "react-router-dom";
import aaaBadge from "../assets/img/aaa_2024.png";
import concreteGlass from "../assets/img/concrete-glass.jpg";
import draftingTable from "../assets/img/drafting-table.jpg";
import mariborDusk from "../assets/img/maribor-dusk.jpg";
import studioInterior from "../assets/img/studio-interior.jpg";
import PavilionScene from "../components/PavilionScene.jsx";
import PermitExplorer from "../components/PermitExplorer.jsx";
import TiltCard from "../components/TiltCard.jsx";
import {
  aboutBody,
  aboutTitle,
  company,
  computing,
  engineering,
  heroLead,
} from "../content.js";

export default function HomePage() {
  return (
    <>
      <section className="hero" data-testid="hero">
        <div className="hero-copy">
          <p className="eyebrow">Maribor · od aprila 2008</p>
          <h1>{company.name}</h1>
          <p className="hero-lead">{heroLead}</p>
          <div className="hero-actions">
            <Link className="btn btn-brass" to="/more-page/inziniring">
              Gradbeni inžiniring
            </Link>
            <Link className="btn btn-ghost" to="/contact">
              Kontakt
            </Link>
          </div>
        </div>
        <PavilionScene />
      </section>

      <section className="section about-section">
        <div className="section-heading">
          <p className="eyebrow">Studio</p>
          <h2>{aboutTitle}</h2>
          <p>{aboutBody}</p>
        </div>
        <div className="image-rail">
          <figure>
            <img src={concreteGlass} alt="Beton in steklo z jantarno robno svetlobo" />
          </figure>
          <figure>
            <img src={studioInterior} alt="Projektantski studio z risbami in večerno svetlobo" />
          </figure>
          <figure>
            <img src={draftingTable} alt="Arhitekturne risbe, merilo in stekleni model" />
          </figure>
        </div>
      </section>

      <section className="section services-section" data-testid="services">
        <div className="section-heading">
          <p className="eyebrow">Storitve</p>
          <h2>Dva stebra podjetja</h2>
        </div>
        <div className="service-grid">
          <TiltCard className="service-card">
            <p className="eyebrow">01</p>
            <h3>{engineering.title}</h3>
            <p>{engineering.short}</p>
            <Link to="/more-page/inziniring">Več o inžiniringu</Link>
          </TiltCard>
          <TiltCard className="service-card">
            <p className="eyebrow">02</p>
            <h3>{computing.title}</h3>
            <p>{computing.short}</p>
            <Link to="/more-page/racunalnistvo">Več o računalništvu</Link>
          </TiltCard>
        </div>
      </section>

      <PermitExplorer />

      <section className="section contact-section" data-testid="contact-section">
        <div className="contact-layout">
          <div>
            <p className="eyebrow">Pisarne v Mariboru</p>
            <h2>Kontakt in informacije</h2>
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
              <Link className="btn btn-brass" to="/contact">
                Več
              </Link>
            </TiltCard>
          </div>
          <div className="contact-meta">
            <TiltCard className="meta-card">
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
            </TiltCard>
            <TiltCard className="badge-card">
              <img src={aaaBadge} alt="AAA 2024 Platinasta odličnost" />
              <p>AAA 2024 · Platinasta odličnost</p>
            </TiltCard>
            <figure className="city-figure">
              <img src={mariborDusk} alt="Večerni Maribor ob reki" />
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
