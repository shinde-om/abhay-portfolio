import { profile } from "@/data/profile";
import { Icon, Section, Tags } from "../ui";

export default function Projects() {
  const projects = [...profile.projects].sort((a, b) => b.year - a.year);
  return (
    <Section title="Projects" aside={<span className="muted small">{projects.length} published</span>}>
      <div className="cards">
        {projects.map((p) => {
          const Wrapper = p.link ? "a" : "div";
          return (
            <Wrapper
              key={p.name}
              className={`card${p.link ? " card-link" : ""}`}
              {...(p.link ? { href: p.link, target: "_blank", rel: "noreferrer" } : {})}
            >
              <div className="card-top">
                <span className="chip-ticker">{p.ticker}</span>
                <span className="muted small">{p.year}</span>
                {p.link && (
                  <span className="card-ext" aria-hidden>
                    <Icon name="external" size={15} />
                  </span>
                )}
              </div>
              <h3 className="card-title">{p.name}</h3>
              <p className="card-desc">{p.description}</p>
              {p.metric && (
                <div className="card-metric">
                  <span className="card-metric-val">{p.metric.value}</span>
                  <span className="muted small">{p.metric.label}</span>
                </div>
              )}
              <Tags items={p.tags} />
            </Wrapper>
          );
        })}
      </div>
    </Section>
  );
}
