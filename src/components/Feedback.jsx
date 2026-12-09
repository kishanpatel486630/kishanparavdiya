import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const stories = [
  ['Lead CRM', 'Sales workflows', 'I can follow a lead from the first conversation to the quotation without losing the context of the deal.'],
  ['EVM Care', 'Clinical workflows', 'Having appointments and patient history together makes it easier to prepare for the next consultation.'],
  ['RK Credit First', 'Mobile finance', 'I can find my balance, check my next payment and manage my card from one place.'],
];

export default function Feedback({ renderPreview }) {
  const [slide, setSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (paused || reduced) return;
    const timer = setTimeout(() => {
      setDirection(1);
      setSlide((slide + 1) % stories.length);
    }, 3000);
    return () => clearTimeout(timer);
  }, [slide, paused, reduced]);

  function move(step) {
    setDirection(step);
    setSlide(current => (current + step + stories.length) % stories.length);
  }
  const [project, area, quote] = stories[slide];
  return <section className="client-feedback" aria-labelledby="feedback-title">
    <span>Client Feedback</span>
    <h2 id="feedback-title">Stories from the work</h2>
    <div className="feedback-window">
      <AnimatePresence initial={false} custom={direction}>
        <motion.article key={slide} custom={direction}
          variants={{ enter: d => ({ x: reduced ? 0 : d * 100 + '%' }), exit: d => ({ x: reduced ? 0 : -d * 100 + '%' }) }}
          initial="enter" animate={{ x: 0 }} exit="exit" transition={{ duration: reduced ? 0 : .58, ease: [.32, 0, .2, 1] }}>
          <div className="feedback-copy"><small>Sample feedback</small><blockquote>{quote}</blockquote><strong>{project}</strong><p>{area}</p></div>
          <div className="feedback-preview">{renderPreview(project)}</div>
        </motion.article>
      </AnimatePresence>
      <div className="feedback-controls">
        <button aria-label="Previous feedback" onClick={() => move(-1)}>&larr;</button>
        <button aria-label="Next feedback" onClick={() => move(1)}>&rarr;</button>
        {!reduced && <button aria-label={paused ? 'Resume autoplay' : 'Pause autoplay'} onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>}
      </div>
    </div>
  </section>;
}
