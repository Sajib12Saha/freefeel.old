import { useEffect, useState, useRef } from "react";

// DecryptedText component
export default function DecryptedText({
  text,
  duration = 3000, // default duration of animation in ms
  intervalDelay = 200, // default Transform delay
  randomSentences = [
    "Loading FreeFeel magic...",
    "Decrypting product info...",
    "Connecting ...",
    "Opening details value...",
    "Please wait...",
  ], // default sentences
  className = "",
  parentClassName = "",
  encryptedClassName = "",
}) {
  const [displayText, setDisplayText] = useState(""); // what is shown
  const [isFinal, setIsFinal] = useState(false); // whether to show original text
  const containerRef = useRef(null);
  const intervalRef = useRef(null);

  // Run when component is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isFinal) {
          // Start animation when in view
          animateDecryption();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) observer.unobserve(containerRef.current);
      clearInterval(intervalRef.current);
    };
  }, [isFinal]);

  // Animation logic
  const animateDecryption = () => {
    const startTime = Date.now();

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;

      if (elapsed >= duration) {
        clearInterval(intervalRef.current);
        setDisplayText(text); // Show original text
        setIsFinal(true);
      } else {
        // Show random sentence
        const random =
          randomSentences[
            Math.floor(Math.random() * randomSentences.length)
          ];
        setDisplayText(random);
      }
    }, intervalDelay ); // change every 200ms
  };

  return (
    <span ref={containerRef} className={`inline-block ${parentClassName}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={isFinal ? className : encryptedClassName}>
        {displayText}
      </span>
    </span>
  );
}
