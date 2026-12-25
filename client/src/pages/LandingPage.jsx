import { Link } from "react-router-dom";
import ParcelHouseCanvas from "../components/ParcelHouseCanvas.jsx";
import PermitGuide from "../components/PermitGuide.jsx";
import Reveal from "../components/Reveal.jsx";
import { company, processSteps } from "../data/company.js";
import badge from "../assets/img/aaa_2024.png";
import parcelArt from "../assets/svg/parcel-plan.svg";
import zoningArt from "../assets/svg/zoning-map.svg";
import permitArt from "../assets/svg/permit-docs.svg";
import computingArt from "../assets/svg/smb-it.svg";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";
import useScrollProgress from "../hooks/useScrollProgress.js";

export default function LandingPage() {
  const reducedMotion = usePrefersReducedMotion();
  const progress = useScrollProgress();
  const shift = reducedMotion ? 0 : progress;

  return (
    <>
      <section className="hero" data-testid="hero">
        <div className="hero__copy">
          <p className="eyebrow">Maribor · od aprila 2008</p>
          <h1>Mupra d.o.o.</h1>
          <p className="hero__lead">{company.tagline}</p>
          <p className="hero__note">
            Po arhitekturi uredimo zazidljivost, zemljiško knjigo, prostorske pogoje, mnenja in
            gradbeno dovoljenje.
          </p>
          <div className="hero__actions">
            <a className="btn" href="#postopek">
              Postopek dovoljenja
            </a>
            <Link className="btn btn--ghost" to="/contact">
              Kontakt
            </Link>
          </div>
        </div>
        <figure className="hero__stage" data-testid="hero-stage">
          <ParcelHouseCanvas reducedMotion={reducedMotion} />
          <figcaption>
            <span>Parcela · odmiki</span>
            <span>Svetla dnevna senca sledi pomiku strani</span>
          </figcaption>
        </figure>
      </section>

      <section className="section" id="o-nas">
        <Reveal className="section__intro">
          <p className="eyebrow">Vizija</p>
          <h2>{company.aboutTitle}</h2>
          <p>{company.about}</p>
        </Reveal>
        <div className="editorial-grid">
          <Reveal className="editorial-card" delay={40}>
            <img
              src={parcelArt}
              alt="Katastrski načrt parcele z odmiki"
              style={{ transform: `translateY(${shift * -18}px)` }}
            />
            <h3>Parcela in zazidljivost</h3>
            <p>
              Pred nakupom preverimo, ali je parcela zazidljiva, kakšna je oblika zemljišča in ali
              so lastninska razmerja urejena v zemljiški knjigi.
            </p>
          </Reveal>
          <Reveal className="editorial-card editorial-card--offset" delay={120}>
            <img
              src={zoningArt}
              alt="Prostorski pogoji in odmiki"
              style={{ transform: `translateY(${shift * -32}px)` }}
            />
            <h3>Prostorski pogoji</h3>
            <p>
              Urbanistični del projekta uskladimo z občinskimi akti, odmiki in pogoji, ki jih
              parcela dejansko dopušča.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section" id="postopek" data-testid="process-steps">
        <Reveal className="section__intro">
          <p className="eyebrow">Od parcele do dovoljenja</p>
          <h2>Parcela → Pogoji → Mnenja → Gradbeno dovoljenje</h2>
          <p>
            Mupra vodi pot, ki sledi arhitekturi: najprej parcela, nato pogoji in mnenja, na koncu
            vloga za gradbeno dovoljenje.
          </p>
        </Reveal>
        <ol className="process">
          {processSteps.map((step, index) => (
            <Reveal as="li" key={step.code} className="process__step" delay={index * 90}>
              <span className="process__index">{step.code}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section" id="dokumentacija">
        <Reveal>
          <PermitGuide />
        </Reveal>
        <Reveal className="concept-figure">
          <img src={permitArt} alt="Listi IZP, DGD, PZI in PID" />
        </Reveal>
      </section>

      <section className="section" id="storitve" data-testid="pillars">
        <Reveal className="section__intro">
          <p className="eyebrow">Dva stebra</p>
          <h2>Gradbeni inžiniring in računalništvo</h2>
        </Reveal>
        <div className="pillars">
          <Reveal className="pillar">
            <img src={zoningArt} alt="Urbanistični pogoji in dovoljenja" />
            <h3>{company.engineering.title}</h3>
            <p>{company.engineering.short}</p>
            <Link className="btn" to={company.engineering.path}>
              Več
            </Link>
          </Reveal>
          <Reveal className="pillar" delay={100}>
            <img src={computingArt} alt="Informacijska podpora malim in srednjim podjetjem" />
            <h3>{company.computing.title}</h3>
            <p>{company.computing.short}</p>
            <Link className="btn" to={company.computing.path}>
              Več
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section" id="kontakt" data-testid="contact-section">
        <Reveal className="section__intro">
          <p className="eyebrow">Maribor</p>
          <h2>{company.contactTitle}</h2>
        </Reveal>
        <div className="contact-grid">
          <Reveal className="contact-card">
            <h3>{company.legalName}</h3>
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
            <Link className="btn" to="/contact">
              Več
            </Link>
          </Reveal>
          <Reveal className="contact-card" delay={80}>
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
            <img className="aaa-badge" src={badge} alt="AAA 2024 Platinasta odličnost" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
