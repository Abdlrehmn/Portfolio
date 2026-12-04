import { profile } from "@/data";
import { Reveal } from "@/components/animations/reveal";

export function AboutSection() {
  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="shell">
        <Reveal className="section-heading"><p className="eyebrow">01 — A LITTLE ABOUT ME</p><h2 id="about-title">Beyond the<br /><span className="muted-heading">code.</span></h2></Reveal>
        <div className="about-grid">
          <Reveal className="portrait-card" aria-label="Profile photo placeholder"><div className="portrait-frame"><span className="portrait-initials">AK<span>.</span></span><span className="portrait-corner corner-tl" /><span className="portrait-corner corner-br" /></div><span className="portrait-caption">A WORK IN PROGRESS — JUST LIKE MY JOURNEY</span></Reveal>
          <Reveal className="about-copy"><p className="lead">{profile.aboutLead}</p><p>I’m {profile.name}, an aspiring {profile.title} from {profile.location}. I’m interested in the intersection of artificial intelligence and software development.</p><p>Currently, I’m gaining practical experience as an {profile.role} at <strong>{profile.company}</strong>. {profile.aboutCurrent}</p><p>{profile.aboutGoal}</p><div className="profile-facts"><div><span>LOCATION</span><strong>{profile.location}</strong></div><div><span>CURRENTLY</span><strong>{profile.role}</strong></div><div><span>EDUCATION</span><strong>{profile.education}</strong></div><div><span>FOCUS</span><strong>AI + Software</strong></div></div></Reveal>
        </div>
        <Reveal className="interest-strip"><span className="interest-label">CURIOUS ABOUT</span><div className="interest-items"><span>Artificial intelligence</span><i>✳</i><span>Agentic systems</span><i>✳</i><span>Intelligent automation</span><i>✳</i><span>Practical software</span></div></Reveal>
      </div>
    </section>
  );
}
