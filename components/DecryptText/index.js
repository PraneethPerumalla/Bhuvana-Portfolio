import { useEffect, useState } from "react";

export default function DecryptText({ values = ["Developer", "Designer", "Engineer"] }) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const word = values[index];
    if (!word) return;
    let i = 0;

    const interval = setInterval(() => {
      setText(word.slice(0, i));
      i++;

      if (i > word.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIndex((prev) => (prev + 1) % values.length);
        }, 1000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [index, values]);

  return <>{text}</>;
}