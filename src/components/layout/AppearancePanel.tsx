import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Monitor, Moon, RotateCcw, Sun, X } from 'lucide-react';
import {
  ACCENT_PRESETS,
  TYPOGRAPHY_PRESETS,
  ThemeMode,
  useTheme
} from '../../theme/ThemeProvider';
import { ARG_EASE } from '../ui/MotionPrimitives';

interface AppearancePanelProps {
  open: boolean;
  onClose: () => void;
}

const MODE_OPTIONS: { id: ThemeMode; label: string; icon: React.ReactNode }[] = [
  { id: 'light', label: 'Light', icon: <Sun className="w-3.5 h-3.5" /> },
  { id: 'dark', label: 'Dark', icon: <Moon className="w-3.5 h-3.5" /> },
  { id: 'system', label: 'System', icon: <Monitor className="w-3.5 h-3.5" /> }
];

export const AppearancePanel: React.FC<AppearancePanelProps> = ({ open, onClose }) => {
  const {
    themeMode,
    resolvedTheme,
    accentId,
    fontId,
    setThemeMode,
    setAccentId,
    setFontId,
    resetAppearance
  } = useTheme();

  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const onClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        const trigger = (e.target as HTMLElement)?.closest('[data-appearance-trigger]');
        if (!trigger) onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, [open, onClose]);

  const isLight = resolvedTheme === 'light';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          initial={{ opacity: 0, y: -10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.22, ease: ARG_EASE }}
          role="dialog"
          aria-label="Appearance & Visual System Settings"
          className="fixed top-[82px] right-4 sm:right-8 lg:right-12 z-[90] w-[calc(100vw-2rem)] max-w-[360px] rounded-[1.75rem] p-6 border transition-colors"
          style={{
            background: isLight
              ? 'linear-gradient(145deg, rgba(255, 255, 255, 0.96), rgba(234, 243, 252, 0.94))'
              : 'linear-gradient(145deg, rgba(13, 23, 37, 0.94), rgba(7, 13, 23, 0.96))',
            borderColor: 'var(--arg-border-strong)',
            backdropFilter: 'blur(28px) saturate(170%)',
            WebkitBackdropFilter: 'blur(28px) saturate(170%)',
            boxShadow: isLight
              ? '0 24px 64px -16px rgba(16, 36, 59, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.95)'
              : '0 28px 72px -16px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(155, 207, 255, 0.14)'
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
            <div>
              <div
                className="font-mono-tech text-[10px] uppercase tracking-[0.22em]"
                style={{ color: 'var(--arg-accent)' }}
              >
                ARG Interface Studio
              </div>
              <div
                className="text-sm font-medium mt-0.5"
                style={{ color: 'var(--arg-text)' }}
              >
                Appearance &amp; Typography
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close appearance panel"
              className="w-8 h-8 rounded-full flex items-center justify-center border border-white/15 hover:border-[var(--arg-accent)] transition-colors"
              style={{ color: 'var(--arg-text-muted)' }}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mt-5 space-y-5">
            {/* A. Theme Mode */}
            <div>
              <div
                className="font-mono-tech text-[10px] uppercase tracking-[0.18em] mb-2.5 flex items-center justify-between"
                style={{ color: 'var(--arg-text-muted)' }}
              >
                <span>Environment Mode</span>
                <span className="opacity-75">Active: {resolvedTheme}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {MODE_OPTIONS.map((opt) => {
                  const active = themeMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setThemeMode(opt.id)}
                      aria-pressed={active}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-medium transition-all border"
                      style={{
                        borderColor: active
                          ? 'var(--arg-accent)'
                          : isLight
                            ? 'rgba(23,76,131,0.14)'
                            : 'rgba(155,207,255,0.14)',
                        backgroundColor: active
                          ? 'color-mix(in srgb, var(--arg-accent) 16%, transparent)'
                          : 'transparent',
                        color: active ? 'var(--arg-text)' : 'var(--arg-text-muted)'
                      }}
                    >
                      <span style={{ color: active ? 'var(--arg-accent)' : 'inherit' }}>
                        {opt.icon}
                      </span>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* B. Accent Color Presets */}
            <div>
              <div
                className="font-mono-tech text-[10px] uppercase tracking-[0.18em] mb-2.5"
                style={{ color: 'var(--arg-text-muted)' }}
              >
                Accent Identity
              </div>
              <div className="grid grid-cols-2 gap-2">
                {ACCENT_PRESETS.map((preset) => {
                  const active = accentId === preset.id;
                  const swatch = isLight ? preset.lightAccent : preset.darkAccent;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setAccentId(preset.id)}
                      aria-pressed={active}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-2xl text-left transition-all border"
                      style={{
                        borderColor: active
                          ? swatch
                          : isLight
                            ? 'rgba(23,76,131,0.12)'
                            : 'rgba(155,207,255,0.12)',
                        backgroundColor: active
                          ? isLight
                            ? 'rgba(255,255,255,0.9)'
                            : 'rgba(20,35,56,0.8)'
                          : 'transparent'
                      }}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/25"
                        style={{ backgroundColor: swatch }}
                      />
                      <span className="min-w-0">
                        <span
                          className="block text-[11px] font-medium truncate"
                          style={{ color: 'var(--arg-text)' }}
                        >
                          {preset.name}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* C. Typography Selector */}
            <div>
              <div
                className="font-mono-tech text-[10px] uppercase tracking-[0.18em] mb-2.5"
                style={{ color: 'var(--arg-text-muted)' }}
              >
                Typography System
              </div>
              <div className="space-y-1.5">
                {TYPOGRAPHY_PRESETS.map((font) => {
                  const active = fontId === font.id;
                  return (
                    <button
                      key={font.id}
                      type="button"
                      onClick={() => setFontId(font.id)}
                      aria-pressed={active}
                      className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-left border transition-all"
                      style={{
                        borderColor: active
                          ? 'var(--arg-accent)'
                          : isLight
                            ? 'rgba(23,76,131,0.1)'
                            : 'rgba(155,207,255,0.1)',
                        backgroundColor: active
                          ? 'color-mix(in srgb, var(--arg-accent) 12%, transparent)'
                          : 'transparent',
                        fontFamily: font.displayFamily
                      }}
                    >
                      <span className="text-xs font-medium" style={{ color: 'var(--arg-text)' }}>
                        {font.name}
                      </span>
                      <span
                        className="text-[10px] font-mono-tech"
                        style={{ color: 'var(--arg-text-muted)' }}
                      >
                        {font.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer Reset */}
          <div className="mt-5 pt-3.5 border-t border-white/[0.08] flex items-center justify-between text-[11px]">
            <span className="font-mono-tech" style={{ color: 'var(--arg-text-subtle)' }}>
              Saved Automatically
            </span>
            <button
              type="button"
              onClick={resetAppearance}
              className="inline-flex items-center gap-1.5 font-mono-tech uppercase tracking-[0.14em] hover:opacity-80 transition-opacity"
              style={{ color: 'var(--arg-accent)' }}
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
