import React from 'react';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { Hook, Problem, Reveal, FCalendar, FSchool, FPlan, FHelp, FTree, FMedical, Life, Outro } from './scenes';

const T = 15; // duración de cada transición
const SCENES: [React.FC, number][] = [
  [Hook, 150], [Problem, 240], [Reveal, 105],
  [FCalendar, 165], [FSchool, 165], [FPlan, 165], [FHelp, 165], [FTree, 150], [FMedical, 165],
  [Life, 180], [Outro, 135],
];
export const TOTAL = SCENES.reduce((a, [, d]) => a + d, 0) - T * (SCENES.length - 1);

export const RelevoPromo: React.FC = () => (
  <TransitionSeries>
    {SCENES.map(([S, d], i) => (
      <React.Fragment key={i}>
        <TransitionSeries.Sequence durationInFrames={d}><S /></TransitionSeries.Sequence>
        {i < SCENES.length - 1 && (
          <TransitionSeries.Transition
            presentation={i >= 3 && i <= 8 ? slide({ direction: 'from-right' }) : fade()}
            timing={linearTiming({ durationInFrames: T })}
          />
        )}
      </React.Fragment>
    ))}
  </TransitionSeries>
);
