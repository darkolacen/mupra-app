import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import MassingCanvas from "../components/MassingCanvas.jsx";
import Reveal from "../components/Reveal.jsx";
import { company, pipeline } from "../data/company.js";
import badge from "../assets/img/aaa_2024.png";
import parcelAerial from "../assets/img/parcel-aerial.jpg";
import parcelDiligence from "../assets/svg/parcel-diligence.svg";
import permitLayers from "../assets/svg/permit-layers.svg";
import sitePlan from "../assets/svg/site-plan.svg";
import computingArt from "../assets/svg/pillar-computing.svg";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";

function sunCaption(value) {
  if (value < 0.28) return "Jutro";
  if (value < 0.55) return "Poldne";
  return "Zlata ura";
}

export default function LandingPage() {
  const reducedMotion = usePrefersReducedMotion();
  const [sun, setSun] = useState(0.22);
  const [wireframe, setWireframe] = useState(false);
  const caption = useMemo(() => sunCaption(sun), [sun]);

  return (
    <>
      <section className="hero" data-testid="hero">
        <MassingCanvas sun={sun} wireframe={wireframe} reducedMotion={reducedMotion} />
        <div className="hero__overlay">
          <p className="eyebrow">Gradbena dovoljenja · parcele · Maribor</p>
          <h1>Mupra d.o.o.</h1>
          <p className="hero__lead">{company.tagline}</p>
          <div className="hero__actions">
            <a className="btn" href="#postopek">
              Gradbeno dovoljenje
            </a>
            <Link className="btn btn--ghost" to="/contact">
              Kontakt
            </Link>
          </div>
        </div>
        <div className="hero__controls" data-testid="hero-controls">
          <label className="sun-control">
            <span>
              Sonce · <strong data-testid="sun-label">{caption}</strong>
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={sun}
              data-testid="sun-slider"
              aria-label="Kot sonca in čas dneva"
              onChange={(event) => setSun(Number(event.target.value))}
            />
            <span className="sun-control__scale">
              <em>Jutro</em>
              <em>Poldne</em>
              <em>Zlata ura</em>
            </span>
          </label>
          <button
            type="button"
            className={`btn btn--toggle ${wireframe ? "is-on" : ""}`}
            data-testid="wireframe-toggle"
            aria-pressed={wireframe}
            onClick={() => setWireframe((value) => !value)}
          >
            {wireframe ? "Polni parcelni sloji" : "Katastrski načrt"}
          </button>
        </div>
      </section>

      <section className="section section--paper" id="o-nas">
        <Reveal className="section__intro">
          <p className="eyebrow">Vizija</p>
          <h2>{company.aboutTitle}</h2>
          <p>{company.about}</p>
        </Reveal>
        <Reveal className="concept-figure">
          <img src={parcelDiligence} alt="Preverjanje zemljiške knjige, zazidljivosti in odmikov parcele" />
          <p>Pred nakupom preverimo zemljiško knjižno stanje, zazidljivost in možnost gradnje na parceli.</p>
        </Reveal>
      </section>

      <section className="section section--mist" id="postopek" data-testid="pipeline">
        <Reveal className="section__intro">
          <p className="eyebrow">Gradbeni zakon · GZ</p>
          <h2>Od idejne zasnove do izvedenih del</h2>
          <p>
            Za gradnjo manj zahtevnega in zahtevnega objekta je potrebno izdelati naslednjo
            dokumentacijo: idejno zasnovo za pridobitev projektnih in drugih pogojev (IZP),
            projektno dokumentacijo za pridobitev mnenj in gradbenega dovoljenja (DGD),
            projektno dokumentacijo za izvedbo gradnje (PZI) in projektno dokumentacijo
            izvedenih del (PID).
          </p>
        </Reveal>
        <img className="pipeline-sheet" src={permitLayers} alt="Sloji dokumentacije IZP, DGD, PZI in PID" />
        <ol className="pipeline">
          {pipeline.map((step, index) => (
            <Reveal as="li" key={step.code} className="pipeline__step">
              <span className="pipeline__index">0{index + 1}</span>
              <strong>{step.code}</strong>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
        <p className="section__note">
          <Link to="/more-page/inziniring">Več o gradbenem inžiniringu in dovoljenjih</Link>
        </p>
      </section>

      <section className="section section--paper" id="storitve" data-testid="pillars">
        <Reveal className="section__intro">
          <p className="eyebrow">Dva stebra</p>
          <h2>Gradbeni inžiniring in računalništvo</h2>
        </Reveal>
        <div className="pillars">
          <Reveal className="pillar">
            <img src={sitePlan} alt="Situacijski načrt parcele z odmiki in prostorskim okvirom" />
            <h3>{company.engineering.title}</h3>
            <p>{company.engineering.short}</p>
            <Link className="btn" to={company.engineering.path}>
              Več
            </Link>
          </Reveal>
          <Reveal className="pillar">
            <img src={computingArt} alt="Informacijska podpora podjetjem" />
            <h3>{company.computing.title}</h3>
            <p>{company.computing.short}</p>
            <Link className="btn" to={company.computing.path}>
              Več
            </Link>
          </Reveal>
        </div>
        <Reveal className="concept-figure">
          <img src={parcelAerial} alt="Lokacijski načrt parcele z odmiki gradbene linije" />
          <p>Urbanistični del projekta: parcela, odmiki in pogoji, da se zasnovani objekt lahko zakonito umesti v prostor.</p>
        </Reveal>
      </section>

      <section className="section section--mist" id="kontakt" data-testid="contact-section">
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
          <Reveal className="contact-card">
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
