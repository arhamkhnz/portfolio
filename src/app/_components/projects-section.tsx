import { Star } from "@keyline-icons/react/icons/star";

import { tenderLayerUrl } from "@/config/project-links";

import SectionHeader from "./section-header";

const projects = [
  {
    title: "TenderLayer",
    status: "Alpha",
    description: "A desktop app for managing tenders and contracts.",
    href: tenderLayerUrl,
    repository: "arhamkhnz/tenderlayer",
    fallbackStars: 4,
  },
  {
    title: "Studio Admin",
    description: "A shadcn/ui admin dashboard for Next.js and TanStack Start.",
    href: "https://studio-admin.arhamkhnz.com",
    repository: "arhamkhnz/next-shadcn-admin-dashboard",
    fallbackStars: 3407,
  },
  {
    title: "Abztract",
    description: "A playground for generating abstract shapes.",
    href: "https://abztract.arhamkhnz.com",
    repository: "arhamkhnz/abztract",
    fallbackStars: 15,
  },
];

const starCountFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

async function getGitHubStars({ title, repository, fallbackStars }: (typeof projects)[number]): Promise<number> {
  if (process.env.NODE_ENV !== "production") return fallbackStars;

  try {
    const response = await fetch(`https://api.github.com/repos/${repository}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "arhamkhnz-portfolio",
        "X-GitHub-Api-Version": "2026-03-10",
      },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const { stargazers_count: stars } = await response.json();
    if (!Number.isSafeInteger(stars) || stars < 0) throw new Error("Invalid star count");

    console.log(`✓ ${title} — ${stars.toLocaleString("en-US")} ${stars === 1 ? "star" : "stars"}`);
    return stars;
  } catch (error) {
    console.warn(`Using fallback stars for ${repository}`, error);
    return fallbackStars;
  }
}

export default async function ProjectsSection() {
  const projectsWithStars = await Promise.all(
    projects.map(async (project) => ({
      ...project,
      githubStars: await getGitHubStars(project),
    })),
  );

  return (
    <section id="projects" className="text-[15px] leading-5 text-neutral-800">
      <SectionHeader title="A few things I've built" />
      <ul className="space-y-3">
        {projectsWithStars.map((project) => (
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
              href={`https://github.com/${project.repository}`}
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
