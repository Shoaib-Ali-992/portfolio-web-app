'use client';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export function useScrollReveal(margin = '-80px') {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return { ref, isInView };
}
