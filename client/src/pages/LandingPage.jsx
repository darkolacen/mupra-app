import { Link } from "react-router-dom";
import ParcelDiorama from "../components/ParcelDiorama.jsx";
import { company } from "../content/company.js";
import aaa from "../assets/img/aaa_2024.png";
import houseDay from "../assets/img/mupra-house-daylight.jpg";
import houseGold from "../assets/img/mupra-house-golden.jpg";
import facade from "../assets/img/mupra-facade-detail.jpg";
import desk from "../assets/img/mupra-engineering-desk.jpg";
import studio from "../assets/img/mupra-studio-office.jpg";
import survey from "../assets/img/mupra-parcel-survey.jpg";

export default function LandingPage() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">Maribor · ustanovljeno {company.founded}</p>
          <h1>{company.name}</h1>
          <p className="lede">{company.tagline}</p>
          <div className="hero-actions">
            <Link className="btn" to="/more-page/inziniring">
              Gradbeni inženiring
            </Link>
            <Link className="btn btn-ghost" to="/contact">
              Kontakt
            </Link>
          </div>
        </div>
        <figure className="hero-photo">
          <img src={houseDay} alt="Sodobna slovenska hiša z leseno fasado v dnevni svetlobi" />
        </figure>
      </section>

      <div className="wrap">
        <ParcelDiorama />
      </div>

      <section className="wrap section" id="o-nas">
        <div className="section-head">
          <p className="eyebrow">Vizija</p>
          <h2>{company.visionTitle}</h2>
        </div>
        <p className="lede narrow">{company.vision}</p>
        <div className="photo-row">
          <img src={survey} alt="Zakoličena gradbena parcela" />
          <img src={facade} alt="Detajl lesene fasade in zasteklitve" />
          <img src={houseGold} alt="Hiša v zlati uri z dolgimi sencami" />
        </div>
      </section>

      <section className="wrap section" id="storitve">
        <div className="section-head">
          <p className="eyebrow">Storitve</p>
          <h2>Dva stebra podjetja</h2>
        </div>
        <div className="service-grid">
          <article className="service-card">
            <img src={desk} alt="Projektna dokumentacija in 3D zasnova objekta" />
            <h3>{company.engineeringTitle}</h3>
            <p>{company.engineeringShort}</p>
            <Link className="btn" to="/more-page/inziniring">
              Več
            </Link>
          </article>
          <article className="service-card">
            <img src={studio} alt="Svetel studio za projektiranje in programsko podporo" />
            <h3>{company.computingTitle}</h3>
            <p>{company.computingShort}</p>
            <Link className="btn" to="/more-page/racunalnistvo">
              Več
            </Link>
          </article>
        </div>
      </section>

      <section className="wrap section contact-band" id="kontakt">
        <div className="section-head">
          <p className="eyebrow">Kontakt in informacije</p>
          <h2>Maribor</h2>
        </div>
        <div className="contact-grid">
          <article className="info-card">
            <h3>{company.legalName}</h3>
            <p>{company.address}</p>
            <p>{company.city}</p>
            <p>{company.phone}</p>
            <p>{company.email}</p>
            <p>{company.office}</p>
            <Link className="btn" to="/contact">
              Več
            </Link>
          </article>
          <article className="info-card">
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
          </article>
          <article className="info-card badge-card">
            <img src={aaa} alt="AAA 2024 Platinasta odličnost" />
            <p>Bonitetna odličnost AAA 2024</p>
          </article>
        </div>
      </section>
    </>
  );
}
