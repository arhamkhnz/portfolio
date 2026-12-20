import { tenderLayerUrl } from "@/config/project-links";
import { socialLinks } from "@/config/social-links";

import ProfileAvatar from "./profile-avatar";

export default function IntroductionSection() {
  return (
    <section id="portfolio-intro" className="flex flex-col gap-3 text-[15px] leading-6 text-pretty text-neutral-800">
      <ProfileAvatar />
      <h1 id="intro-heading" className="mt-2 font-normal">
        <span className="font-[450]">Hey, I&apos;m Arham.</span>
        <br />
        A software engineer trying to make software simpler. And yeah, learning a bit of design too.
      </h1>
      <div className="flex flex-col gap-3">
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
        <p>
          Find me on{" "}
          <a href={socialLinks.x} target="_blank" rel="noopener">
            X
          </a>
          ,{" "}
          <a href={socialLinks.github} target="_blank" rel="noopener">
            GitHub
          </a>{" "}
          or reach out via{" "}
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
      </div>
    </section>
  );
}
