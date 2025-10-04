// src/components/Stars.jsx
import React, { useRef } from "react";

// Genera datos una sola vez y los guarda en refs (no se recalculan al re-render)
const useLazyStars = (count) => {
  const ref = useRef(null);
  if (!ref.current) {
    ref.current = Array.from({ length: count }).map((_, i) => ({
      key: i, // clave estable
      top: Math.random() * 100 + "%",
      left: Math.random() * 100 + "%",
      delay: Math.random() * 5 + "s",
    }));
  }
  return ref.current;
};

const Stars = () => {
  // 200 estáticas + 200 fugaces, generadas una sola vez
  const staticStars = useLazyStars(200);
  const shootingStars = useLazyStars(200);

  return (
    <div className="stars" aria-hidden="true">
      {/* Estrellas estáticas */}
      {staticStars.map((s) => (
        <div
          key={`star-${s.key}`}
          className="star"
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
        />
      ))}

      {/* Estrellas fugaces */}
      {shootingStars.map((s) => (
        <div
          key={`shooting-${s.key}`}
          className="shooting-star"
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
        />
      ))}
    </div>
  );
};

export default Stars;
