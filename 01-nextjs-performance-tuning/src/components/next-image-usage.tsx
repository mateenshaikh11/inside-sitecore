import { NextImage } from '@sitecore-content-sdk/nextjs';
// Hero banner: the LCP element
<NextImage
  field={fields.Image}
  preload
  sizes="100vw"
  className="hero-image"
/>
// Card in a three-column grid: lazy-loaded by default
<NextImage
  field={fields.Image}
  sizes="(max-width: 768px) 100vw, 33vw"
/>
