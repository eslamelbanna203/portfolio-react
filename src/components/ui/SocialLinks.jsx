import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import profile from "../../data/profile";

const ICONS = { GitHub: FaGithub, LinkedIn: FaLinkedinIn, X: FaXTwitter };

export default function SocialLinks({ className = "" }) {
  return (
    <ul className={`social-links list-unstyled d-flex gap-2 mb-0 ${className}`}>
      {profile.socials.map(({ label, url }) => {
        const Icon = ICONS[label];
        if (!Icon) return null;
        return (
          <li key={label}>
            <a
              className="social-links__link"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
            >
              <Icon aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
