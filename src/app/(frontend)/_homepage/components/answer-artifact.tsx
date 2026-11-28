const SIGNALS = ['Your expertise', 'Clear signals', 'Useful answers', 'Brand context'] as const;

/** "AI visibility, built in": the signals that make an AI answer cite your brand. */
export function AnswerArtifact() {
  return (
    <div className="grid gap-8">
      <div className="grid gap-2">
        <p className="text-caption text-muted-foreground">Illustrative AI answer</p>
        <p className="font-serif text-display-sm">Make your expertise visible.</p>
      </div>
      <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
        {SIGNALS.map((signal, index) => (
          <li
            key={signal}
            style={{ animationDelay: `${index * 60}ms` }}
            className="animate-rise rounded-md border border-border px-4 py-3 text-title-sm text-body motion-reduce:animate-none"
          >
            {signal}
          </li>
        ))}
      </ul>
      <p className="flex items-center gap-3 border-t border-border pt-4 text-body-sm text-body">
        <span
          aria-hidden="true"
          className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-caption text-foreground"
        >
          Y
        </span>
        <span>Your brand, cited as a source</span>
      </p>
    </div>
  );
}
