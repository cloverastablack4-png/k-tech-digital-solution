// Hero images are CSS backgrounds, so the browser only discovers them after the CSS is parsed.
// These preloads (hoisted into <head> by React) start the right image earlier on desktop vs mobile.
export default function HeroPreload({ name }: { name: string }) {
  return (
    <>
      <link rel="preload" as="image" href={`/${name}.webp`} type="image/webp" media="(min-width: 821px)" fetchPriority="high" />
      <link rel="preload" as="image" href={`/${name}-m.webp`} type="image/webp" media="(max-width: 820px)" fetchPriority="high" />
    </>
  );
}
