import { Badge } from '@/app/components/ui/badge';
import { cn } from '@/lib/utils';
import { HeroAccent, HeroProof, ServiceHero } from '../../../components/kit';
import { FEED_POSTS, HERO_PROOF, REACTIONS } from '../../constants/social';

/** The opening: "Build a feed people respond to.", two actions, three proof points, and a still phone with three posts. */
export function Hero() {
  return (
    <ServiceHero
      title={
        <>
          Build a feed people <HeroAccent>respond to.</HeroAccent>
        </>
      }
      copy="Social works when the brand sounds recognisable, publishes with a reason and turns comments, replies and saves into feedback. We build the content system around that loop."
      primary={{ href: '#contact', label: 'Show me what the feed is missing' }}
      secondary={{ href: '#conversation-loop', label: 'See the conversation loop' }}
      note="Send the handles and the business goal. We’ll look at the gap between activity and response."
      proof={<HeroProof items={HERO_PROOF} />}
    >
      <div
        aria-hidden="true"
        className="mx-auto grid w-full max-w-[320px] gap-4 rounded-xl bg-background p-4 text-foreground md:p-6"
      >
        <span className="mx-auto h-1 w-12 rounded-full bg-border" />
        <ul className="m-0 grid list-none gap-3 p-0">
          {FEED_POSTS.map((post, index) => (
            <li
              key={post.title}
              className={cn(
                'grid gap-2 rounded-lg bg-muted p-4',
                // The reply sits under the post it answers.
                index === 1 && 'ml-4',
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-nav-link">{post.title}</p>
                <Badge variant="outline" className="bg-background">
                  {REACTIONS[index]}
                </Badge>
              </div>
              <p className="text-body-sm text-body">{post.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </ServiceHero>
  );
}
