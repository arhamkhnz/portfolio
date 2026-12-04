export default function IntroductionSection() {
  return (
    <section id="portfolio-intro">
      <img src="/images/avatar.png" alt="Arham Khan" className="mb-6 size-14 rounded-lg object-cover" />
      <p id="intro-heading" className="text-base leading-relaxed font-normal text-foreground">
        Hey, I&apos;m Arham. A software engineer trying to make software simpler. And yeah, learning a bit of design
        too.
      </p>
      <div className="mt-6 space-y-5 text-base leading-relaxed font-normal text-foreground [&_a]:underline [&_a]:decoration-1 [&_a]:decoration-neutral-300 [&_a]:underline-offset-4 [&_a:hover]:decoration-current [&_strong]:font-medium">
        <p>I&apos;m from India, a bit of a nomad, currently back in my hometown, Bhopal.</p>
        <p>
          I started building websites in my teens and gradually became more interested in the software behind businesses
          (a story for another day).
        </p>
        <p>
          These days, I work on IoT + AI products, maintain a few open source projects and build things for fun.
          I&apos;m also building <a href="https://tenderlayer.com">TenderLayer</a>, an open source desktop app inspired
          by our family business.
        </p>
        <p>
          Find me on <a href="https://x.com/arhamkhnz">X</a>, reach out via{" "}
          <a href="mailto:md.arhamkhan09@gmail.com">email</a> or just search for <strong>arhamkhnz</strong>. I use
          pretty much the same username everywhere. You can also{" "}
          <a href="https://cal.com/arhamkhnz/intro-call">schedule a call</a>. Just a heads up, I&apos;m not very good at
          corporate buzzword bingo.
        </p>
        <p>
          Projects, experiments and other things coming soon. Until then, there&apos;s{" "}
          <a href="https://github.com/arhamkhnz?utm_source=chatgpt.com">GitHub</a>.
        </p>
      </div>
    </section>
  );
}
