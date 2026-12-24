export type Platform = 'mac' | 'windows' | 'ios' | 'android' | 'web' | 'unknown';

export type PlatformDownload = {
  key: Platform;
  label: string;
  href: string;
  iconSrc: string;
  external: boolean;
};

/** Only macOS has a public installer today. Add a platform here when its build ships. */
export const MAC_DOWNLOAD: PlatformDownload = {
  key: 'mac',
  label: 'Download for Mac',
  href: '/download/mac',
  iconSrc: '/images/platforms/apple.svg',
  external: false,
};

export function detectPlatform(): Platform {
  if (typeof navigator === 'undefined') return 'unknown';
  const ua = navigator.userAgent.toLowerCase();
  const platform =
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform?.toLowerCase() ||
    navigator.platform?.toLowerCase() ||
    '';

  if (/android/.test(ua)) return 'android';
  if (/iphone|ipad|ipod/.test(ua)) return 'ios';
  if (/win/.test(platform) || /windows/.test(ua)) return 'windows';
  if (/mac/.test(platform) || /macintosh/.test(ua)) return 'mac';
  return 'web';
}

/** The Mac installer on a Mac. Everyone else gets the page that says what they can use now. */
export function getPlatformDownload(platform: Platform): PlatformDownload {
  if (platform === 'mac') return MAC_DOWNLOAD;
  return {
    key: platform,
    label: 'Get Trooper',
    href: '/download',
    iconSrc: '',
    external: false,
  };
}
