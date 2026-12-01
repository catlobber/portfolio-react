import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interests",
  description: "Personal interests of Darryl Eason.",
};

const interests = [
  {
    title: "Photography",
    description:
      "I enjoy finding interesting light and documenting everyday campus life.",
  },
  {
    title: "Video games",
    description:
      "Strategy games are a fun way to practice thinking several steps ahead.",
  },
  {
    title: "Cooking",
    description:
      "I enjoy experimenting with new recipes and learning different cuisines.",
  },
  {
    title: "Learning languages",
    description:
      "Currently practicing conversational Japanese, one flashcard at a time.",
  },
];

export default function InterestsPage() {
  return (
    <main className="page-main container">
      <div className="page-heading">
        <h1>
          Things that keep me <span>curious.</span>
        </h1>
        <p>
          A few non-technical interests that keep my brain refreshed and give me
          good excuses to go outside.
        </p>
      </div>
      <section className="content-grid" aria-label="Interests">
        {interests.map(({ title, description }) => (
          <article className="content-card" key={title}>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
