import { useEffect, useMemo, useState } from "react";

export default function TypingText({ words = [], speed = 48, pause = 1100, className }) {
  const list = useMemo(() => (Array.isArray(words) ? words : []), [words]);
  const [i, setI] = useState(0);
  const [j, setJ] = useState(0);
  const [dir, setDir] = useState(1); // 1 typing, -1 deleting

  useEffect(() => {
    if (!list.length) return;

    const word = list[i % list.length];

    let delay = speed;

    if (dir === 1 && j === word.length) {
      delay = pause;
    }
    if (dir === -1 && j === 0) {
      delay = Math.max(260, speed * 6);
    }

    const t = setTimeout(() => {
      if (dir === 1) {
        if (j < word.length) setJ((v) => v + 1);
        else setDir(-1);
      } else {
        if (j > 0) setJ((v) => v - 1);
        else {
          setDir(1);
          setI((v) => (v + 1) % list.length);
        }
      }
    }, delay);

    return () => clearTimeout(t);
  }, [list, i, j, dir, speed, pause]);

  if (!list.length) return null;
  const word = list[i % list.length];
  const text = word.slice(0, j);

  return (
    <span className={className}>
      {text}
      <span className="ml-0.5 inline-block w-[0.6ch] animate-pulse opacity-80">|</span>
    </span>
  );
}
