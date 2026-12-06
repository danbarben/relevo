import React from 'react';
import { Composition } from 'remotion';
import { RelevoPromo, TOTAL } from './Video';
import { Spot, calculateSpotMetadata } from './spot/Spot';
import { Features, calculateFeaturesMetadata } from './features/Features';
import { AD_TOTAL, RelevoAd } from './features/Ad';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="RelevoSpot" component={Spot} calculateMetadata={calculateSpotMetadata} defaultProps={{ manifest: null }} durationInFrames={1620} fps={30} width={1920} height={1080} />
    <Composition id="RelevoFeatures" component={Features} calculateMetadata={calculateFeaturesMetadata} defaultProps={{ manifest: null }} durationInFrames={2820} fps={30} width={1920} height={1080} />
    <Composition id="RelevoAd" component={RelevoAd} durationInFrames={AD_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="RelevoPromo" component={RelevoPromo} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
  </>
);
