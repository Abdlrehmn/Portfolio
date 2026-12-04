import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/data";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { Reveal } from "@/components/animations/reveal";
import { HeroVisual } from "@/components/visuals/hero-visual";

export function HeroSection() {
  const [firstName, ...restOfName] = profile.name.split(" ");

  return <section className="hero shell section" id="home" aria-labelledby="hero-title">
    <StaggerContainer className="hero-copy">
      <StaggerItem><p className="eyebrow"><span className="status-dot" /> AI ENGINEER <span className="eyebrow-divider">/</span> DEVELOPER</p></StaggerItem>
      <StaggerItem><h1 id="hero-title">Hi, I’m {firstName}<br />{restOfName.join(" ")}<span className="accent">.</span></h1></StaggerItem>
      <StaggerItem><p className="hero-role"><span className="role-line" />{profile.title}</p></StaggerItem>
      <StaggerItem><p className="hero-subtitle">Building intelligent<br className="desktop-break" /> digital experiences.</p></StaggerItem>
      <StaggerItem><p className="hero-description">{profile.heroDescription}</p></StaggerItem>
      <StaggerItem><div className="hero-actions"><a className="button button-primary" href="#projects">Explore My Work <ArrowDownRight size={15} aria-hidden="true" /></a><a className="button button-quiet" href="#contact">Contact Me <ArrowUpRight size={14} aria-hidden="true" /></a></div></StaggerItem>
      <StaggerItem><div className="hero-foot"><span className="availability"><span className="availability-dot" /> Learning. Building. Growing.</span><span className="location-label">BASED IN {profile.location.toUpperCase()} <ArrowUpRight size={11} aria-hidden="true" /></span></div></StaggerItem>
    </StaggerContainer>
    <Reveal className="hero-visual-reveal"><HeroVisual /></Reveal>
    <a className="scroll-hint" href="#about"><span>SCROLL TO EXPLORE</span><i aria-hidden="true" /></a>
  </section>;
}
