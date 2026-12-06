import profile from "../../data/profile";
import SectionTitle from "../ui/SectionTitle";

export default function About() {
  const details = [
    { label: "Location", value: profile.location },
    profile.email && {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
  ].filter(Boolean);

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionTitle id="about-title">
          About <span className="text-primary">Me</span>
        </SectionTitle>

        <div className="row g-5">
          <div className="col-lg-8">
            <h3 className="about__heading">
              I'm <span className="text-primary">{profile.name}</span>, a{" "}
              {profile.role}
            </h3>
            {profile.summary.map((paragraph) => (
              <p key={paragraph} className="about__text">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="col-lg-4">
            <dl className="about__details">
              {details.map(({ label, value, href }) => (
                <div key={label} className="about__item">
                  <dt className="about__label">{label}</dt>
                  <dd className="about__value">
                    {href ? <a href={href}>{value}</a> : value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
