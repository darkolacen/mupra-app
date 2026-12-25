import { employment } from "../content/company.js";

export default function EmploymentPage() {
  return (
    <section className="section page-hero">
      <div className="wrap employment">
        <p className="eyebrow">Kariera</p>
        <h1>{employment.title}</h1>
        <h2>{employment.conditionsTitle}</h2>
        <ul>
          {employment.conditions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2>{employment.dutiesTitle}</h2>
        <ul>
          {employment.duties.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2>{employment.expectTitle}</h2>
        <ul>
          {employment.expect.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2>{employment.preferenceTitle}</h2>
        <ul>
          {employment.preference.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>{employment.duration}</p>
        <p>{employment.probation}</p>
        <p>
          {employment.apply}
          <br />
          <a href={`mailto:${employment.applyEmail}`}>{employment.applyEmail}</a>
        </p>
      </div>
    </section>
  );
}
