import { employment } from "../content.js";

export default function EmploymentPage() {
  return (
    <section className="section employment-page" data-testid="employment-page">
      <div className="section-heading">
        <p className="eyebrow">Kariera</p>
        <h1>{employment.title}</h1>
      </div>
      <div className="employment-copy">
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
        <h2>{employment.duration}</h2>
        <h2>{employment.probation}</h2>
        <p className="apply-line">
          {employment.apply}
          <br />
          <a href={`mailto:${employment.applyEmail}`}>{employment.applyEmail}</a>
        </p>
      </div>
    </section>
  );
}
