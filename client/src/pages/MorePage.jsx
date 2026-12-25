import { Link, useParams } from "react-router-dom";
import data from "../assets/data.js";
import permitPlans from "../assets/img/permit-plans.jpg";
import smbOffice from "../assets/img/smb-office.jpg";
import { company } from "../content/company.js";

export default function MorePage() {
  const { page } = useParams();
  const isEngineering = page?.includes("inziniring");
  const isComputing = page?.includes("racunalnistvo");
  const articles = data.data.filter((item) =>
    item.category.includes(isComputing ? "racunalnistvo" : "inziniring")
  );

  if (!isEngineering && !isComputing) {
    return (
      <section className="section page-hero">
        <div className="wrap">
          <h1>Stran ni najdena</h1>
          <p>Izberite Gradbeni inžiniring ali Računalništvo.</p>
          <Link to="/">Domov</Link>
        </div>
      </section>
    );
  }

  const service = isComputing ? company.computing : company.engineering;
  const image = isComputing ? smbOffice : permitPlans;
  const alt = isComputing
    ? "Informacijska podpora za mala in srednja podjetja"
    : "Projektna dokumentacija za gradbeno dovoljenje";

  return (
    <>
      <section className="section page-hero">
        <div className="wrap">
          <p className="eyebrow">Storitve</p>
          <h1>{service.title}</h1>
          <p className="lede">{service.long}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split-page">
          <figure className="page-figure">
            <img src={image} alt={alt} />
          </figure>
          <div className="article-stack">
            {articles.map((article) => (
              <article key={article.id} className="article-card">
                <h2>{article.title}</h2>
                <div dangerouslySetInnerHTML={{ __html: article.content }} />
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
