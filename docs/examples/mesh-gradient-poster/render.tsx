import { MeshGradient, meshGradientPresets } from '@paper-design/shaders-react';
import { createRoot } from 'react-dom/client';

// Use the same props as the interactive MeshGradient page, or import your app's preset here.
const preset = meshGradientPresets[0].params;
createRoot(document.getElementById('root')!).render(
  <MeshGradient
    {...preset}
    speed={0}
    style={{ width: innerWidth, height: innerHeight }}
    minPixelRatio={1}
    maxPixelCount={innerWidth * innerHeight}
  />
);
