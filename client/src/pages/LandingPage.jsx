import { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import JourneyScene from "../components/JourneyScene.jsx";
import Reveal from "../components/Reveal.jsx";
import { company, examples, journeyStages, pipeline } from "../content/company.js";
import useJourneyProgress from "../hooks/useJourneyProgress.js";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";
import useScrollProgress from "../hooks/useScrollProgress.js";
import badge from "../assets/img/aaa_2024.png";
import parcelAerial from "../assets/img/parcel-aerial.jpg";
import siteSurvey from "../assets/img/site-survey.jpg";
import zoningMap from "../assets/img/zoning-map.jpg";
import parcelStakes from "../assets/img/parcel-stakes.jpg";
import permitPlans from "../assets/img/permit-plans.jpg";
import smbOffice from "../assets/img/smb-office.jpg";
import mariborDay from "../assets/img/maribor-day.jpg";
import exampleParcel from "../assets/img/example-parcel-diligence.jpg";
import examplePermit from "../assets/img/example-permit-docs.jpg";

function stageFromProgress(progress) {
  if (progress < 0.25) return 0;
  if (progress < 0.5) return 1;
  if (progress < 0.75) return 2;
  return 3;
}

export default function LandingPage() {
  const journeyRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const scrollProgress = useScrollProgress(journeyRef);
  const progress = useJourneyProgress(scrollProgress, reducedMotion);
  const stageIndex = useMemo(() => stageFromProgress(progress), [progress]);
  const stage = journeyStages[stageIndex];

  return (
    <>
      <section className="journey" ref={journeyRef} data-testid="journey">
        <div className="journey-sticky">
          <div className="wrap journey-grid">
            <div className="hero-copy">
              <p className="eyebrow">Maribor · od aprila 2008</p>
              <h1>{company.name}</h1>
              <p className="lede">{company.tagline}</p>
              <p className="lede permitting-lead">{company.permittingLead}</p>
              <div className="hero-actions">
                <Link className="btn" to="/more-page/inziniring">
                  Gradbeni inžiniring
                </Link>
                <Link className="btn btn-ghost" to="/contact">
                  Kontakt
                </Link>
              </div>
              <div className="journey-caption" data-testid="journey-caption">
                <p className="eyebrow">{stage.kicker}</p>
                <h2>{stage.title}</h2>
                <p>{stage.text}</p>
                <div className="journey-meter" aria-hidden="true">
                  <span style={{ width: `${Math.round(progress * 100)}%` }} />
                </div>
              </div>
            </div>
            <JourneyScene progress={progress} />
          </div>
        </div>
      </section>

      <section className="section" id="o-nas">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">Vizija</p>
            <h2>{company.aboutTitle}</h2>
            <p>{company.about}</p>
          </Reveal>
          <div className="photo-row">
            <Reveal as="figure">
              <img src={parcelAerial} alt="Zračni posnetek zazidljive parcele z mejami" />
            </Reveal>
            <Reveal as="figure">
              <img src={siteSurvey} alt="Geodetska izmera zemljišča na terenu" />
            </Reveal>
            <Reveal as="figure">
              <img src={zoningMap} alt="Urbanistični načrt in katastrske parcele" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="primeri" data-testid="examples">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">Dva primera</p>
            <h2>Od parcele do dovoljenja</h2>
            <p>
              Mupra ni arhitekturni studio. Objekt zasnuje nekdo drug; mi uredimo preverbo
              zemljišča, pogoje in dokumentacijo, da se zasnova lahko zakonito izvede.
            </p>
          </Reveal>
          <div className="example-grid">
            <Reveal as="article" className="example-card">
              <img src={exampleParcel} alt={examples[0].imageAlt} />
              <p className="eyebrow">{examples[0].kicker}</p>
              <h3>{examples[0].title}</h3>
              <p>{examples[0].text}</p>
            </Reveal>
            <Reveal as="article" className="example-card">
              <img src={examplePermit} alt={examples[1].imageAlt} />
              <p className="eyebrow">{examples[1].kicker}</p>
              <h3>{examples[1].title}</h3>
              <p>{examples[1].text}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="postopek" data-testid="pipeline">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">Gradbeni zakon · GZ</p>
            <h2>IZP → DGD → PZI → PID</h2>
            <p>
              Za gradnjo manj zahtevnega in zahtevnega objekta je potrebno izdelati idejno
              zasnovo za pridobitev projektnih in drugih pogojev (IZP), projektno dokumentacijo
              za pridobitev mnenj in gradbenega dovoljenja (DGD), projektno dokumentacijo za
              izvedbo gradnje (PZI) in projektno dokumentacijo izvedenih del (PID).
            </p>
          </Reveal>
          <Reveal as="figure" className="wide-photo">
            <img src={permitPlans} alt="Projektna dokumentacija in situacijski načrt z odmiki" />
          </Reveal>
          <ol className="pipeline">
            {pipeline.map((step, index) => (
              <Reveal as="li" key={step.code} className="pipeline-step">
                <span>0{index + 1}</span>
                <strong>{step.code}</strong>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="storitve" data-testid="services">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">Storitve</p>
            <h2>Dva stebra podjetja</h2>
          </Reveal>
          <div className="service-grid">
            <Reveal as="article" className="service-card">
              <img src={parcelStakes} alt="Zakoličena parcela pred pridobitvijo gradbenega dovoljenja" />
              <h3>{company.engineering.title}</h3>
              <p>{company.engineering.short}</p>
              <Link className="btn" to={company.engineering.path}>
                Več
              </Link>
            </Reveal>
            <Reveal as="article" className="service-card">
              <img src={smbOffice} alt="Pisarniška informacijska podpora za mala in srednja podjetja" />
              <h3>{company.computing.title}</h3>
              <p>{company.computing.short}</p>
              <Link className="btn" to={company.computing.path}>
                Več
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="kontakt" data-testid="contact-section">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">Maribor</p>
            <h2>{company.contactTitle}</h2>
          </Reveal>
          <Reveal as="figure" className="wide-photo">
            <img src={mariborDay} alt="Maribor ob Dravi v dnevni svetlobi" />
          </Reveal>
          <div className="contact-grid">
            <Reveal className="info-card">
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
            <Reveal className="info-card">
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
            </Reveal>
            <Reveal className="info-card badge-card">
              <img src={badge} alt="AAA 2024 Platinasta odličnost" />
              <p>Bonitetna odličnost AAA 2024</p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
