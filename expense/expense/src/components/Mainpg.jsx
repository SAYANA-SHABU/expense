import React, { useEffect, useState } from "react";
import "./Mainpg.css";

function Mainpg() {
  const quote = "The only limit to our realization of tomorrow is our doubts of today.";
  const author = "– Franklin D. Roosevelt";

  const [words, setWords] = useState([]);

  useEffect(() => {
    // Split quote into words for animation
    setWords(quote.split(" "));
  }, [quote]);

  return (
    <div className="quote-container">
      {/* Floating dots */}
      <div className="dot" style={{ top: "10%", left: "20%" }}></div>
      <div className="dot" style={{ top: "30%", left: "80%" }}></div>
      <div className="dot" style={{ top: "70%", left: "40%" }}></div>
      <div className="dot" style={{ top: "50%", left: "50%" }}></div>
      <div className="dot" style={{ top: "80%", left: "70%" }}></div>

      {/* Quote text */}
      <p className="quote-text">
        {words.map((word, index) => (
          <span
            key={index}
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            {word}&nbsp;
          </span>
        ))}
      </p>

      {/* Author */}
      <p className="quote-author">{author}</p>

    </div>
  );
}

export default Mainpg;