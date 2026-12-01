import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected software projects by Darryl Eason.",
};

const projects = [
  {
    title: "Driver Monitoring System",
    description:
      "Collaborating on a four-person team to improve real-time distracted-driving detection with computer vision, simulated driving data, MediaPipe, and OpenCV.",
    technologies: ["Python", "BeamNG", "MediaPipe", "OpenCV"],
  },
  {
    title: "Ecommerce Web App",
    description:
      "Led a four-person team building a cloud-based instrument marketplace designed to scale to more than 600,000 users.",
    technologies: ["Ruby on Rails", "AWS", "Stripe", "JavaScript"],
  },
  {
    title: "JRPG Video Game",
    description:
      "Collaborated on a JRPG built in C++ and SFML without a pre-existing game engine, including a stack-based game-state manager.",
    technologies: ["C++", "SFML", "Redis"],
  },
  {
    title: "Kinematik Instant Messenger",
    description:
      "Built a real-time full-stack chat app with Django and React, including WebSocket connections, REST APIs, and Redis-backed persistence.",
    technologies: ["Django", "React", "Python", "Redis"],
  },
];

export default function ProjectsPage() {
  return (
    <main className="page-main container">
      <div className="page-heading">
        <h1>
          Projects I’m <span>proud of.</span>
        </h1>
        <p>
          Coursework and team projects spanning computer vision, e-commerce,
          game development, and web socket architecture.
        </p>
      </div>
      <section className="content-grid" aria-label="Project list">
        {projects.map(({ title, description, technologies }) => (
          <article className="content-card project-card" key={title}>
            <h2>{title}</h2>
            <p>{description}</p>
            <ul className="tag-list">
              {technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
            <Link className="card-link" href="/contact">
              Ask me about it →
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
