import { useEffect, useRef, useState } from "react";

type Props = {
  text: string;
  delay?: number;
};

export const Typewriter = ({ text, delay = 50 }: Props) => {
  const [displayedText, setDisplayedText] = useState("");
  const indexRef = useRef(0);

  useEffect(() => {
    const intervalID = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(indexRef.current));
      indexRef.current += 1;

      if (indexRef.current >= text.length) {
        clearInterval(intervalID);
      }
    }, delay);

    return () => clearInterval(intervalID);
  }, [text, delay]);

  return <span>{displayedText}</span>;
};
