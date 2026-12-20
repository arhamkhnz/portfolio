import type { ReactNode } from "react";

type SectionHeaderProps = {
  id?: string;
  title: string;
  children?: ReactNode;
};

export default function SectionHeader({ id, title, children }: SectionHeaderProps) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3 border-b border-neutral-200/70 pb-3">
      <h2 id={id} className="text-[15px] leading-5.5 font-[450] text-neutral-600 max-[22rem]:text-sm">
        {title}
      </h2>
      {children}
    </div>
  );
}
