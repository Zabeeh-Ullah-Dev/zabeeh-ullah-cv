import {
  CERTIFICATIONS,
  EDUCATION_RECORDS,
  FEATURED_PROJECTS,
  LANGUAGES,
  OPEN_SOURCE,
  PROFILE,
  TECHNICAL_SKILL_CATEGORIES,
} from '../data/cvData';

const selectedProjects = ['axiom-code', 'ctxscan', 'fixnear', 'academic-portfolio']
  .map((id) => FEATURED_PROJECTS.find((project) => project.id === id))
  .filter((project) => project !== undefined);

function Heading({ title }: { title: string }) {
  return <h2>{title}</h2>;
}

export function AtsResumeDocument() {
  return (
    <article data-testid="ats-resume-document" className="ats-resume">
      <header>
        <h1>{PROFILE.name}</h1>
        <p className="ats-headline">Software Engineering | Full-Stack Web Development</p>
        <p>{PROFILE.fullLocation} | <a href={PROFILE.phoneHref}>{PROFILE.phoneDisplay}</a> | <a href={PROFILE.emailHref}>{PROFILE.email}</a></p>
        <p><a href={PROFILE.githubProfileUrl}>github.com/Zabeeh-Ullah-Dev</a> | <a href={PROFILE.linkedinProfileUrl}>linkedin.com/in/zabeeh-ullah-1b6094382</a> | <a href={PROFILE.portfolioUrl}>zabeeh-ullah.netlify.app</a></p>
      </header>
      <section>
        <Heading title="Professional Summary" />
        <p>{PROFILE.summary}</p>
      </section>
      <section>
        <Heading title="Technical Skills" />
        {TECHNICAL_SKILL_CATEGORIES.map(({ title, description }) => (
          <p key={title}><strong>{title}:</strong> {description}</p>
        ))}
      </section>
      <section>
        <Heading title="Open-Source Experience" />
        <h3>{OPEN_SOURCE.role} | December 2026</h3>
        <p>{OPEN_SOURCE.summary} <a href={OPEN_SOURCE.proofUrl}>Merged PRs</a></p>
        <ul>
          {OPEN_SOURCE.contributions.map(({ project, description, url }) => (
            <li key={project}><strong><a href={url}>{project}</a>:</strong> {description}</li>
          ))}
        </ul>
      </section>
      <section>
        <Heading title="Projects" />
        {selectedProjects.map((project) => (
          <div className="ats-project" key={project.id}>
            <h3>{project.title} | <a href={project.githubUrl}>GitHub</a></h3>
            <p className="ats-stack">{project.tags.join(', ')}</p>
            <ul>
              {(project.highlights ?? [project.description]).slice(0, project.id === 'axiom-code' ? 2 : 1).map((bullet) => <li key={bullet}>{bullet}</li>)}
            </ul>
          </div>
        ))}
      </section>
      <section>
        <Heading title="Education" />
        {EDUCATION_RECORDS.slice(0, 2).map((record) => (
          <div className="ats-project" key={record.degree}>
            <h3>{record.degree} | {record.period}</h3>
            <p>{record.institution}{record.summary ? ` | ${record.summary}` : ''}{record.marks ? ` | Score: ${record.marks}` : ''}</p>
          </div>
        ))}
      </section>
      <section>
        <Heading title="Certifications and Professional Development" />
        <p>{CERTIFICATIONS.map((cert) => `${cert.title} (${cert.issuer})`).join('; ')}.</p>
      </section>
      <section>
        <Heading title="Languages" />
        <p>{LANGUAGES.map(({ name, level }) => `${name}: ${level}`).join(' | ')}</p>
      </section>
    </article>
  );
}
