import { tenderLayerUrl } from "@/config/project-links";
import { socialLinks } from "@/config/social-links";

import ContactHighlight from "./contact-highlight";
import ProfileAvatar from "./profile-avatar";

export default function IntroductionSection() {
  return (
    <section id="portfolio-intro" className="flex flex-col gap-4 text-[15px] leading-6 text-pretty text-neutral-800">
      <ProfileAvatar />
      <div className="mt-1">
        <h1
          id="intro-heading"
          className="mb-1.5 text-base leading-[1.3] font-[450] tracking-[-0.015em] text-neutral-900"
        >
          Hey, I&apos;m Arham.
        </h1>
        <p>A software engineer trying to make software simpler. And yeah, learning a bit of design too.</p>
      </div>
      <div className="flex flex-col gap-4">
        <p>
          I started building websites in my teens. These days, I work on IoT + AI products, maintain a few open source
          projects and build things for fun.
        </p>
        <p>
          I&apos;m also building{" "}
          <a href={tenderLayerUrl} target="_blank" rel="noopener">
            TenderLayer
          </a>
          , my first desktop app, inspired by our family business (a story for another day).
        </p>
        <p>I&apos;m a bit of a nomad, currently back home in Bhopal.</p>
        <ContactHighlight>
          <p>
            Find me on{" "}
            <a href={socialLinks.x} target="_blank" rel="noopener">
              X
            </a>{" "}
            or{" "}
            <a href={socialLinks.github} target="_blank" rel="noopener">
              GitHub
            </a>
            , or reach out via{" "}
            <a href={socialLinks.email} target="_blank" rel="noopener">
              email
            </a>
            . I go by <span className="font-[450]">arhamkhnz</span> pretty much everywhere.
          </p>
          <p>
            You can also{" "}
            <a href={socialLinks.cal} target="_blank" rel="noopener">
              schedule a call
            </a>
            . Just a heads up, I&apos;m not very good at corporate buzzword bingo.
          </p>
        </ContactHighlight>
      </div>
    </section>
  );
}
