import { about, home, profile } from "@/data/site";
import { BrandRing } from "./brand-ring";
import { RollLink } from "./roll-link";

export function ProfilePanel({ experience = false }: { experience?: boolean }) {
  const content = experience ? about : profile;
  return (
    <section className={`profile-panel dark ${experience ? "experience-panel" : ""}`} aria-label={experience ? about.experienceHeading : home.heading}>
      <div className="profile-columns">
        <div className="profile-main">
          <h2 className="mono label">{experience ? about.experienceHeading : home.heading}</h2>
          {experience ? (
            <dl className="experience-list" data-reveal>
              {about.experience.map(({ role, period }) => (
                <div key={role}><dt>{role}</dt><dd className="mono">{period}</dd></div>
              ))}
            </dl>
          ) : <p data-reveal>{home.summary.map(({ text, emphasis }) => emphasis ? <strong key={text}>{text}</strong> : <span key={text}>{text}</span>)}</p>}
        </div>
        {[content.services, content.industries].map(({ label, values }) => (
          <div key={label}>
            <h2 className="mono label">{label}</h2>
            <ul data-reveal>{values.map((value) => <li key={value}>{value}</li>)}</ul>
          </div>
        ))}
      </div>
      <BrandRing names={experience ? about.brands : undefined} />
      <RollLink className="mono" link={experience ? about.cta : home.cta} />
    </section>
  );
}
