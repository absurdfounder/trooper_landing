'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LoaderCircle, Play, X } from 'lucide-react';

import HeroApp from '@/components/hero-app/HeroApp';

const DEMO_WIDTH = 1320;

/**
 * The product preview. It opens as HeroApp, a small animated version of the app. The full
 * demo is the real app bundle, several MB, so it loads only when asked for.
 */
export default function TrooperAppDashboardDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(1);
  const [live, setLive] = useState(false);
  const [frameLoaded, setFrameLoaded] = useState(false);

  // The full app needs a desktop width. Scale it down to fit, but never below its phone layout.
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth >= 768 ? el.clientWidth / DEMO_WIDTH : 1);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
      <div className="app-preview-frame hero-app-window relative mx-auto overflow-hidden rounded-xl sm:rounded-2xl">
        {live && frameLoaded ? null : <HeroApp />}
        {live ? (
          <iframe
            ref={frameRef}
            title="Interactive Trooper demo"
            src="/trooper-app-preview/index.html?channel=general&workspace=board"
            allow="clipboard-read; clipboard-write"
            onLoad={() => setFrameLoaded(true)}
            className="absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-200"
            style={{ width: `${100 / scale}%`, height: `${100 / scale}%`, transform: `scale(${scale})`, opacity: frameLoaded ? 1 : 0 }}
          />
        ) : null}
      </div>
      <div className="mt-4 flex justify-center">
        <button
          type="button"
          onClick={live ? close : () => setLive(true)}
          className="btn-ink inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        >
          {!live ? <Play className="h-3.5 w-3.5" fill="currentColor" aria-hidden /> : frameLoaded ? <X className="h-3.5 w-3.5" aria-hidden /> : <LoaderCircle className="h-3.5 w-3.5 animate-spin motion-reduce:animate-none" aria-hidden />}
          {!live ? 'Open the full demo' : frameLoaded ? 'Close demo' : 'Loading demo…'}
        </button>
      </div>
    </div>
  );
}
