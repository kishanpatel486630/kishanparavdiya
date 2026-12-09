import React, { useLayoutEffect, useRef } from 'react';
import Hero from './Hero.jsx';
import '../styles/about.css';

export default function AboutIntro({ contact, projectCount }) {
  const group = useRef(null);

  useLayoutEffect(() => {
    const root = group.current;
    const origins = [...root.querySelectorAll('.stat-origin')];
    const slots = [...root.querySelectorAll('.stat-slot')];
    const cards = slots.map(slot => slot.firstElementChild);
    const animate = window.matchMedia('(min-width: 851px) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let lastTime;
    const positions = [];

    function positionCards(time = performance.now()) {
      frame = 0;
      const elapsed = lastTime === undefined ? 0 : Math.min(time - lastTime, 40);
      lastTime = time;
      let settling = false;
      const starts = origins.map(origin => origin.getBoundingClientRect());
      const ends = slots.map(slot => slot.getBoundingClientRect());
      const heroBottom = root.firstElementChild.getBoundingClientRect().bottom;
      cards.forEach((card, index) => {
        if (!animate.matches) {
          card.style.removeProperty('transform');
          card.style.removeProperty('width');
          positions[index] = undefined;
          return;
        }

        const start = starts[index];
        const end = ends[index];
        const viewport = window.innerHeight;
        const departure = viewport * (1.1 - index * 0.05);
        const arrival = viewport * 0.08;
        const ratio = Math.max(0, Math.min(1, (departure - heroBottom) / (departure - arrival)));
        const target = ratio * ratio * (3 - 2 * ratio);
        const current = positions[index] ?? target;
        const next = current + (target - current) * (1 - Math.exp(-elapsed / 185));
        const moving = Math.abs(target - next) > 0.0005;
        positions[index] = moving ? next : target;
        settling ||= moving;
        const remaining = 1 - positions[index];
        card.style.transform = `translate(${(start.left - end.left) * remaining}px, ${(start.top - end.top) * remaining}px)`;
        card.style.width = `${end.width + (start.width - end.width) * remaining}px`;
      });
      if (settling) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(positionCards);
    }

    positionCards();
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    animate.addEventListener('change', schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      animate.removeEventListener('change', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="portfolio-intro" ref={group}>
      <Hero />
      <section className="portfolio-about" id="about" aria-labelledby="about-title">
        <div className="portfolio-about__lead">
          <span className="portfolio-about__label"><span aria-hidden="true">&#10023;</span> About Me</span>
          <div>
            <h2 id="about-title">I create thoughtful digital experiences that connect strategy, usability, and visual clarity.</h2>
            {contact}
          </div>
        </div>
        <div className="portfolio-about__layout">
          <div className="portfolio-about__portrait">
            <img src="/images/kishan-about.png" alt="Kishan Parvadiya smiling with his arms crossed" loading="lazy" />
          </div>
          <div className="portfolio-about__grid">
            <div className="stat-slot">
              <div className="portfolio-hero__stat">
                <span>Crafting digital products<br />since</span>
                <strong>2025</strong>
              </div>
            </div>
            <div className="stat-slot">
              <div className="portfolio-hero__stat">
                <span>Featured product projects</span>
                <strong>{projectCount}</strong>
              </div>
            </div>
            <article className="portfolio-about__card">
              <h3>Product Designer at Novus Ark</h3>
              <p>I work with engineering teams to design web and mobile products across healthcare, fintech, and SaaS.</p>
            </article>
            <article className="portfolio-about__card">
              <h3>From strategy to delivery</h3>
              <ul>
                <li>Interface design</li>
                <li>Product strategy</li>
                <li>Design systems</li>
              </ul>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
