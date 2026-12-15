'use client';

import { HalftoneDots, HalftoneDotsProps } from '@paper-design/shaders-react';

export function HalftoneDotsExample(props: HalftoneDotsProps) {
  return (
    <HalftoneDots
      image="https://shaders.paper.design/flowers.webp"
      style={{ position: 'fixed', width: '100%', height: '100%' }}
      {...props}
    />
  );
}
