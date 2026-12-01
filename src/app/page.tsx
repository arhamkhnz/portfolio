export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-3 px-6 text-center font-sans">
      <h1 className="text-3xl font-medium leading-tight tracking-[-0.035em] sm:text-4xl">Work in progress</h1>
      <p className="max-w-sm text-sm font-normal leading-7 text-zinc-500 sm:text-base">
        In the meantime, check out my{" "}
        <a
          href="https://github.com/arhamkhnz"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-zinc-700 underline decoration-zinc-400 underline-offset-4 transition-colors hover:text-foreground hover:decoration-current focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
        >
          GitHub
        </a>
        .
      </p>
    </main>
  );
}
