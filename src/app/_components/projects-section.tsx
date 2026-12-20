import { Star } from "@keyline-icons/react/icons/star";

import { tenderLayerUrl } from "@/config/project-links";

const projects = [
  {
    title: "TenderLayer",
    status: "Alpha",
    description: "A desktop app for managing tenders and contracts.",
    href: tenderLayerUrl,
    githubUrl: "https://github.com/arhamkhnz/tenderlayer",
    githubStars: 4,
  },
  {
    title: "Studio Admin",
    description: "A shadcn/ui admin dashboard for Next.js and TanStack Start.",
    href: "https://studio-admin.arhamkhnz.com",
    githubUrl: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard",
    githubStars: 3407,
  },
  {
    title: "Abztract",
    description: "A playground for generating abstract shapes.",
    href: "https://abztract.arhamkhnz.com",
    githubUrl: "https://github.com/arhamkhnz/abztract",
    githubStars: 15,
  },
];

const starCountFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export default function ProjectsSection() {
  return (
    <section className="border-t border-neutral-200/70 pt-1 text-[15px] leading-5 text-neutral-800">
      <h2 className="mb-4 leading-5.5 text-neutral-500">A few things I&apos;ve built</h2>
      <ul className="space-y-3">
        {projects.map((project) => (
          <li
            key={project.href}
            className="relative isolate grid grid-cols-[1fr_auto] items-center gap-x-3 before:absolute before:-inset-x-3 before:-inset-y-1.5 before:-z-10 before:rounded-lg before:motion-safe:transition-colors hover:before:bg-black/2"
          >
            <a
              href={project.href}
              className="inline-flex items-center gap-2 justify-self-start hover:text-black after:absolute after:-inset-x-3 after:-inset-y-1.5 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-current"
              target="_blank"
              rel="noopener"
            >
              {project.title}
              {project.status && (
                <span className="rounded-sm bg-[#4355ee]/3 px-1.25 text-[11px] leading-4 font-medium text-[#4355ee] inset-ring inset-ring-[#4355ee]/23">
                  {project.status}
                </span>
              )}
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener"
              aria-label={`${project.title} on GitHub, ${project.githubStars} stars`}
              title={`${project.githubStars.toLocaleString("en-US")} stars on GitHub`}
              className="group relative z-10 inline-flex items-center gap-1.5 text-sm text-neutral-500 tabular-nums before:absolute before:-inset-x-2 before:-inset-y-1.5 hover:text-neutral-700"
            >
              <Star
                strokeWidth={1.7}
                className="size-3.25 group-hover:[&>path]:fill-current group-focus-visible:[&>path]:fill-current"
              />
              {starCountFormatter.format(project.githubStars).toLowerCase()}
            </a>
            <p className="col-span-full text-sm leading-5 text-pretty text-neutral-500">{project.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
