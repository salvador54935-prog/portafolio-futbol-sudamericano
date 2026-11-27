import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  figureNumber?: string;
  className?: string;
  aspectClass?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  caption,
  figureNumber,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`group ${className}`}>
      <div className={`relative w-full overflow-hidden bg-[#1D1C19] border border-white/10 ${aspectClass}`}>
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1C1B18] via-[#261718] to-[#121211]">
            <svg viewBox="0 0 48 48" className="w-10 h-10 text-[#9E7B3B] mb-3" aria-hidden="true">
              <circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M6 24h36M24 6v36" stroke="currentColor" strokeWidth="1" />
            </svg>
            <span className="text-xs font-mono text-[#D6CEBE] max-w-xs">{alt}</span>
          </div>
        )}
      </div>
      {(caption || figureNumber) && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[#A8A196] font-serif italic">
          {figureNumber && (
            <span className="not-italic font-mono text-[11px] text-[#9E7B3B] mr-2">
              {figureNumber}
            </span>
          )}
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
