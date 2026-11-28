import { HeroAccent, HeroProof, ServiceHero } from '../../../components/kit';
import { HERO_PROOF } from '../../constants/web';
import { PageWireframe } from '../web-art';

/** The opening: "Build the path from click to action.", two actions, three proof points and the finished wireframe. */
export function Hero() {
  return (
    <ServiceHero
      title={
        <>
          Build the path from click to <HeroAccent>action.</HeroAccent>
        </>
      }
      copy="A website is not finished when it looks polished. It is finished when people can understand the offer, trust the proof, move through the page and take the next step without friction."
      primary={{ href: '#contact', label: 'Show me where the site loses enquiries' }}
      secondary={{ href: '#anatomy', label: 'See the conversion anatomy' }}
      note="Send the URL and the one action visitors should take. We’ll start there."
      proof={<HeroProof items={HERO_PROOF} />}
    >
      <div aria-hidden="true" className="grid rounded-lg bg-background p-4 md:p-6">
        <PageWireframe />
      </div>
    </ServiceHero>
  );
}
