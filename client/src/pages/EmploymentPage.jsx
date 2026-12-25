import { company } from "../data/company.js";
import Reveal from "../components/Reveal.jsx";

export default function EmploymentPage() {
  const job = company.employment;

  return (
    <section className="section section--paper page-offset">
      <Reveal className="section__intro">
        <p className="eyebrow">Kariera</p>
        <h1>{job.title}</h1>
      </Reveal>
      <Reveal className="job-copy">
        <h3>{job.conditionsTitle}</h3>
        <ul>
          {job.conditions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h4>{job.tasksTitle}</h4>
        <ul>
          {job.tasks.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h4>{job.expectTitle}</h4>
        <ul>
          {job.expect.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h4>{job.advantageTitle}</h4>
        <ul>
          {job.advantages.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h4>{job.duration}</h4>
        <h4>{job.probation}</h4>
        <p>
          {job.apply}
          <br />
          <a href={`mailto:${job.applyEmail}`}>{job.applyEmail}</a>
        </p>
      </Reveal>
    </section>
  );
}
