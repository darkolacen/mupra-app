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
import exampleHouse from "../assets/svg/example-house-parcel.svg";
import exampleOffice from "../assets/svg/example-office-parcel.svg";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";

export default function LandingPage() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="landing-page">
      <div className="scene-stage">
        <MassingCanvas reducedMotion={reducedMotion} />
      </div>

      <section className="hero" data-testid="hero">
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

      <section className="section section--mist" id="primeri" data-testid="examples">
        <Reveal className="section__intro">
          <p className="eyebrow">Primeri</p>
          <h2>Dva primera umestitve na parcelo</h2>
          <p>
            Objekt zasnuje arhitekt. Mupra preveri parcelo, odmike, mnenja pristojnih organov in
            pripravi dokumentacijo, da se zasnovani objekt lahko zakonito zgradi.
          </p>
        </Reveal>
        <div className="examples">
          <Reveal className="example-card">
            <img src={exampleHouse} alt="Primer stanovanjske hiše na parceli 140/1 z odmiki" />
            <p className="eyebrow">Primer 01 · stanovanjska hiša</p>
            <h3>Hiša na parceli 140/1, Maribor</h3>
            <p>
              Dvonadstropna hiša z lesenimi letvami je že zasnovana. Pred nakupom preverimo
              zemljiško knjigo in zazidljivost, nato odmike od meje in ceste ter prostorski okvir.
              Sledi IZP, mnenja in DGD za gradbeno dovoljenje.
            </p>
          </Reveal>
          <Reveal className="example-card">
            <img src={exampleOffice} alt="Primer manjšega poslovnega objekta na parceli 218/4 z odmiki" />
            <p className="eyebrow">Primer 02 · poslovni objekt</p>
            <h3>Manjši poslovni objekt, parcela 218/4</h3>
            <p>
              Za manjši poslovni objekt uskladimo namensko rabo, dostop s ceste in odmike od
              sosednjih parcel. Pripravimo urbanistični del projekta in vodimo postopek do
              gradbenega dovoljenja ter kasneje PZI in PID.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--paper" id="postopek" data-testid="pipeline">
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

      <section className="section section--mist" id="storitve" data-testid="pillars">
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

      <section className="section section--paper" id="kontakt" data-testid="contact-section">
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
    </div>
  );
}
