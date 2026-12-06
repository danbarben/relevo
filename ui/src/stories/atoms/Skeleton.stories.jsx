import { Skeleton, Divider } from '../../index.js';

export default {
  title: 'Atoms/Skeleton and Divider',
  component: Skeleton,
};

/** Match the shape of what is loading. */
export const Skeletons = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', maxWidth: 420 }} aria-busy="true">
      <Skeleton variant="circle" height={48} />
      <div style={{ flex: 1, display: 'grid', gap: 8 }}>
        <Skeleton width="60%" />
        <Skeleton />
        <Skeleton width="80%" />
      </div>
    </div>
  ),
};

export const Dividers = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 420 }}>
      <Divider />
      <Divider inset />
      <Divider>o</Divider>
      <div style={{ display: 'flex', gap: 16, height: 32 }}><span>Mes</span><Divider orientation="vertical" /><span>Año</span></div>
    </div>
  ),
};
