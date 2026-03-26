import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import CustomCursor from '../common/CustomCursor';
import Navbar from './Navbar';

export default function Layout({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-bg text-text selection:bg-primary selection:text-bg">
      <CustomCursor />
      <Navbar />
      <main className="w-full relative">{children}</main>
    </div>
  );
}
