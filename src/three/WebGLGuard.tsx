import { Component, ReactNode, useEffect, useState } from 'react';

export function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function useAdaptive3D() {
  const [state, setState] = useState({
    webgl: true,
    isMobile: false,
    reducedMotion: false,
    dpr: [1, 1.75] as [number, number]
  });

  useEffect(() => {
    const webgl = isWebGLAvailable();
    const isMobile = window.innerWidth < 768;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr: [number, number] = isMobile ? [1, 1.25] : [1, 1.75];
    setState({ webgl, isMobile, reducedMotion, dpr });

    const onResize = () => {
      const mobile = window.innerWidth < 768;
      setState((prev) => ({
        ...prev,
        isMobile: mobile,
        dpr: mobile ? [1, 1.25] : [1, 1.75]
      }));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return state;
}

interface BoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
