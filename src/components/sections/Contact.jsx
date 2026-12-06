import { useState } from "react";
import { FaEnvelope, FaLocationDot } from "react-icons/fa6";
import contact from "../../data/contact";
import profile from "../../data/profile";
import SectionTitle from "../ui/SectionTitle";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setStatus("");
    try {
      const formData = new FormData(form);
      const { name, email, message, _subject, _honey } = Object.fromEntries(
        formData.entries()
      );
      const payload = {
        name,
        email,
        message,
        _subject,
        _honey,
        _replyto: email,
      };
      const response = await fetch(contact.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok || result?.success === false) {
        throw new Error(result?.message || "The form service rejected the message.");
      }
      form.reset();
      setStatus("Thanks! Your message has been sent.");
    } catch (error) {
      const isNetworkError = error instanceof TypeError;
      setStatus(
        isNetworkError
          ? "Could not reach the form service. Check your connection, then try again."
          : error.message || "Sorry, the message could not be sent. Please try again later."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="section section--alt" aria-labelledby="contact-title">
      <div className="container">
        <SectionTitle id="contact-title">Get in <span className="text-primary">Touch</span></SectionTitle>
        <div className="row g-5">
          <div className="col-lg-5">
            <h3 className="contact__heading">Let’s talk</h3>
            <p className="contact__text">Have a project or opportunity in mind? Send me a message.</p>
            <ul className="contact__list list-unstyled">
              <li><FaLocationDot aria-hidden="true" /><span>{profile.location}</span></li>
              <li><FaEnvelope aria-hidden="true" /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            </ul>
          </div>
          <div className="col-lg-7">
            <form className="contact__form" onSubmit={handleSubmit}>
              <input className="contact__honey" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <input type="hidden" name="_subject" value={`Portfolio message for ${profile.name}`} />
              <div className="mb-3">
                <label className="form-label" htmlFor="contact-name">Your name</label>
                <input className="form-control" id="contact-name" name="name" autoComplete="name" required maxLength={100} />
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="contact-email">Email address</label>
                <input className="form-control" id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="contact-message">Message</label>
                <textarea className="form-control" id="contact-message" name="message" rows="5" required maxLength={5000} />
              </div>
              <button className="btn btn-primary" type="submit" disabled={sending}>
                {sending ? "Sending…" : "Send message"}
              </button>
              <p
                className={`contact__status ${status && !status.startsWith("Thanks!") ? "is-error" : ""}`}
                role="status"
                aria-live="polite"
              >
                {status}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
