type SocialPlatform = 'x' | 'instagram' | 'facebook' | 'youtube';

interface PlatformIconProps {
  platform: SocialPlatform | 'whatsapp';
  className?: string;
}

/**
 * Clean monochrome inline vector icons for social & communication platforms.
 * Zero external icon CDN requests or third-party tracking scripts.
 */
export function PlatformIcon({ platform, className = 'w-4 h-4' }: PlatformIconProps) {
  switch (platform) {
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.25" />
          <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 21v-8.25h2.77l.42-3.22H13.5V7.47c0-.93.26-1.57 1.6-1.57h1.7V3.02A22.7 22.7 0 0 0 14.32 2.9c-2.46 0-4.14 1.5-4.14 4.25v2.38H7.4v3.22h2.78V21h3.32Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.58 7.19a2.76 2.76 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49a2.76 2.76 0 0 0-1.94 1.95C2 8.91 2 12 2 12s0 3.09.42 4.81a2.76 2.76 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.76 2.76 0 0 0 1.94-1.95C22 15.09 22 12 22 12s0-3.09-.42-4.81ZM10 15.15V8.85L15.4 12 10 15.15Z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M20.5 11.6a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.4-4.3a8.5 8.5 0 1 1 15.6-4.6Z" />
          <path d="M9.3 8.9c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.2-.2.3-.1.5.3.6 1 1.3 1.7 1.7.2.1.4.1.5-.1l.6-.5c.2-.1.4-.1.6 0l1.5.7c.2.1.4.3.4.5v.5c0 .4-.3.9-.8 1.1-.5.2-1.2.3-2.1 0-1.3-.4-2.8-1.4-3.8-2.8-.9-1.2-1.4-2.4-1.3-3.3 0-.5.3-.9.9-1Z" />
        </svg>
      );
  }
}
