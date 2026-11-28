import { Badge } from '@/app/components/ui/badge';
import { HeroAccent, HeroProof, ServiceHero } from '../../../components/kit';
import { FUNNEL_SOURCES, HERO_PROOF } from '../../constants/demand';
import { FunnelArt } from '../demand-art';

/** The opening: "Turn spend into signal.", two actions, three proof points, and a flat funnel picture. */
export function Hero() {
  return (
    <ServiceHero
      title={
        <>
          Turn spend into <HeroAccent>signal.</HeroAccent>
        </>
      }
      copy="Demand generation should tell you what a lead costs, why that cost is moving, and which message deserves the next rupee. We connect media, landing pages and measurement so paid growth becomes a learning system, not a budget drain."
      primary={{ href: '#contact', label: 'Find where the funnel leaks' }}
      secondary={{ href: '#control-room', label: 'See the test / kill / scale system' }}
      note="Share spend, leads and close rate if you have them. We’ll start with the maths, not the media plan."
      proof={<HeroProof items={HERO_PROOF} />}
    >
      <div
        aria-hidden="true"
        className="grid gap-6 rounded-lg bg-background p-6 text-foreground md:p-8"
      >
        <ul className="m-0 grid list-none grid-cols-3 gap-2 p-0">
          {FUNNEL_SOURCES.map((source) => (
            <li key={source} className="grid">
              <Badge className="justify-center">{source}</Badge>
            </li>
          ))}
        </ul>
        <FunnelArt />
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-2 text-caption">
          <p className="text-muted-foreground">Low signal: kill</p>
          <p className="text-primary-active">Strong signal: scale</p>
        </div>
      </div>
    </ServiceHero>
  );
}
