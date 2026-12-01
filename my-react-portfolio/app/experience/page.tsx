import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description: "Education and experience for Darryl Eason.",
};

export default function ExperiencePage() {
  return (
    <main className="page-main container">
      <div className="page-heading">
        <h1>
          Learning, working, <span>growing.</span>
        </h1>
        <p>
          My education and internship experience have given me a foundation in
          software engineering, databases, AI tools, and systems.
        </p>
      </div>
      <section className="timeline" aria-label="Experience timeline">
        <article className="timeline-item">
          <time dateTime="2026-06">Jun. 2026 — Aug. 2026</time>
          <div>
            <h2>IT Intern · First Horizon National Corporation</h2>
            <p>
              Developed a full-stack Blazor application with C#, .NET, and MSSQL
              to compare and validate more than 149 million records during a
              legacy database migration. Designed an agentic MCP server for
              automated document analysis, reducing analysis time by 30%, and
              debugged more than 10 critical production bugs.
            </p>
          </div>
        </article>
        <article className="timeline-item">
          <time dateTime="2022-09">Aug. 2022 — Dec. 2026</time>
          <div>
            <h2>B.S. Computer Science, With Honors</h2>
            <p>
              University of Memphis · Expected graduation December 2026 · GPA:
              3.95.
            </p>
          </div>
        </article>
      </section>
      <section className="content-card" aria-labelledby="coursework-title">
        <h2 id="coursework-title">Relevant coursework</h2>
        <table className="data-table">
          <caption>Computer science courses from my degree program.</caption>
          <thead>
            <tr>
              <th scope="col">Course area</th>
              <th scope="col">Selected coursework</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Software</td>
              <td>
                Intro to Web Development, AI Software Development, Software
                Engineering
              </td>
            </tr>
            <tr>
              <td>Algorithms</td>
              <td>
                Design and Analysis of Algorithms, Data Structures and
                Algorithms
              </td>
            </tr>
            <tr>
              <td>Systems</td>
              <td>Computer Organization and Architecture</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  );
}
