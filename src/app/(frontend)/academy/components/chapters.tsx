import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/app/components/ui/accordion';

type Week = { code: string; title: string; copy: string };
type Chapter = {
  open: boolean;
  phase: string;
  title: string;
  summary: string;
  weeks: readonly Week[];
};

/**
 * The syllabus as the shadcn accordion, one card per chapter (the open one has the coral border); the first chapter
 * starts open and each can be opened on its own. Every week is in the HTML (forceMount), so the syllabus reads
 * without scripts and to search engines. Each week names what you build.
 */
export function ChapterList({ chapters }: { chapters: readonly Chapter[] }) {
  return (
    <Accordion
      type="multiple"
      defaultValue={chapters.filter((c) => c.open).map((c) => c.phase)}
      className="grid gap-4"
    >
      {chapters.map((chapter) => (
        <AccordionItem key={chapter.phase} value={chapter.phase} variant="cards">
          <AccordionTrigger className="py-6 [font-weight:400]">
            <span className="grid gap-2 text-left">
              <span className="text-nav-link text-muted-foreground">{chapter.phase}</span>
              <span className="font-serif text-display-sm">{chapter.title}</span>
              <span className="text-body-sm text-body">{chapter.summary}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent forceMount>
            <ol role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
              {chapter.weeks.map((week) => (
                <li key={week.code} className="grid gap-2 border-t border-border pt-4">
                  <span className="text-caption text-muted-foreground">{week.code}</span>
                  <b className="text-title-sm text-foreground">{week.title}</b>
                  <p className="text-body-sm text-body">{week.copy}</p>
                </li>
              ))}
            </ol>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
