import { useEffect, useState } from "react";

export default function useTyped(
  words,
  { typeSpeed = 100, deleteSpeed = 50, pauseEnd = 1500, pauseStart = 400 } = {}
) {
  const [text, setText] = useState(words[0] ?? "");

  useEffect(() => {
    if (!words.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(words[0]);
      return;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const current = words[wordIndex];
      setText(current.slice(0, charIndex));

      let delay = deleting ? deleteSpeed : typeSpeed;

      if (!deleting && charIndex === current.length) {
        deleting = true;
        delay = pauseEnd;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = pauseStart;
      }

      charIndex += deleting ? -1 : 1;
      timer = setTimeout(tick, delay);
    };

    tick();
    return () => clearTimeout(timer);
  }, [words, typeSpeed, deleteSpeed, pauseEnd, pauseStart]);

  return text;
}
