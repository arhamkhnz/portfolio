import { socialLinks } from "@/config/social-links";

import ProfileAvatar from "./profile-avatar";

export default function IntroductionSection() {
  return (
    <section id="portfolio-intro" className="flex flex-col gap-6">
      <ProfileAvatar />
      <h1 id="intro-heading" className="text-base leading-6 font-normal text-neutral-700">
        <span className="text-foreground">Hey, I&apos;m Arham.</span> A software engineer trying to make software
        simpler. And yeah, learning a bit of design too.
      </h1>
      <div className="flex flex-col gap-4 text-base leading-6 font-normal text-neutral-700 [&_a]:text-foreground [&_a]:underline [&_a]:decoration-1 [&_a]:decoration-neutral-300 [&_a]:underline-offset-4 [&_a:hover]:decoration-current [&_strong]:font-medium [&_strong]:text-foreground">
        <p>I&apos;m from India, a bit of a nomad, currently back in my hometown, Bhopal.</p>
        <p>
          I started building websites in my teens and gradually became more interested in the software behind businesses
          (a story for another day).
        </p>
        <p>
          These days, I work on IoT + AI products, maintain a few open-source projects and build things for fun.
          I&apos;m also building <a href="https://tenderlayer.com">TenderLayer</a>, an open-source desktop app inspired
          by our family business.
        </p>
        <p>
          Find me on <a href={socialLinks.x}>X</a>, reach out via <a href={socialLinks.email}>email</a> or just search
          for <strong>arhamkhnz</strong>. I use pretty much the same username everywhere. You can also{" "}
          <a href={socialLinks.cal}>schedule a call</a>. Just a heads up, I&apos;m not very good at corporate buzzword
          bingo.
        </p>
        <p>
          Projects, experiments and other things are coming soon. Until then, there&apos;s{" "}
          <a href={socialLinks.github}>GitHub</a>.
        </p>
      </div>
    </section>
  );
}
