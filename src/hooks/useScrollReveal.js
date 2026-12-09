import { useLayoutEffect } from 'react';

const pageContent = [
  '.portfolio-about__lead > *', '.portfolio-about__portrait', '.portfolio-about__card',
  '.selected-work__heading > *', '.all-projects', '.growth-services__heading > *', '.growth-card',
  '.design-process > h2', '.design-process__steps > article', '.client-feedback > :is(span,h2)', '.feedback-window',
  '.collaboration-faq__intro > *', '.collaboration-faq__item', '.latest-articles > :is(span,h2)', '.article-card',
  '.portfolio-introduction > *', '.portfolio-filters', '.page-title > *', '.contact-layout aside > *', '.enquiry > *',
  '.case-column > :not(.case-pair)', '.case-pair > figure', '.site-footer > h2', '.footer-contact',
  '.footer-links > a', '.footer-credit > span', '.footer-socials > li',
].join(',');

export default function useScrollReveal(container, selector = pageContent) {
  useLayoutEffect(() => {
    const root = container?.current ?? document;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!window.IntersectionObserver || !Element.prototype.animate) return;

    const playing = new Map();
    const observer = new IntersectionObserver(entries => {
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (preference.matches || target.matches(':focus-within')) continue;
        const animation = target.animate([
          { opacity: 0, translate: '0 22px' },
          { opacity: 1, translate: '0 0' },
        ], {
          duration: 1450,
          delay: Math.min(order++, 5) * 170,
          easing: 'cubic-bezier(.3,.5,.25,1)',
          fill: 'backwards',
        });
        playing.set(target, animation);
        animation.onfinish = () => playing.delete(target);
      }
    });

    root.querySelectorAll(selector).forEach(element => observer.observe(element));
    function stopAnimations() {
      for (const animation of playing.values()) animation.cancel();
      playing.clear();
    }
    function onFocus(event) {
      const element = event.target.closest(selector);
      if (element) {
        observer.unobserve(element);
        playing.get(element)?.cancel();
        playing.delete(element);
      }
    }
    preference.addEventListener('change', stopAnimations);
    root.addEventListener('focusin', onFocus);
    return () => {
      observer.disconnect();
      stopAnimations();
      preference.removeEventListener('change', stopAnimations);
      root.removeEventListener('focusin', onFocus);
    };
  }, [container, selector]);
}
