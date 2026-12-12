"use client";

import { useEffect, useState } from "react";

// Types its text one character at a time, with a blinking caret.
// The full text is rendered invisibly underneath so the layout never shifts,
// and screen readers get the whole sentence immediately.
export default function Typewriter({
  text,
  speed = 38,
  startDelay = 250,
}: {
  text: string;
  speed?: number;
  startDelay?: number;
}) {
  const [count, setCount] = useState(0);
  const [caret, setCaret] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      setCaret(false);
      return;
    }
    let i = 0;
    let interval: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) {
          clearInterval(interval);
          setTimeout(() => setCaret(false), 2000);
        }
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return (
    <span className="relative inline-block">
      <span className="sr-only">{text}</span>
      <span aria-hidden className="invisible">
        {text}
      </span>
      <span aria-hidden className="absolute inset-0">
        {text.slice(0, count)}
        {caret && (
          <span className="caret ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.1em] bg-ink" />
        )}
      </span>
    </span>
  );
}
