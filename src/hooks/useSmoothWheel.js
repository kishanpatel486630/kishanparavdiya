import { useEffect } from 'react';

export default function useSmoothWheel() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;
    let target = 0;
    let previousTime = 0;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function advance(time) {
      const remaining = target - window.scrollY;
      const fraction = 1 - Math.exp(-(time - previousTime) / 235);
      previousTime = time;
      const done = Math.abs(remaining) < 1;
      const step = Math.sign(remaining) * Math.min(Math.abs(remaining), Math.max(1, Math.abs(remaining) * fraction));
      window.scrollTo({ top: done ? target : window.scrollY + step, behavior: 'instant' });
      frame = done ? 0 : requestAnimationFrame(advance);
    }

    function wheel(event) {
      const mode = event.deltaMode;
      if (!motion.matches || event.defaultPrevented || !event.cancelable ||
          event.ctrlKey || event.shiftKey || event.deltaX || !event.deltaY ||
          (mode === 0 && Math.abs(event.deltaY) < 40) ||
          event.target.closest?.('dialog, [role="dialog"], .overlay, input, textarea, select')) {
        stop();
        return;
      }

      const page = document.scrollingElement;
      for (let node = event.target; node instanceof Element && node !== page; node = node.parentElement) {
        if (node.scrollHeight > node.clientHeight && /auto|scroll/.test(getComputedStyle(node).overflowY)) {
          stop();
          return;
        }
      }

      const unit = mode === 1 ? 16 : mode === 2 ? window.innerHeight : 1;
      const delta = event.deltaY * unit * 0.65;
      const max = Math.max(0, page.scrollHeight - page.clientHeight);
      const origin = frame && Math.sign(target - window.scrollY) === Math.sign(delta) ? target : window.scrollY;
      target = Math.max(0, Math.min(max, origin + delta));
      event.preventDefault();
      if (!frame && target !== window.scrollY) {
        previousTime = performance.now();
        frame = requestAnimationFrame(advance);
      }
    }

    window.addEventListener('wheel', wheel, { passive: false });
    const interrupts = ['pointerdown', 'touchstart', 'keydown', 'hashchange', 'resize', 'blur'];
    interrupts.forEach(type => window.addEventListener(type, stop, { passive: true }));
    motion.addEventListener('change', stop);
    return () => {
      stop();
      window.removeEventListener('wheel', wheel);
      interrupts.forEach(type => window.removeEventListener(type, stop));
      motion.removeEventListener('change', stop);
    };
  }, []);
}
