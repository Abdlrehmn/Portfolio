import { Code2, Mail, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/data";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { ContactForm } from "@/components/sections/contact-form";
import { ContactCard } from "@/components/ui/contact-card";
import { Reveal } from "@/components/animations/reveal";

export function ContactSection() {
  const githubUsername = new URL(contact.github).pathname.replaceAll("/", "");

  return (
    <section className="contact section" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <Reveal className="contact-panel">
          <div className="contact-orb" aria-hidden="true" />

          <div className="contact-copy">
            <p className="eyebrow">07 — YOUR TURN</p>
            <h2 id="contact-title">
              Have an idea?
              <br />
              <span>Let&apos;s build something.</span>
            </h2>
            <p>
              I&apos;m interested in connecting with developers, discussing new ideas, and finding
              opportunities to learn and collaborate on meaningful work.
            </p>
          </div>

          <ContactForm />

          <StaggerContainer className="contact-methods" role="group" aria-label="Contact options">
            <StaggerItem className="contact-card-motion">
              <ContactCard
                label="Email"
                value={contact.email}
                href={`mailto:${contact.email}`}
                description="Send me a note"
                Icon={Mail}
              />
            </StaggerItem>
            <StaggerItem className="contact-card-motion">
              <ContactCard
                label="Phone"
                value={contact.phone}
                href={contact.phoneHref}
                description="Call or save my number"
                Icon={Phone}
              />
            </StaggerItem>
            <StaggerItem className="contact-card-motion">
              <ContactCard
                label="WhatsApp"
                value="Message me"
                href={contact.whatsapp}
                description="Continue on WhatsApp"
                Icon={MessageCircle}
                external
              />
            </StaggerItem>
            <StaggerItem className="contact-card-motion">
              <ContactCard
                label="GitHub"
                value={githubUsername}
                href={contact.github}
                description="Visit my profile"
                Icon={Code2}
                external
              />
            </StaggerItem>
          </StaggerContainer>
        </Reveal>
      </div>
    </section>
  );
}
