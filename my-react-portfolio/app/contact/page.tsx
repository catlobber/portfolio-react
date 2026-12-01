import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Darryl Eason.",
};

export default function ContactPage() {
  return (
    <main className="page-main container">
      <div className="page-heading">
        <h1>
          Have a question? <span><br />Let’s Connect!</span>
        </h1>
        <p>
          I’m happy to talk about software engineering, internships, projects,
          or technology.
        </p>
      </div>
      <div className="contact-layout">
        <section className="contact-details" aria-labelledby="contact-info-title">
          <h2 id="contact-info-title">Find me online</h2>
          <p>
            Email is usually the easiest way to reach me. I’ll get back to you
            as soon as I can.
          </p>
          <p>
            <a href="tel:+19014865605">901-486-5605</a>
          </p>
          <p>
            <a href="mailto:darryleason4@gmail.com">darryleason4@gmail.com</a>
          </p>
          <p>
            <a href="https://github.com/">
              GitHub profile
            </a>
          </p>
          <p>
            <a href="https://drive.google.com/file/d/1vliIM33KEfGHJirYSNNbIy0bOtEhf_0j/view?usp=drive_link">
              My resume
            </a>
          </p>
          <p>
            <a href="https://www.linkedin.com/in/darryl-eason-069608355/">
              LinkedIn profile
            </a>
          </p>
        </section>
        <ContactForm />
      </div>
    </main>
  );
}
