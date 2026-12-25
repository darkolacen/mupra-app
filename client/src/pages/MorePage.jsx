import { Link, useParams } from "react-router-dom";
import data from "../assets/data.js";
import { company } from "../content/company.js";
import desk from "../assets/img/mupra-engineering-desk.jpg";
import studio from "../assets/img/mupra-studio-office.jpg";
import survey from "../assets/img/mupra-parcel-survey.jpg";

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
        <p className="eyebrow">{isEngineering ? "Gradbeništvo" : "Informacijska podpora"}</p>
        <h1>{isEngineering ? company.engineeringTitle : company.computingTitle}</h1>
        <p className="lede">
          {isEngineering ? company.engineeringLong : company.computingLong}
        </p>
      </section>
      <section className="wrap section split">
        <figure className="side-photo">
          <img
            src={isEngineering ? survey : studio}
            alt={
              isEngineering
                ? "Zakoličena parcela pred projektiranjem"
                : "Studio za računalniško podporo"
            }
          />
          {isEngineering && (
            <img src={desk} alt="Projektna dokumentacija na mizi" />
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
