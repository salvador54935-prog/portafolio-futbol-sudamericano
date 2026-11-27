import React from 'react';
import { ProtagonistClubId } from '../data/clubDossiers';

export const CountryFlag: React.FC<{ country: string; className?: string }> = ({
  country,
  className = 'w-5 h-3.5',
}) => {
  const normalized = country.toLowerCase();

  if (normalized.includes('argentina')) {
    return (
      <svg viewBox="0 0 30 20" className={`${className} shrink-0 border border-black/15`} aria-hidden="true">
        <rect width="30" height="6.66" y="0" fill="#75AADB" />
        <rect width="30" height="6.66" y="6.66" fill="#FFFFFF" />
        <rect width="30" height="6.68" y="13.32" fill="#75AADB" />
        <circle cx="15" cy="10" r="2.1" fill="#FCBF49" />
      </svg>
    );
  }
  if (normalized.includes('brasil') || normalized.includes('brazil')) {
    return (
      <svg viewBox="0 0 30 20" className={`${className} shrink-0 border border-black/15`} aria-hidden="true">
        <rect width="30" height="20" fill="#009B3A" />
        <polygon points="15,2.5 26.5,10 15,17.5 3.5,10" fill="#FEDF00" />
        <circle cx="15" cy="10" r="3.6" fill="#002776" />
      </svg>
    );
  }
  if (normalized.includes('uruguay')) {
    return (
      <svg viewBox="0 0 30 20" className={`${className} shrink-0 border border-black/15`} aria-hidden="true">
        <rect width="30" height="20" fill="#FFFFFF" />
        <rect width="30" height="2.2" y="2.2" fill="#0038A8" />
        <rect width="30" height="2.2" y="6.6" fill="#0038A8" />
        <rect width="30" height="2.2" y="11.1" fill="#0038A8" />
        <rect width="30" height="2.2" y="15.5" fill="#0038A8" />
        <rect width="11" height="11" fill="#FFFFFF" />
        <circle cx="5.5" cy="5.5" r="2.6" fill="#FCD116" />
      </svg>
    );
  }
  if (normalized.includes('colombia')) {
    return (
      <svg viewBox="0 0 30 20" className={`${className} shrink-0 border border-black/15`} aria-hidden="true">
        <rect width="30" height="10" y="0" fill="#FCD116" />
        <rect width="30" height="5" y="10" fill="#003893" />
        <rect width="30" height="5" y="15" fill="#CE1126" />
      </svg>
    );
  }
  if (normalized.includes('ecuador')) {
    return (
      <svg viewBox="0 0 30 20" className={`${className} shrink-0 border border-black/15`} aria-hidden="true">
        <rect width="30" height="10" y="0" fill="#FFD100" />
        <rect width="30" height="5" y="10" fill="#0072CE" />
        <rect width="30" height="5" y="15" fill="#EF3340" />
        <circle cx="15" cy="10" r="1.8" fill="#8D6E63" />
      </svg>
    );
  }
  if (normalized.includes('paraguay')) {
    return (
      <svg viewBox="0 0 30 20" className={`${className} shrink-0 border border-black/15`} aria-hidden="true">
        <rect width="30" height="6.66" y="0" fill="#D52B1E" />
        <rect width="30" height="6.66" y="6.66" fill="#FFFFFF" />
        <rect width="30" height="6.68" y="13.32" fill="#0038A8" />
      </svg>
    );
  }
  if (normalized.includes('chile')) {
    return (
      <svg viewBox="0 0 30 20" className={`${className} shrink-0 border border-black/15`} aria-hidden="true">
        <rect width="30" height="10" y="0" fill="#FFFFFF" />
        <rect width="30" height="10" y="10" fill="#D52B1E" />
        <rect width="10" height="10" y="0" fill="#0039A6" />
        <circle cx="5" cy="5" r="1.8" fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 30 20" className={`${className} shrink-0 border border-black/15`} aria-hidden="true">
      <rect width="30" height="20" fill="#3F3E3A" />
      <circle cx="15" cy="10" r="4" fill="none" stroke="#9E7B3B" strokeWidth="1.5" />
    </svg>
  );
};

export const ClubShield: React.FC<{
  clubId: ProtagonistClubId;
  size?: number;
}> = ({ clubId, size = 56 }) => {
  if (clubId === 'boca') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        aria-label="Emblema esquemático de Boca Juniors"
        className="shrink-0"
      >
        <path
          d="M12 10h40v24c0 12-20 22-20 22S12 46 12 34V10z"
          fill="#0C2340"
          stroke="#F2A900"
          strokeWidth="2.5"
        />
        <rect x="13" y="25" width="38" height="12" fill="#F2A900" />
        <text
          x="32"
          y="34"
          textAnchor="middle"
          fill="#0C2340"
          fontSize="9"
          fontWeight="700"
          fontFamily="serif"
        >
          CABJ
        </text>
      </svg>
    );
  }

  if (clubId === 'flamengo') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        aria-label="Emblema esquemático de Flamengo"
        className="shrink-0"
      >
        <path
          d="M12 10h40v24c0 12-20 22-20 22S12 46 12 34V10z"
          fill="#141414"
          stroke="#9B111E"
          strokeWidth="2.5"
        />
        <rect x="13" y="18" width="38" height="7" fill="#9B111E" />
        <rect x="13" y="32" width="38" height="7" fill="#9B111E" />
        <rect x="13" y="11" width="18" height="16" fill="#9B111E" />
        <text
          x="22"
          y="22"
          textAnchor="middle"
          fill="#F4EFE6"
          fontSize="8"
          fontWeight="700"
          fontFamily="serif"
        >
          CRF
        </text>
      </svg>
    );
  }

  if (clubId === 'independiente') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        aria-label="Emblema esquemático de Independiente"
        className="shrink-0"
      >
        <path
          d="M12 10h40v24c0 12-20 22-20 22S12 46 12 34V10z"
          fill="#A6192E"
          stroke="#F4EFE6"
          strokeWidth="2.5"
        />
        <path d="M13 11h16v18H13z" fill="#F4EFE6" />
        <text
          x="32"
          y="42"
          textAnchor="middle"
          fill="#F4EFE6"
          fontSize="9"
          fontWeight="700"
          fontFamily="serif"
        >
          CAI
        </text>
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-label="Emblema esquemático de Peñarol"
      className="shrink-0"
    >
      <path
        d="M12 10h40v24c0 12-20 22-20 22S12 46 12 34V10z"
        fill="#141414"
        stroke="#E5A91A"
        strokeWidth="2.5"
      />
      <rect x="19" y="12" width="6" height="34" fill="#E5A91A" />
      <rect x="29" y="12" width="6" height="34" fill="#E5A91A" />
      <rect x="39" y="12" width="6" height="34" fill="#E5A91A" />
    </svg>
  );
};
