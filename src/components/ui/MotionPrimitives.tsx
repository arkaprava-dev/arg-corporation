import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export const ARG_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const Reveal: React.FC<RevealProps> = ({ children, className = '', delay = 0, y = 26 }) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.85, delay, ease: ARG_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export const Magnetic: React.FC<MagneticProps> = ({ children, className = '', strength = 0.22 }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.4 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedMetricProps {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export const AnimatedMetric: React.FC<AnimatedMetricProps> = ({
  target,
  prefix = '',
  suffix = '',
  decimals = 1,
  className = ''
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!inView || prefersReduced) {
      setValue(target);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const duration = 850;
    const initial = target * 0.84;

    const step = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(initial + (target - initial) * eased);
      if (p < 1) {
        raf = window.requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, target, prefersReduced]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
};

interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  title: string;
  serifAccent?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  serifAccent,
  description,
  align = 'left',
  className = ''
}) => {
  return (
    <Reveal className={`${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}>
      <div
        className={`flex items-center gap-3 mb-5 text-[11px] font-mono-tech uppercase tracking-[0.24em] text-[#9CA3B4] ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        {index && <span className="text-[#3B82F6]">{index}</span>}
        {index && <span className="h-[1px] w-6 bg-white/15" />}
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-light tracking-[-0.032em] text-[#F4F6FA] leading-[1.06]">
        {title}{' '}
        {serifAccent && (
          <span className="font-serif-editorial italic font-normal text-[#DBEAFE] tracking-normal">
            {serifAccent}
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-6 text-base sm:text-lg text-[#9CA3B4] leading-[1.75] font-light">
          {description}
        </p>
      )}
    </Reveal>
  );
};

export const ScenarioBadge: React.FC<{ label?: string; className?: string }> = ({
  label = '2045 Future-State Scenario',
  className = ''
}) => (
  <span
    className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-[10px] font-mono-tech uppercase tracking-[0.18em] surface-smoked-glass ${className}`}
    style={{ color: 'var(--arg-text-muted)' }}
  >
    <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0" />
    {label}
  </span>
);

export const HairlineRule: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`hairline-fade ${className}`} />
);

export const CurvedHorizon: React.FC<{ flip?: boolean; fill?: string }> = ({
  flip = false,
  fill = '#050608'
}) => (
  <div aria-hidden="true" className={`w-full overflow-hidden leading-none pointer-events-none ${flip ? 'rotate-180' : ''}`}>
    <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="w-full h-10 sm:h-16 block">
      <path d="M0,72 C420,4 1020,4 1440,72 L1440,72 L0,72 Z" fill={fill} />
    </svg>
  </div>
);

interface FluidMaskTextProps {
  lines: string[];
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export const FluidMaskText: React.FC<FluidMaskTextProps> = ({
  lines,
  className = '',
  delay = 0,
  immediate = false
}) => {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.05 });
  const prefersReduced = useReducedMotion();
  const shouldShow = immediate || inView || prefersReduced;

  return (
    <span ref={containerRef} className={`inline-block ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={prefersReduced ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
            animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.09, ease: ARG_EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
};
