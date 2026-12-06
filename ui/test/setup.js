import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import '../src/styles/index.css';

afterEach(cleanup);

// jsdom has no canvas: stub getContext so code that probes it (colour sampling, confetti) does not log "not implemented".
HTMLCanvasElement.prototype.getContext = () => null;
