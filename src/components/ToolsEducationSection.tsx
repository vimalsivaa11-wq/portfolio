import { EDUCATION, LANGUAGES, TOOL_GROUPS } from '../data/portfolioData';

export function ToolsEducationSection() {
  return (
    <section id="skills" className="section cv-auto" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">06 &amp; 07 · Skills, Tools &amp; Education</span>
            <h2 id="skills-heading" className="section-title">
              Platforms, AI Stack &amp; <span className="hl">Foundations</span>.
            </h2>
            <p className="section-subtitle">
              Hands-on proficiency across ad networks, SEO &amp; analytics suites, marketing
              automation, modern AI/LLM workflows, and creative tools.
            </p>
          </div>
        </div>

        <div className="tools-grid">
          {TOOL_GROUPS.map((group) => (
            <div className="tool-card" key={group.category}>
              <h3>{group.category}</h3>
              <div className="pill-wrap">
                {group.tools.map((tool) => (
                  <span className="pill" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="edu-grid">
          <div className="edu-card-list" aria-label="Education">
            {EDUCATION.map((edu) => (
              <div className="edu-item" key={edu.institution + edu.period}>
                <span className="edu-score">{edu.score}</span>
                <h4>{edu.institution}</h4>
                <p>{edu.degree}</p>
                <span className="edu-period">{edu.period}</span>
              </div>
            ))}
          </div>

          <aside className="lang-box" aria-label="Languages spoken">
            <h3>09 · Languages</h3>
            {LANGUAGES.map((lang) => (
              <div className="lang-row" key={lang.name}>
                <strong>{lang.name}</strong>
                <span>{lang.level}</span>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
