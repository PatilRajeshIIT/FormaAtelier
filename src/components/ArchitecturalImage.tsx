import { useState } from 'react';
import { FormaMonogram } from './FormaMonogram';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  aspectClassName?: string;
  fallbackTitle?: string;
}

export function ArchitecturalImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  aspectClassName = 'aspect-[4/3]',
  fallbackTitle,
}: ArchitecturalImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#EDE8DF] ${aspectClassName} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EDE8DF] via-[#E4DDD0] to-[#D6CCBC] p-6 text-center text-[#252522]"
        >
          <FormaMonogram className="h-9 w-9 text-[#8B7257]" />
          <p className="font-serif text-lg tracking-wide text-[#252522]">
            {fallbackTitle || alt}
          </p>
          <p className="text-xs text-[#57534B]">Illustrative Architectural Study</p>
        </div>
      )}
    </div>
  );
}
