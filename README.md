<sub>*Hero made by [@ybouane](https://x.com/ybouane).*</sub>
<p align="center">
  <img src="https://crazygl.com/heroes/hero-text-swap-animation/banner-full.png" alt="Text Swap Animation" width="640">
</p>

# @crazygl/hero-text-swap-animation

Phrases swap with a clean two-layer flip — old rises and fades, new rises in from below. The cleanest possible rotator.

## Demo
[Text Swap Animation](https://crazygl.com/hero/text-swap-animation)

## Install

```bash
npm install @crazygl/hero-text-swap-animation
```

## Usage

```tsx
import TextSwapAnimation from '@crazygl/hero-text-swap-animation';

export default function Page() {
  return (
    <TextSwapAnimation
      phrases={'Design intentional.\nShip ruthlessly.\nIterate forever.'}
      holdMs={1800}
      transitMs={480}
      textColor="#ffffff"
      fontSize={88}
    />
  );
}
```

## Customise

- **Content** — `phrases` (one line per phrase), `holdMs` (dwell time), `transitMs` (swap duration).
- **Type** — `textColor`, `fontSize`, `maxWidth`, `textAlign`, `lineHeight`, `letterSpacing`, `headingFontFamily`, `headingFontWeight`.
- **Backdrop** — `transparentBackground`, `bgColor`.

## Best for

- SaaS / landing headlines that cycle a value proposition.
- Portfolio or agency intros that rotate a few taglines.
- Anywhere you want a minimal, distraction-free animated headline.



This hero is part of [CrazyGL](https://crazygl.com), a collection of production-ready WebGL, canvas, 3D, and typography effects. Every CrazyGL hero ships with an agent-ready `SKILL.md` file that helps developers and coding agents adapt the effect into custom landing pages and interactive experiences.
