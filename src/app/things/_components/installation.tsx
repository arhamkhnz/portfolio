"use client";

import { useState } from "react";

import { Tabs } from "@base-ui/react/tabs";
import { ChevronRight } from "@keyline-icons/react/icons/chevron-right";

import { site } from "@/config/metadata";

import { CopyButton } from "./copy-button";

const managers = [
  { name: "npm", cli: "npx", install: "npm install" },
  { name: "pnpm", cli: "pnpm dlx", install: "pnpm add" },
  { name: "yarn", cli: "yarn dlx", install: "yarn add" },
  { name: "bun", cli: "bunx", install: "bun add" },
];

const tabClass =
  "cursor-pointer rounded px-2 py-1 text-neutral-600 hover:text-neutral-800 data-active:bg-white data-active:text-neutral-800 data-active:shadow-xs";

type InstallationProps = {
  name: string;
  dependencies: string[];
  registryDependencies: string[];
  file: { path: string; content: string };
};

export function Installation({ name, dependencies, registryDependencies, file }: InstallationProps) {
  const [manager, setManager] = useState(managers[0]);

  const command = `${manager.cli} shadcn@latest add ${site.url}/r/${name}.json`;
  const install = `${manager.install} ${dependencies.join(" ")}`;

  function commandBlock(text: string) {
    return (
      <Tabs.Root
        value={manager.name}
        onValueChange={(value) => setManager(managers.find((item) => item.name === value) ?? managers[0])}
        className="rounded-lg border border-neutral-200 bg-neutral-100"
      >
        <div className="flex items-center justify-between border-b border-neutral-200/80 px-2 py-1">
          <Tabs.List aria-label="Package manager" className="flex gap-0.5 text-[13px] leading-5">
            {managers.map(({ name }) => (
              <Tabs.Tab key={name} value={name} className={tabClass}>
                {name}
              </Tabs.Tab>
            ))}
          </Tabs.List>
          <CopyButton key={text} text={text} label="Copy command" />
        </div>
        <Tabs.Panel
          value={manager.name}
          className="px-3.5 py-3 font-mono text-xs leading-5 wrap-anywhere sm:text-[12.5px]"
        >
          <code>{text}</code>
        </Tabs.Panel>
      </Tabs.Root>
    );
  }

  return (
    <Tabs.Root defaultValue="cli" className="flex flex-col gap-3 border-t border-neutral-200 pt-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-[450]">Installation</h2>
        <Tabs.List
          aria-label="Installation method"
          className="flex gap-0.5 rounded-md bg-neutral-100 p-0.5 text-[13px] leading-5"
        >
          <Tabs.Tab value="cli" className={tabClass}>
            CLI
          </Tabs.Tab>
          <Tabs.Tab value="manual" className={tabClass}>
            Manual
          </Tabs.Tab>
        </Tabs.List>
      </div>
      <Tabs.Panel value="cli">{commandBlock(command)}</Tabs.Panel>
      <Tabs.Panel value="manual" className="flex min-w-0 flex-col gap-3 text-sm">
        <p className="text-pretty text-neutral-600">Install the dependencies in a React project with Tailwind CSS.</p>
        {commandBlock(install)}
        {registryDependencies.length > 0 && (
          <>
            <p className="text-neutral-600">Add any missing registry dependencies with shadcn.</p>
            {commandBlock(`${manager.cli} shadcn@latest add ${registryDependencies.join(" ")}`)}
          </>
        )}
        <p className="text-neutral-600">Copy the component into your project.</p>
        <div className="relative rounded-lg border border-neutral-200 bg-neutral-100">
          <details className="group">
            <summary className="flex cursor-pointer items-center gap-1.5 py-3 pr-11 pl-3 font-mono text-xs wrap-anywhere">
              <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 group-open:rotate-90" />
              {file.path}
            </summary>
            <pre
              tabIndex={0}
              className="max-h-80 overflow-auto border-t border-neutral-200 p-3.5 text-[13px] leading-5"
            >
              <code>{file.content}</code>
            </pre>
          </details>
          <div className="absolute top-1.5 right-2">
            <CopyButton text={file.content} label="Copy component source" />
          </div>
        </div>
      </Tabs.Panel>
    </Tabs.Root>
  );
}
