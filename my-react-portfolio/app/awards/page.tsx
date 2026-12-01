import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Awards",
  description: "Awards and accomplishments for Darryl Eason.",
};

const awards = [
  {
    title: "With Honors",
    description:
      "Working toward a Bachelor of Science in Computer Science with honors at the University of Memphis.",
    detail: "Expected graduation · December 2026",
  },
  {
    title: "3.95 GPA",
    description:
      "Maintaining a strong academic record while completing coursework in algorithms, software engineering, AI, and systems.",
    detail: "University of Memphis",
  },
  {
    title: "149M+ records validated",
    description:
      "Built software to compare and validate more than 149 million records during a legacy database migration.",
    detail: "First Horizon National Corporation · 2026",
  },
];

export default function AwardsPage() {
  return (
    <main className="page-main container">
      <div className="page-heading">
        <h1>
          Achievements I’m <span>proud of.</span>
        </h1>
        <p>
          A few accomplishments from my computer science education and
          technical work.
        </p>
      </div>
      <section className="content-grid" aria-label="Awards and accomplishments">
        {awards.map(({ title, description, detail }) => (
          <article className="content-card" key={title}>
            <h2>{title}</h2>
            <p>{description}</p>
            <p>
              <strong>{detail}</strong>
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
