import { useEffect, useState } from 'react';

interface Options {
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  disabled?: boolean;
}

export function useTypingText(
  phrases: string[],
  {
    typingSpeed = 68,
    deletingSpeed = 38,
    pauseMs = 1800,
    disabled = false,
  }: Options = {}
) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState(phrases[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (disabled || phrases.length === 0) {
      setDisplayText(phrases[0] ?? '');
      return;
    }

    const current = phrases[phraseIndex % phrases.length];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === current) {
      timer = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
      return;
    } else {
      const nextText = isDeleting
        ? current.slice(0, displayText.length - 1)
        : current.slice(0, displayText.length + 1);
      timer = setTimeout(
        () => setDisplayText(nextText),
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseMs, disabled]);

  return displayText;
}
