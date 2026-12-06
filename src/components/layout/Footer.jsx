import profile from "../../data/profile";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="site-footer__text">© {currentYear} {profile.name}. Built with React.</p>
      </div>
    </footer>
  );
}
