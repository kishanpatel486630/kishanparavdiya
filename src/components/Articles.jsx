import React, { useRef, useState } from 'react';
import '../styles/articles.css';

const articles = [
  { title: 'Design Principles', tag: 'Design', photo: 'photo-1455390582262-044cdead277a', headline: 'Give each screen one clear job', body: 'Start with the decision someone needs to make. On a lead details screen, that might be scheduling the next follow-up. Put the owner, last conversation and next action together so the salesperson can act without opening three tabs.', takeaway: 'Check the hierarchy by hiding the primary action. If the remaining controls all compete for attention, simplify the screen before adding another button.' },
  { title: 'UX Insights', tag: 'Research', photo: 'photo-1553877522-43269d4ea984', headline: 'Watch the handoff between tasks', body: 'A booking flow can feel easy one screen at a time and still lose people between steps. Ask someone to choose a slot, change the date and finish the booking. Watch what they expect the product to remember.', takeaway: 'Keep the selected venue and time visible at checkout. When a choice expires, explain what changed and let the person choose again without restarting.' },
  { title: 'Brand Strategy', tag: 'Identity', photo: 'photo-1501555088652-021faa106b9b', headline: 'Bring the brand into everyday decisions', body: 'A visual identity has to work beyond the landing page. Take one brand quality, such as clarity, and apply it to an ordinary moment: a payment confirmation, a form error or an empty dashboard.', takeaway: 'Write the message first. Then choose the type, spacing and color that make the next step easiest to understand.' },
];

export default function Articles() {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(articles[0]);
  return <section id="articles" className="latest-articles" aria-labelledby="articles-title">
    <span>Latest Articles</span>
    <h2 id="articles-title">Where strategy<br />meets creativity</h2>
    <div className="articles-grid">{articles.map(article =>
      <button key={article.title} className="article-card" aria-label={'Read ' + article.title} onClick={() => { setSelected(article); dialog.current.showModal(); }}>
        <span className="article-cover">
          <img src={'https://images.unsplash.com/' + article.photo + '?auto=format&fit=crop&w=860&q=85'} alt="" loading="lazy" onError={event => { event.currentTarget.hidden = true; }} />
          <span className="article-overlay"><span className="article-action"><span>View Details</span><span aria-hidden="true">&rarr;</span></span></span>
        </span>
        <span className="article-caption"><strong>{article.title}</strong><span>{article.tag}</span></span>
      </button>
    )}</div>
    <dialog ref={dialog} className="article-dialog" aria-labelledby="article-heading">
      <form method="dialog"><button autoFocus>Close</button></form>
      <small>{selected.title}</small><h2 id="article-heading">{selected.headline}</h2>
      <p>{selected.body}</p><p>{selected.takeaway}</p>
    </dialog>
  </section>;
}
