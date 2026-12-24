'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LoaderCircle, Play, X } from 'lucide-react';

const DEMO_WIDTH = 1320;
const DEMO_HEIGHT = 744;

/**
 * The product preview. It opens as a still picture of the app in the page's theme, about
 * 95 KB. The live demo is the real app bundle, several MB, so it loads only when asked for.
 */
export default function TrooperAppDashboardDemo({ maxHeight }: { maxHeight?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(1);
  const [live, setLive] = useState(false);
  const [frameLoaded, setFrameLoaded] = useState(false);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const byWidth = el.clientWidth > 0 ? el.clientWidth / DEMO_WIDTH : 1;
      const byHeight = maxHeight ? maxHeight / DEMO_HEIGHT : Number.POSITIVE_INFINITY;
      setScale(Math.min(byWidth, byHeight));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [maxHeight]);

  /** The demo is served from this site, so its theme can follow the page's. */
  const syncTheme = useCallback(() => {
    const root = frameRef.current?.contentDocument?.documentElement;
    if (!root) return;
    const dark = document.documentElement.dataset.theme === 'dark';
    root.dataset.theme = dark ? 'ink' : 'light';
    root.classList.toggle('dark', dark);
    root.style.colorScheme = dark ? 'dark' : 'light';
  }, []);

  useEffect(() => {
    if (!frameLoaded) return;
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, [frameLoaded, syncTheme]);

  const close = () => {
    setLive(false);
    setFrameLoaded(false);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div
        className="app-preview-frame relative mx-auto overflow-hidden rounded-xl sm:rounded-2xl"
        style={maxHeight ? { width: DEMO_WIDTH * scale, height: DEMO_HEIGHT * scale } : { aspectRatio: `${DEMO_WIDTH} / ${DEMO_HEIGHT}` }}
      >
        {(['light', 'dark'] as const).map((theme) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={theme}
            src={`/images/app-preview-${theme}.webp`}
            width={DEMO_WIDTH}
            height={DEMO_HEIGHT}
            loading="lazy"
            decoding="async"
            alt="The Trooper app: a team chat next to a board of tasks its agents are working on"
            className={`absolute inset-0 h-full w-full theme-only-${theme}`}
          />
        ))}
        {live ? (
          <iframe
            ref={frameRef}
            title="Interactive Trooper demo"
            src="/trooper-app-preview/index.html?channel=general&workspace=board"
            allow="clipboard-read; clipboard-write"
            onLoad={() => setFrameLoaded(true)}
            className="absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-200"
            style={{ width: DEMO_WIDTH, height: DEMO_HEIGHT, transform: `scale(${scale})`, opacity: frameLoaded ? 1 : 0 }}
          />
        ) : null}
      </div>
      <div className="absolute inset-x-0 -bottom-4 z-10 flex justify-center">
        <button
          type="button"
          onClick={live ? close : () => setLive(true)}
          className="btn-ink inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[13px] font-semibold shadow-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        >
          {!live ? <Play className="h-3.5 w-3.5" fill="currentColor" aria-hidden /> : frameLoaded ? <X className="h-3.5 w-3.5" aria-hidden /> : <LoaderCircle className="h-3.5 w-3.5 animate-spin motion-reduce:animate-none" aria-hidden />}
          {!live ? 'Try the live demo' : frameLoaded ? 'Close demo' : 'Loading demo…'}
        </button>
      </div>
    </div>
  );
}
