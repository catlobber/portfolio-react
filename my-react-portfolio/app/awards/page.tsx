import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Awards",
  description: "Awards and accomplishments for Darryl Eason.",
};

const awards = [
  {
    title: "Graduated With Honors & 3.95 GPA",
    description:
      "Completed a B.S. in Computer Science with honors at the University of Memphis.",
    detail: "December 2026",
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
          Achievements I’m <span>Proud Of.</span>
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
