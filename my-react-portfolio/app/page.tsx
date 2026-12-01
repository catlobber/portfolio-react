import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">
            Computer science student building <span>useful things.</span>
          </h1>
          <p className="hero-description">
            I’m Darryl, an honors computer science student at the University of
            Memphis who enjoys solving hard problems, learning new technology,
            and building reliable software.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/projects">
              See my projects <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="hero-meta" aria-label="Availability" />
        </div>

        <div className="hero-visual">
          <div className="image-frame">
            <Image
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85"
              alt="A laptop showing code on a desk"
              width={1200}
              height={1121}
              priority
              unoptimized
            />
          </div>
        </div>
      </section>

      <section className="intro container" aria-labelledby="intro-title">
        <div className="intro-content">
          <h2 id="intro-title">
            Learning by doing,
            <br />
            <em>one project at a time.</em>
          </h2>
          <div className="intro-detail">
            <p>
              I like taking classes beyond the lecture slides and making things
              from scratch. My favorite projects sit at the intersection of
              software, systems, and a little bit of curiosity. I’m especially
              interested in full-stack development, AI tools, data, and
              computer vision.
            </p>
            <Link className="arrow-link" href="/experience">
              See what I’ve been up to <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="quick-links container" aria-label="Explore portfolio">
        <Link href="/projects" className="quick-link">
          <span className="quick-number">01</span>
          <span className="quick-title">Things I’ve built</span>
          <span className="quick-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
        <Link href="/skills" className="quick-link">
          <span className="quick-number">02</span>
          <span className="quick-title">Tools in my toolbox</span>
          <span className="quick-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
        <Link href="/contact" className="quick-link">
          <span className="quick-number">03</span>
          <span className="quick-title">Get in touch</span>
          <span className="quick-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
      </section>
    </main>
  );
}
