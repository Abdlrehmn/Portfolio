import { profile } from "@/data";
import { Reveal } from "@/components/animations/reveal";

export function AboutSection() {
  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="shell">
        <Reveal className="section-heading">
          <p className="eyebrow">01 — A LITTLE ABOUT ME</p>
          <h2 id="about-title">
            Beyond the
            <br />
            <span className="muted-heading">code.</span>
          </h2>
        </Reveal>

        <div className="about-grid">
          <Reveal className="portrait-card">
            <div className="portrait-frame" aria-hidden="true">
              <span className="portrait-initials">
                AK<span>.</span>
              </span>
              <span className="portrait-corner corner-tl" />
              <span className="portrait-corner corner-br" />
            </div>
            <span className="portrait-caption">A WORK IN PROGRESS — JUST LIKE MY JOURNEY</span>
          </Reveal>

          <Reveal className="about-copy">
            <p className="lead">{profile.aboutLead}</p>
            <p>{profile.aboutCurrent}</p>

            <div className="profile-facts">
              <div>
                <span>LOCATION</span>
                <strong>{profile.location}</strong>
              </div>
              <div>
                <span>CAREER STAGE</span>
                <strong>Early career</strong>
              </div>
              <div>
                <span>EDUCATION</span>
                <strong>{profile.education}</strong>
              </div>
              <div>
                <span>FOCUS</span>
                <strong>AI + Software</strong>
              </div>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
