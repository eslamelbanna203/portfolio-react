import { FaDownload } from "react-icons/fa6";
import profile from "../../data/profile";
import useTyped from "../../hooks/useTyped";
import SocialLinks from "../ui/SocialLinks";

export default function Hero() {
  const typed = useTyped(profile.typedRoles);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-7 order-2 order-lg-1 text-center text-lg-start">
            <p className="hero__eyebrow">Hi there, I'm</p>
            <h1 className="hero__name">{profile.name}</h1>

            <p className="hero__title">
              <span className="visually-hidden">{profile.role}</span>
              <span aria-hidden="true">{typed}</span>
              <span className="hero__cursor" aria-hidden="true">
                |
              </span>
            </p>

            <p className="hero__headline">{profile.headline}</p>

            <SocialLinks className="justify-content-center justify-content-lg-start mt-4 mb-5" />

            <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start">
              <a className="btn btn-primary" href="#about">
                About Me
              </a>
              {profile.cvUrl && (
                <a className="btn btn-outline-primary" href={profile.cvUrl} download>
                  <FaDownload className="me-2" aria-hidden="true" />
                  Download CV
                </a>
              )}
            </div>
          </div>

          <div className="col-lg-5 order-1 order-lg-2 text-center">
            <img
              className="hero__image"
              src={`${import.meta.env.BASE_URL}images/profile.png`}
              alt={`${profile.name} portrait`}
              width="400"
              height="400"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
