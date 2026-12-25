import { useMemo, useState } from "react";
import data from "../assets/data.js";

const TABS = [
  { id: "vse", label: "Vse" },
  { id: "dovoljenja", label: "Dovoljenja" },
  { id: "dokumentacija", label: "IZP · DGD · PZI · PID" },
  { id: "parcela", label: "Parcela" },
  { id: "vloga", label: "Vloga" },
  { id: "povezave", label: "Povezave" },
];

const TAB_BY_ID = {
  9: "dovoljenja",
  10: "dovoljenja",
  11: "dovoljenja",
  12: "parcela",
  13: "dokumentacija",
  14: "vloga",
  15: "povezave",
};

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export default function PermitExplorer() {
  const [tab, setTab] = useState("vse");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(13);

  const articles = useMemo(
    () => data.data.filter((item) => item.category.includes("inziniring")),
    []
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return articles.filter((item) => {
      const matchesTab = tab === "vse" || TAB_BY_ID[item.id] === tab;
      if (!matchesTab) return false;
      if (!needle) return true;
      const haystack = `${item.title} ${stripHtml(item.content)}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [articles, query, tab]);

  return (
    <section className="permit-explorer" data-testid="permit-explorer" id="vodnik">
      <div className="section-heading">
        <p className="eyebrow">Gradbena zakonodaja</p>
        <h2>Vodnik po dovoljenjih in dokumentaciji</h2>
        <p>
          Preglejte postopke za gradbeno dovoljenje, projektno dokumentacijo IZP, DGD, PZI in PID,
          preverjanje parcele ter uradne slovenske povezave.
        </p>
      </div>

      <div className="permit-toolbar">
        <label className="permit-search">
          <span>Iskanje</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="npr. DGD, parcela, uporabno dovoljenje"
          />
        </label>
        <div className="permit-tabs" role="tablist" aria-label="Filtri vodnika">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              className={tab === item.id ? "is-active" : ""}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="permit-list">
        {filtered.length === 0 && (
          <p className="permit-empty">Ni zadetkov za izbrani filter. Poskusite z drugim izrazom.</p>
        )}
        {filtered.map((item) => {
          const open = openId === item.id;
          return (
            <article key={item.id} className={`permit-item ${open ? "is-open" : ""}`}>
              <button
                type="button"
                className="permit-item-toggle"
                aria-expanded={open}
                onClick={() => setOpenId(open ? null : item.id)}
              >
                <span>{item.title}</span>
                <span className="permit-item-icon">{open ? "–" : "+"}</span>
              </button>
              {open && (
                <div
                  className="permit-item-body"
                  dangerouslySetInnerHTML={{ __html: item.content }}
                />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
