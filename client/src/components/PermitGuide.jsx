import { useMemo, useState } from "react";
import data from "../assets/data.js";
import { pipeline } from "../data/company.js";

export default function PermitGuide({ category = "inziniring", heading = "Vodnik IZP / DGD / PZI / PID" }) {
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(null);

  const articles = useMemo(() => {
    const source = data.data.filter((item) => item.category.includes(category));
    const needle = query.trim().toLowerCase();
    if (!needle) return source;
    return source.filter((item) => {
      const haystack = `${item.title} ${item.content}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [category, query]);

  return (
    <div className="permit-guide" data-testid="permit-guide">
      <div className="permit-guide__head">
        <div>
          <p className="eyebrow">Projektna dokumentacija</p>
          <h2>{heading}</h2>
        </div>
        <label className="search-field">
          <span>Išči po vodniku</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="IZP, DGD, parcela, mnenja…"
            data-testid="permit-search"
          />
        </label>
      </div>

      {category === "inziniring" ? (
        <ol className="doc-pills">
          {pipeline.map((step) => (
            <li key={step.code}>
              <strong>{step.code}</strong>
              <span>{step.title}</span>
            </li>
          ))}
        </ol>
      ) : null}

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
        {!articles.length ? <p className="muted">Ni zadetkov za ta iskalni niz.</p> : null}
      </div>
    </div>
  );
}
