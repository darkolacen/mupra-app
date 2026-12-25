import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import data from "../assets/data.js";
import { company } from "../data/company.js";
import Reveal from "../components/Reveal.jsx";

function ArticleList({ articles }) {
  const [openId, setOpenId] = useState(articles[0]?.id ?? null);

  return (
    <div className="accordion">
      {articles.map((article) => {
        const open = openId === article.id;
        return (
          <article key={article.id} className={`accordion__item ${open ? "is-open" : ""}`}>
            <button
              type="button"
              className="accordion__summary"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : article.id)}
            >
              {article.title}
            </button>
            {open ? (
              <div
                className="accordion__body"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            ) : null}
          </article>
        );
      })}
    </div>
  );
}

export default function MorePage() {
  const { page } = useParams();
  const isEngineering = page?.includes("inziniring");
  const isComputing = page?.includes("racunalnistvo");

  const articles = useMemo(() => {
    if (isEngineering) return data.data.filter((item) => item.category.includes("inziniring"));
    if (isComputing) return data.data.filter((item) => item.category.includes("racunalnistvo"));
    return [];
  }, [isEngineering, isComputing]);

  const pillar = isEngineering ? company.engineering : isComputing ? company.computing : null;

  return (
    <section className="section section--paper page-offset">
      <Reveal className="section__intro">
        <p className="eyebrow">Mupra d.o.o.</p>
        <h1>{pillar ? pillar.title : "Mupra d.o.o."}</h1>
        {pillar ? <p>{pillar.long}</p> : <p>Stran ni najdena.</p>}
      </Reveal>
      {articles.length ? <ArticleList articles={articles} /> : null}
      <p className="section__note">
        <Link to="/">Nazaj na začetek</Link>
      </p>
    </section>
  );
}
