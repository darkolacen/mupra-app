import { Link, useParams } from "react-router-dom";
import data from "../assets/data.js";
import permitPlans from "../assets/img/permit-plans.jpg";
import smbOffice from "../assets/img/smb-office.jpg";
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
            <img src={smbOffice} alt="Informacijska podpora za mala in srednja podjetja" />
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
          <img src={permitPlans} alt="Projektna dokumentacija in situacijski načrt parcele" />
        </figure>
      </section>
      <PermitExplorer />
    </>
  );
}
