import Reveal from './Reveal.jsx';

export default function SectionHead({ index, kicker, title, text, dark = false }) {
  return (
    <Reveal className={`shead ${dark ? 'shead-dark' : ''}`}>
      <div className="shead-meta">
        {index && <span className="shead-idx">{index}</span>}
        {kicker && <span className="shead-kicker">{kicker}</span>}
        <span className="shead-rule" />
      </div>
      <div className="shead-row">
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
    </Reveal>
  );
}
