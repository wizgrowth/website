// The three small illustrations that float over the photograph in the goal guide, one per goal.
// They are decoration (the guide marks them aria-hidden): flat shapes in the system's colours, no
// words, so nothing here can drift from the copy. Server components; no state.

const CHIP = 'rounded-lg bg-background p-4 text-foreground shadow-[0_1px_3px_rgba(20,20,19,0.08)]';
const BAR = 'block h-2.5 rounded-full';

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4 shrink-0 fill-none stroke-muted-foreground [stroke-linecap:round] [stroke-width:1.8]"
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-primary">
      <path d="M12 2c.6 5.4 3.2 8 8.6 8.6-5.4.6-8 3.2-8.6 8.6-.6-5.4-3.2-8-8.6-8.6C8.8 10 11.4 7.4 12 2Z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 fill-primary">
      <path d="M12 20.500C5 16 2.500 12.500 2.500 9A4.500 4.500 0 0 1 7 4.500c2 0 3.700 1 5 3 1.300-2 3-3 5-3A4.500 4.500 0 0 1 21.500 9c0 3.500-2.500 7-9.500 11.500Z" />
    </svg>
  );
}

/** "Get found.": a search box and ranked results, the first one highlighted, beside a rising chart. */
export function SearchVisual() {
  return (
    <div className="relative w-[min(100%,360px)]">
      <div className={`${CHIP} grid gap-3`}>
        <div className="flex items-center gap-2 rounded-md border border-border px-3 py-2.5">
          <SearchIcon />
          <span className={`${BAR} w-2/3 bg-border`} />
        </div>
        {[0, 1, 2].map((rank) => (
          <div
            key={rank}
            className={`grid grid-cols-[1.5rem_1fr] items-center gap-3 rounded-md p-2 ${rank === 0 ? 'bg-secondary' : ''}`}
          >
            <span
              className={`grid size-6 place-items-center rounded-full text-caption ${
                rank === 0 ? 'bg-foreground text-background' : 'bg-secondary text-muted-foreground'
              }`}
            >
              {rank + 1}
            </span>
            <span className="grid gap-2">
              <span
                className={`${BAR} ${rank === 0 ? 'w-4/5 bg-primary-active' : 'w-3/5 bg-foreground/25'}`}
              />
              <span className={`${BAR} h-2 w-full bg-border`} />
            </span>
          </div>
        ))}
      </div>
      <div className={`${CHIP} absolute -bottom-10 -right-14 hidden items-end gap-2 sm:flex`}>
        {[20, 28, 38, 50, 66].map((height, index) => (
          <span
            key={height}
            style={{ height }}
            className={`w-3 rounded-xs ${index === 4 ? 'bg-primary' : 'bg-foreground/20'}`}
          />
        ))}
      </div>
    </div>
  );
}

/** "Get cited.": an answer with numbered sources, and a coral chip for the brand being cited. */
export function CitedVisual() {
  return (
    <div className="relative w-[min(100%,360px)]">
      <div className={`${CHIP} grid gap-3`}>
        <div className="flex items-center gap-2">
          <SparkIcon />
          <span className={`${BAR} w-1/4 bg-border`} />
        </div>
        <span className={`${BAR} w-full bg-foreground/25`} />
        <span className="flex items-center gap-2">
          <span className={`${BAR} w-4/5 bg-foreground/25`} />
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-secondary text-caption">
            1
          </span>
        </span>
        <span className="flex items-center gap-2">
          <span className={`${BAR} w-3/5 bg-foreground/25`} />
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-secondary text-caption">
            2
          </span>
        </span>
        <div className="mt-1 grid grid-cols-2 gap-2 border-t border-border pt-3">
          {[1, 2].map((source) => (
            <span
              key={source}
              className="flex items-center gap-2 rounded-md border border-border p-2"
            >
              <span
                className={`size-4 shrink-0 rounded-xs ${source === 1 ? 'bg-primary' : 'bg-foreground/25'}`}
              />
              <span className={`${BAR} h-2 w-full bg-border`} />
            </span>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-12 -left-14 hidden w-36 gap-2 rounded-lg bg-primary p-4 sm:grid">
        <span className={`${BAR} w-full bg-primary-foreground/85`} />
        <span className={`${BAR} w-2/3 bg-primary-foreground/60`} />
      </div>
    </div>
  );
}

/** "Build community.": a short conversation, a reaction and a stack of members. */
export function CommunityVisual() {
  return (
    <div className="relative grid w-[min(100%,360px)] gap-3">
      <div className="flex items-end gap-2">
        <span className="size-8 shrink-0 rounded-full bg-teal" />
        <div className={`${CHIP} grid w-4/5 gap-2 rounded-bl-xs`}>
          <span className={`${BAR} w-full bg-foreground/25`} />
          <span className={`${BAR} w-2/3 bg-foreground/25`} />
        </div>
      </div>
      <div className="flex items-end justify-end gap-2">
        <div className="grid w-3/4 gap-2 rounded-lg rounded-br-xs bg-primary p-4">
          <span className={`${BAR} w-full bg-primary-foreground/85`} />
          <span className={`${BAR} w-1/2 bg-primary-foreground/60`} />
        </div>
        <span className="size-8 shrink-0 rounded-full bg-amber" />
      </div>
      <div className="flex items-end gap-2">
        <span className="size-8 shrink-0 rounded-full bg-foreground" />
        <div className={`${CHIP} flex w-3/5 items-center justify-between gap-2 rounded-bl-xs`}>
          <span className={`${BAR} w-1/2 bg-foreground/25`} />
          <HeartIcon />
        </div>
      </div>
      <div className={`${CHIP} absolute -right-10 -top-8 hidden items-center p-3 sm:flex`}>
        <span className="-mr-2 size-6 rounded-full border-2 border-background bg-teal" />
        <span className="-mr-2 size-6 rounded-full border-2 border-background bg-amber" />
        <span className="-mr-2 size-6 rounded-full border-2 border-background bg-foreground" />
        <span className="grid size-6 place-items-center rounded-full border-2 border-background bg-secondary text-caption">
          +
        </span>
      </div>
    </div>
  );
}
