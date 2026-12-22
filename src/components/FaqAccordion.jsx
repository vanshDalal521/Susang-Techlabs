/**
 * Accessible disclosure accordion using native <details> / <summary>
 * (no headings inside summary, non-exclusive so users can compare answers).
 */
export default function FaqAccordion({ items, label = 'Frequently Asked Questions', headingId }) {
  return (
    <div
      className="faq-list"
      {...(headingId ? { 'aria-labelledby': headingId } : { 'aria-label': label })}
    >
      {items.map((item) => (
        <details className="faq-item" key={item.q}>
          <summary>
            <span className="faq-chev" aria-hidden="true" />
            <span className="faq-q">{item.q}</span>
          </summary>
          <div className="faq-a">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
