import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../hooks/useInView';

export default function Typewriter({ words }: { words: string[] }) {
  const reduce = prefersReducedMotion();
  const [i, setI] = useState(0);
  const [text, setText] = useState(reduce ? words[0] : '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[i % words.length];
    let delay = deleting ? 40 : 85;
    if (!deleting && text === word) delay = 1700;
    if (deleting && text === '') delay = 300;
    const t = window.setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setI((n) => n + 1);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words, reduce]);

  return (
    <span className="rotator">
      <span className="sr-only">{words.join(', ')}</span>
      {/* Invisible copies reserve the height of the longest word, so the layout never jumps */}
      {words.map((w) => (
        <span key={w} className="rotator-ghost" aria-hidden="true">
          {w}
          <span className="caret" />
        </span>
      ))}
      <span className="rotator-live" aria-hidden="true">
        <span className="grad-text">{text}</span>
        <span className="caret" />
      </span>
    </span>
  );
}
