'use client';

import { HalftoneCmyk, HalftoneCmykProps } from '@paper-design/shaders-react';

export function HalftoneCmykExample(props: HalftoneCmykProps) {
  return (
    <HalftoneCmyk
      image="https://shaders.paper.design/flowers.webp"
      style={{ position: 'fixed', width: '100%', height: '100%' }}
      {...props}
    />
  );
}
