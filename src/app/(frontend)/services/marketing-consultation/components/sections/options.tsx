import type { ComponentType } from 'react';
import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Card } from '@/app/components/ui/card';
import { OPTIONS } from '../../constants/consult';
import { MonthlyArt, OneOffArt, SecondOpinionArt } from '../consult-art';

const ART: readonly ComponentType[] = [OneOffArt, MonthlyArt, SecondOpinionArt];

/**
 * "Choose how much independence you need.": the three ways to work together as three tiles, one drawing each, on the
 * canvas. The heading and the intro stack on phones (the editorial header does it below 1024px).
 */
export function Options() {
  return (
    <Band>
      <BandHead
        title={
          <>
            Choose how much <Accent>independence you need.</Accent>
          </>
        }
        lede={
          <p>
            Three ways to work with us. Each ends in a written plan tied to your numbers; the free
            discovery call helps you choose.
          </p>
        }
      />
      <ul role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
        {OPTIONS.map((option, index) => {
          const Art = ART[index];
          return (
            <li key={option.title} className="grid">
              <Card className="grid content-start gap-8 p-6 md:p-8">
                <Art />
                <div className="grid gap-2">
                  <h3 className="font-serif text-display-sm">{option.title}</h3>
                  <p className="text-body-md text-body">{option.copy}</p>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
