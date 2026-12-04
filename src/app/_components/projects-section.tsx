const projects = [
  {
    title: "TenderLayer",
    description: "A local-first desktop app for managing tenders and contracts.",
    icon: "https://tenderlayer.com/icon/512",
    href: "https://tenderlayer.com",
    githubUrl: "https://github.com/arhamkhnz/tenderlayer",
    githubStars: 4,
    status: { label: "WIP", description: "Work in progress" },
  },
  {
    title: "Studio Admin",
    description: "Modern Admin Dashboard Template built with Shadcn UI and Next.js 16",
    icon: "https://studio-admin.arhamkhnz.com/icon/512",
    href: "https://studio-admin.arhamkhnz.com",
    githubUrl: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard",
    githubStars: 3364,
  },
  {
    title: "Abztract",
    description:
      "Create abstract shapes from a seed. Explore 45 shape families, fine-tune the geometry, and export SVG or PNG.",
    icon: "https://abztract.arhamkhnz.com/icons/icon-512.png",
    href: "https://abztract.arhamkhnz.com",
    githubUrl: "https://github.com/arhamkhnz/abztract",
    githubStars: 13,
  },
];

const starCountFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export default function ProjectsSection() {
  return (
    <section>
      <h2 className="border-b border-neutral-200 pb-2 text-base leading-relaxed font-normal text-neutral-500">
        Things I&apos;m building
      </h2>
      <ul className="mt-2 space-y-1 text-base leading-relaxed">
        {projects.map((project) => (
          <li
            key={project.href}
            className="relative -mx-3 flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-neutral-100 focus-within:bg-neutral-100"
          >
            <img
              src={project.icon}
              alt=""
              width={44}
              height={44}
              className="size-11 shrink-0 rounded-lg border border-neutral-200 bg-white shadow-xs"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <a
                  href={project.href}
                  className="after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-neutral-600 focus-visible:after:outline-offset-6 leading-none"
                >
                  {project.title}
                </a>
                {project.status && (
                  <abbr
                    title={project.status.description}
                    className="rounded border border-sky-300 bg-sky-100 px-1.5 font-mono text-xs leading-4 text-sky-800 no-underline"
                  >
                    {project.status.label}
                  </abbr>
                )}
              </div>
              <p title={project.description} className="mt-0.5 truncate text-sm leading-6 text-neutral-500">
                {project.description}
              </p>
            </div>
            <a
              href={project.githubUrl}
              aria-label={`${project.title} on GitHub, ${project.githubStars} stars`}
              title={`${project.githubStars.toLocaleString("en-US")} stars`}
              className="relative z-10 flex min-h-6 shrink-0 self-start items-center gap-1.5 text-sm text-neutral-500 hover:text-foreground"
            >
              <span
                aria-hidden="true"
                className="size-4 shrink-0 bg-current"
                style={{ mask: "url('/images/github.svg') center / contain no-repeat" }}
              />
              <span>{starCountFormatter.format(project.githubStars).toLowerCase()}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
