import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills",
  description: "Technical skills and tools used by Darryl Eason.",
};

const skillGroups = [
  {
    title: "Languages",
    items: [
      "Python",
      "C++",
      "C#",
      "Ruby",
      "JavaScript / JSX",
      "HTML / CSS",
      "T-SQL / MSSQL",
    ],
  },
  {
    title: "Frameworks & APIs",
    items: [
      "Django",
      "React",
      "Claude/Copilot",
      "Ruby on Rails",
      "REST / SOAP APIs",
      "Prompt engineering",
      "VS Code",
    ],
  },
  {
    title: "Tools & platforms",
    items: [
      "Git",
      "Unix",
      "Docker",
      "Linux",
      "Databricks",
      "Microsoft SQL Server",
      ".NET",
    ],
  },
];

export default function SkillsPage() {
  return (
    <main className="page-main container">
      <div className="page-heading">
        <h1>
          Tools I use to <span>craft software.</span>
        </h1>
        <p>
          A practical mix of languages, frameworks, databases, and developer
          tools from my coursework and internship.
        </p>
      </div>
      <section className="content-grid" aria-label="Skills categories">
        {skillGroups.map(({ title, items }) => (
          <article className="content-card" key={title}>
            <h2>{title}</h2>
            <ul className="tag-list">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
        <article className="content-card">
          <h2>Education snapshot</h2>
          <p>
            B.S. in Computer Science, with honors, at the University of Memphis.
            Expected graduation: December 2026. Current GPA: 3.95.
          </p>
        </article>
      </section>
    </main>
  );
}
