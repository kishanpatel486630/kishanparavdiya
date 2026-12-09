import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import '../styles/services.css';

const services = [
  { title: 'Brand Identity', copy: 'Build a consistent visual identity with a clear direction for your product.', tags: ['Visual identity', 'Typography', 'Color palette', 'Brand guidelines'] },
  { title: 'UI/UX Design', copy: 'Make complex workflows easier to use with prototypes and scalable design systems.', visual: 'interface' },
  { title: 'Web Experience', copy: 'Design responsive websites and dashboards that work across screen sizes.', visual: 'web' },
  { title: 'Development', copy: 'Bring designs into production with developer-ready handoff and QA support.', tags: ['React', 'Angular', 'Flutter'] },
];

export default function WorkAndServices({ children, contact, renderPreview, feedback }) {
  const section = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ['start 95%', 'start 54%'],
  });
  const easedProgress = useSpring(scrollYProgress, { stiffness: 42, damping: 19, mass: 1, skipInitialAnimation: true });
  const glowOpacity = useTransform(easedProgress, [0, 1], [0, 1]);
  const headingColor = useTransform(easedProgress, [0, 0.35, 0.65, 1], ['#19213a', '#19213a', '#fff', '#fff']);

  return (
    <div className="work-services">
      {children}
      <div className="services-feedback"><section className="growth-services" id="services" ref={section} aria-labelledby="services-title">
        {!reducedMotion && <motion.div className="growth-services__glow" aria-hidden="true" style={{ opacity: glowOpacity }} />}
        <motion.div className="growth-services__heading" style={{ color: reducedMotion ? '#19213a' : headingColor }}>
          <span><span aria-hidden="true">&#10023;</span> Core Services</span>
          <h2 id="services-title">Design Solutions<br />Built For Growth</h2>
        </motion.div>
        <div className="growth-services__grid">
          {services.map(({ title, copy, tags, visual }, index) => (
            <article className="growth-card" key={title} data-tone={index % 2 === 0 ? 'blue' : 'light'}>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
              {tags && <ul className="growth-card__tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
              {visual && <div className="growth-card__preview">{renderPreview(visual)}</div>}
            </article>
          ))}
          <article className="growth-card growth-card--contact">
            <div className="growth-card__art" aria-hidden="true"><i /><i /><i /></div>
            <div className="growth-card__contact-copy">
              <h3>Let’s Create Impact</h3>
              <p>Let’s talk about what you’re building and where design can help.</p>
              {contact}
            </div>
          </article>
        </div>
      </section>
      <section className="design-process" aria-labelledby="process-title">
        <h2 id="process-title">How I work</h2>
        <div className="design-process__steps">
          <article><h3>Map the workflow</h3><p>I map who uses the product, what they need to decide, and where the current flow slows them down.</p></article>
          <article><h3>Test the prototype</h3><p>I turn the main task into a clickable Figma prototype so the team can try the flow before development.</p></article>
          <article><h3>Support the handoff</h3><p>I document component states and responsive layouts, then review the implementation with developers.</p></article>
        </div>
      </section>
      {feedback}
      </div>
    </div>
  );
}

