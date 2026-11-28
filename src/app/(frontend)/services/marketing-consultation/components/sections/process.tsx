import { Accent, Band, BandHead } from '@/app/components/band/band';
import { StepTiles } from '../../../components/kit';
import { PROCESS_STEPS } from '../../constants/consult';

const STEPS = PROCESS_STEPS.map((step) => ({
  title: step.title,
  copy: step.copy,
  label: step.optional ? 'Optional' : undefined,
}));

/** "Numbers first. Advice second.": discovery call, audit, written plan, optional monthly advisory, as four tiles on a dark band. */
export function Process() {
  return (
    <Band tone="dark">
      <BandHead
        tone="dark"
        title={
          <>
            Numbers first.
            <br />
            <Accent>Advice second.</Accent>
          </>
        }
        lede={
          <p>
            The consultation is designed to reduce opinion. We look at the real picture first, then
            make decisions in writing so the next 90 days are easier to judge.
          </p>
        }
      />
      <StepTiles steps={STEPS} surface="dark" />
    </Band>
  );
}
