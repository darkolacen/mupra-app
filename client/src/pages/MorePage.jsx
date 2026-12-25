import { Link, useParams } from "react-router-dom";
import data from "../assets/data.js";
import { company, permittingLead } from "../content/company.js";
import survey from "../assets/img/mupra-parcel-survey.jpg";
import sitePlan from "../assets/img/mupra-site-plan.jpg";
import permitDiagram from "../assets/img/mupra-permit-diagram.svg";
import smbIt from "../assets/img/mupra-smb-it.jpg";

export default function MorePage() {
  const { page } = useParams();
  const isEngineering = page?.includes("inziniring");
  const isComputing = page?.includes("racunalnistvo");
  const articles = data.data.filter((article) =>
    isEngineering
      ? article.category.includes("inziniring")
      : isComputing
        ? article.category.includes("racunalnistvo")
        : false
  );

  if (!isEngineering && !isComputing) {
    return (
      <section className="wrap section">
        <h1>Stran ni najdena</h1>
        <Link to="/">Nazaj na Domov</Link>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">
          {isEngineering ? "Dovoljenja in umestitev v prostor" : "Informacijska podpora"}
        </p>
        <h1>{isEngineering ? company.engineeringTitle : company.computingTitle}</h1>
        <p className="lede">
          {isEngineering ? company.engineeringLong : company.computingLong}
        </p>
        {isEngineering && <p className="lede">{permittingLead}</p>}
      </section>
      <section className="wrap section split">
        <figure className="side-photo">
          <img
            src={isEngineering ? survey : smbIt}
            alt={
              isEngineering
                ? "Zakoličena parcela pred pridobitvijo dovoljenj"
                : "Informacijska podpora za mala in srednja podjetja"
            }
          />
          {isEngineering && (
            <>
              <img src={sitePlan} alt="Prostorski načrt z namensko rabo" />
              <img
                src={permitDiagram}
                alt="Dokumentacija IZP, DGD, mnenja, PZI in PID"
              />
            </>
          )}
        </figure>
        <div className="article-stack">
          {articles.map((article) => (
            <details key={article.id} className="article" open={articles.length === 1}>
              <summary>{article.title}</summary>
              <div
                className="article-body"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
