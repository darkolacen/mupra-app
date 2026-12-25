import { Link, useParams } from "react-router-dom";
import data from "../assets/data.js";
import draftingTable from "../assets/img/drafting-table.jpg";
import studioInterior from "../assets/img/studio-interior.jpg";
import PermitExplorer from "../components/PermitExplorer.jsx";
import TiltCard from "../components/TiltCard.jsx";
import { computing, engineering } from "../content.js";

export default function MorePage() {
  const { page } = useParams();
  const isEngineering = page?.includes("inziniring");
  const isComputing = page?.includes("racunalnistvo");
  const computingArticles = data.data.filter((item) => item.category.includes("racunalnistvo"));

  if (!isEngineering && !isComputing) {
    return (
      <section className="section page-hero">
        <h1>Stran ni najdena</h1>
        <p>Izberite Gradbeni inžiniring ali Računalništvo.</p>
        <Link to="/">Domov</Link>
      </section>
    );
  }

  if (isComputing) {
    return (
      <>
        <section className="section page-hero">
          <p className="eyebrow">Storitve</p>
          <h1>{computing.title}</h1>
          <p>{computing.long}</p>
        </section>
        <section className="section split-section">
          <figure className="page-figure">
            <img src={studioInterior} alt="Informacijska podpora in projektantsko delo" />
          </figure>
          <div className="article-stack">
            {computingArticles.map((article) => (
              <TiltCard key={article.id} className="article-card">
                <h2>{article.title}</h2>
                <div dangerouslySetInnerHTML={{ __html: article.content }} />
              </TiltCard>
            ))}
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="section page-hero">
        <p className="eyebrow">Storitve</p>
        <h1>{engineering.title}</h1>
        <p>{engineering.long}</p>
      </section>
      <section className="section">
        <figure className="page-figure wide">
          <img src={draftingTable} alt="Projektna dokumentacija in arhitekturni model" />
        </figure>
      </section>
      <PermitExplorer />
    </>
  );
}
