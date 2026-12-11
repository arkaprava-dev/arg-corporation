import React from 'react';
import { useTheme } from '../../theme/ThemeProvider';

export const HeroEnvironment: React.FC = () => {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <img
        src="/images/odyssey-hero-campus.jpg"
        alt="ARG Corporation curved brushed-titanium and smoked-glass 2045 headquarters campus"
        className={`w-full h-full object-cover object-center scale-[1.02] transition-all duration-700 ${
          isLight
            ? 'opacity-28 brightness-125 contrast-90 saturate-75'
            : 'opacity-42 brightness-[0.86] contrast-[1.08] mix-blend-lighten'
        }`}
      />
      {isLight ? (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-[#F4F9FF]/90 via-[#EAF3FC]/45 to-[#F4F9FF]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F4F9FF]/95 via-[#F4F9FF]/55 to-transparent" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-[#070D17]/82 via-transparent to-[#070D17]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070D17]/90 via-[#070D17]/35 to-transparent" />
        </>
      )}
    </div>
  );
};
