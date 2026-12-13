/**
 * Loads one of the small vanilla modules in public/scripts. They enhance
 * server-rendered markup after load, so pages work and paint without them.
 * Pass the modules it imports to <Seo modulePreloads> so they download in parallel.
 */
export function PageScript({ src }: { src: string }) {
  return <script type="module" src={`/scripts/${src}`} />;
}

