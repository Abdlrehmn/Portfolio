import { profile } from "@/data";
import { CurrentYear } from "@/components/layout/current-year";
import { SocialLinks } from "@/components/ui/social-links";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell footer-main">
        <a className="brand" href="#home" aria-label="Back to the home section">
          <span className="brand-mark">
            AK<span>.</span>
          </span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <p>
          {profile.title}
          <br />
          <span>Designed and developed with curiosity and care.</span>
        </p>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact ↗</a>
        </nav>

        <SocialLinks />
      </div>

      <div className="shell footer-bottom">
        <span>© <CurrentYear /> {profile.name.toUpperCase()}</span>
        <a href="#top">BACK TO TOP ↑</a>
        <span>MADE WITH CURIOSITY <i>✳</i></span>
      </div>
    </footer>
  );
}
