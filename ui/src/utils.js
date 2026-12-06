import { useId as useReactId } from 'react';

/** Joins class names, skipping falsy values. */
export const cx = (...parts) => parts.flat().filter(Boolean).join(' ');

/** A stable id for label/input pairs; uses the caller's id when given. */
export const useId = (given, prefix = 'rl') => {
  const auto = useReactId().replace(/[:«»]/g, '');
  return given || `${prefix}-${auto}`;
};
