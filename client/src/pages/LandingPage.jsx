import { Link } from "react-router-dom";
import ParcelDiorama from "../components/ParcelDiorama.jsx";
import { company, permittingLead } from "../content/company.js";
import aaa from "../assets/img/aaa_2024.png";
import heroParcel from "../assets/img/mupra-hero-parcel.jpg";
import survey from "../assets/img/mupra-parcel-survey.jpg";
import surveyDesk from "../assets/img/mupra-survey-desk.jpg";
import sitePlan from "../assets/img/mupra-site-plan.jpg";
import permitDiagram from "../assets/img/mupra-permit-diagram.svg";
import smbIt from "../assets/img/mupra-smb-it.jpg";
import mariborPlot from "../assets/img/mupra-maribor-plot.jpg";

export default function LandingPage() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">Maribor · ustanovljeno {company.founded}</p>
          <h1>{company.name}</h1>
          <p className="lede">{company.tagline}</p>
          <p className="lede">{permittingLead}</p>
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
          <img
            src={heroParcel}
            alt="Zakoličena parcela s količki za preverbo zemljišča pred gradbenim dovoljenjem"
          />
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
          <img src={survey} alt="Zakoličena parcela s količki in zastavicami" />
          <img src={surveyDesk} alt="Geodetski pripomočki in skica parcelne meje" />
          <img src={sitePlan} alt="Prostorski načrt z namensko rabo in odmiki" />
        </div>
      </section>

      <section className="wrap section" id="storitve">
        <div className="section-head">
          <p className="eyebrow">Storitve</p>
          <h2>Dovoljenja, umestitev v prostor in digitalna podpora</h2>
        </div>
        <div className="service-grid">
          <article className="service-card">
            <img
              src={permitDiagram}
              alt="Pregled parcelnih odmikov in dokumentacije IZP, DGD, PZI in PID"
            />
            <h3>{company.engineeringTitle}</h3>
            <p>{company.engineeringShort}</p>
            <Link className="btn" to="/more-page/inziniring">
              Več
            </Link>
          </article>
          <article className="service-card">
            <img src={smbIt} alt="Pisarniška informacijska podpora za mala in srednja podjetja" />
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
        <figure className="wide-photo contact-photo">
          <img
            src={mariborPlot}
            alt="Nezazidana parcela ob stanovanjski ulici v Mariboru"
          />
        </figure>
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
