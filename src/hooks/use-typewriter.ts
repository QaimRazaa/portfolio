import { useEffect, useState } from "react";

export function useTypewriter(phrases: string[]) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = phrases[index % phrases.length];
    const pause = !deleting && text === full;
    const empty = deleting && text === "";

    const timeout = window.setTimeout(() => {
      if (pause) {
        setDeleting(true);
        return;
      }
      if (empty) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
        return;
      }
      setText(
        deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1),
      );
    }, pause ? 1600 : deleting ? 35 : 70);

    return () => window.clearTimeout(timeout);
  }, [text, deleting, index, phrases]);

  return text;
}
