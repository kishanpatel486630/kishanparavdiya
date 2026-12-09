import React from 'react';
import '../styles/hero.css';

export const portrait = '/images/kishan-portrait.png';

export default function Hero() {
  return (
    <section className="portfolio-hero" aria-labelledby="hero-title">
      <div className="portfolio-hero__layout">
        <div className="portfolio-hero__backdrop" aria-hidden="true">DESIGNER</div>
        <div className="portfolio-hero__art">
          <div className="portfolio-hero__frame">
            {portrait
              ? <img src={portrait} alt="Kishan Parvadiya" fetchPriority="high" />
              : <span aria-hidden="true">KP</span>}
          </div>
          <div className="portfolio-hero__tags">
            <span>Web design</span>
            <span>Web design</span>
          </div>
        </div>
        <div className="portfolio-hero__intro">
          <p>Hey, I’m Kishan</p>
          <h1 id="hero-title">Product, UI/UX<br />&amp; Brand Design</h1>
        </div>
        <div className="portfolio-hero__stats" aria-hidden="true">
          <div className="stat-origin" />
          <div className="stat-origin" />
        </div>
      </div>
    </section>
  );
}
