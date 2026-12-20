function Shortcut({ keys, action }: { keys: string[]; action: string }) {
  return (
    <li className="flex items-center gap-1.5">
      {keys.map((key) => (
        <kbd
          key={key}
          className="grid h-5 min-w-5 place-items-center rounded border border-neutral-200 bg-white px-1 font-sans text-xs text-neutral-600"
        >
          {key}
        </kbd>
      ))}
      {action}
    </li>
  );
}

export function RadialMenuInstructions() {
  return (
    <div className="flex flex-col gap-3 text-sm text-neutral-500">
      <ul aria-label="Keyboard shortcuts" className="flex flex-wrap gap-x-5 gap-y-2 pointer-coarse:hidden">
        <Shortcut keys={["↑", "↓"]} action="Navigate" />
        <Shortcut keys={["Enter"]} action="Select" />
        <Shortcut keys={["Esc"]} action="Close" />
      </ul>
      <p className="hidden pointer-coarse:block">Tap an action to select it. Tap outside to close.</p>
      <p>Your files and clipboard stay untouched.</p>
    </div>
  );
}
