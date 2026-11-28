import Image from 'next/image';
import { Medallion } from '@/app/components/pattern/medallion';
import { Badge } from '@/app/components/ui/badge';
import { Band } from '@/app/components/band/band';

/**
 * The trainer, on the canvas: her portrait on a cream panel with a triangles medallion half off its right edge, behind the photo (the
 * pattern's one use: see the registry; the photo is narrower than the panel so the circle shows), then her name, a paragraph and three tags (the text recipe: the name and its sentence 16 apart,
 * the tags 32 below).
 */
export function Trainer() {
  return (
    <Band id="trainer">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div className="relative isolate overflow-clip rounded-xl bg-card p-6 md:p-12">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Medallion
              tone="cream"
              kind="triangles"
              size={40}
              className="right-0 top-1/2 w-[min(440px,100%)] -translate-y-1/2 translate-x-1/2"
            />
          </div>
          <figure className="m-0 w-[82%] overflow-clip rounded-lg shadow-[0_1px_3px_rgba(20,20,19,0.08)]">
            <Image
              src="/images/academy/vismaya-babu-wizgrowth-academy-trainer.webp"
              alt="Vismaya, trainer at WizGrowth Academy"
              width={1100}
              height={1375}
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="block aspect-[4/5] h-auto w-full object-cover object-[50%_34%]"
            />
          </figure>
        </div>
        <div className="grid gap-8">
          <div className="grid gap-4">
            <h2 className="font-serif text-display-lg">Vismaya.</h2>
            <p className="max-w-[52ch] text-body-md text-body">
              Vismaya works across SEO, content and AI visibility, helping brands understand how
              they appear in search and AI-generated answers, and how that visibility translates
              into measurable business results.
            </p>
          </div>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {['SEO & content', 'Search marketing', 'Live teaching'].map((tag) => (
              <li key={tag}>
                <Badge variant="outline" className="px-4 py-2">
                  {tag}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Band>
  );
}
