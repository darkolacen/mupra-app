import { Link, useParams } from "react-router-dom";
import PermitGuide from "../components/PermitGuide.jsx";
import Reveal from "../components/Reveal.jsx";
import { company } from "../data/company.js";
import zoningArt from "../assets/svg/zoning-map.svg";
import computingArt from "../assets/svg/smb-it.svg";

export default function MorePage() {
  const { page } = useParams();
  const isEngineering = page?.includes("inziniring");
  const isComputing = page?.includes("racunalnistvo");
  const pillar = isEngineering ? company.engineering : isComputing ? company.computing : null;

  return (
    <section className="section page-offset">
      <Reveal className="section__intro">
        <p className="eyebrow">Mupra d.o.o.</p>
        <h1>{pillar ? pillar.title : "Mupra d.o.o."}</h1>
        {pillar ? <p>{pillar.long}</p> : <p>Stran ni najdena.</p>}
      </Reveal>
      {pillar ? (
        <Reveal className="page-figure">
          <img
            src={isEngineering ? zoningArt : computingArt}
            alt={isEngineering ? "Prostorski pogoji in dovoljenja" : "Računalniška podpora podjetjem"}
          />
        </Reveal>
      ) : null}
      {isEngineering ? <PermitGuide heading="Gradbena dovoljenja in dokumentacija" /> : null}
      {isComputing ? (
        <PermitGuide category="racunalnistvo" heading="Računalništvo za mala in srednja podjetja" />
      ) : null}
      <p className="section__note">
        <Link to="/">Nazaj na začetek</Link>
      </p>
    </section>
  );
}
