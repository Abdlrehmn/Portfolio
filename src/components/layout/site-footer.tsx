import { profile } from "@/data";
import { CurrentYear } from "@/components/layout/current-year";
import { SocialLinks } from "@/components/ui/social-links";

export function SiteFooter() {
  return <footer className="footer"><div className="shell footer-main"><a className="brand" href="#home"><span className="brand-mark">AK<span>.</span></span><span className="brand-name">{profile.name}</span></a><p>{profile.title}<br /><span>Designed &amp; developed with curiosity and passion.</span></p><div className="footer-links"><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact ↗</a></div><SocialLinks /></div><div className="shell footer-bottom"><span>© <span><CurrentYear /></span> {profile.name.toUpperCase()}</span><a href="#top">BACK TO TOP ↑</a><span>MADE WITH CURIOSITY <i>✳</i></span></div></footer>;
}
