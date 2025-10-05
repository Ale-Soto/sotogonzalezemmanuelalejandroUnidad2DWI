import React, { useState, useEffect, useRef } from "react";
import "../Styles/dashboard.css";

const tables = [
  {
    title: "Identificación",
    data: [
      { col: "kepoi_name", desc: "Candidato (KOI)" },
    ],
  },
  {
    title: "Propiedades estelares",
    data: [
      { col: "koi_steff", desc: "Temperatura (K)" },
      { col: "koi_slogg", desc: "Gravedad superficial" },
      { col: "koi_srad", desc: "Radio estelar (en radios solares)" },
    ],
  },
  {
    title: "Propiedades planetarias",
    data: [
      { col: "koi_prad", desc: "Radio del planeta (en radios terrestres)" },
      { col: "koi_teq", desc: "Temperatura de equilibrio (K)" },
      { col: "koi_insol", desc: "Radiación recibida (Tierra = 1)" },
      { col: "koi_period", desc: "Período orbital (días)" },
      { col: "koi_impact", desc: "Parámetro de impacto" },
    ],
  },
  {
    title: "Tránsito y observación",
    data: [
      { col: "koi_duration", desc: "Duración (h)" },
      { col: "koi_depth", desc: "Profundidad (ppm)" },
      { col: "koi_model_snr", desc: "Relación señal/ruido" },
    ],
  },
  {
    title: "Clasificación y validación",
    data: [
      { col: "koi_score", desc: "Puntaje (0–1)" },
      { col: "koi_fpflag_nt", desc: "No tránsito real" },
      { col: "koi_fpflag_ss", desc: "Eclipse estelar" },
      { col: "koi_fpflag_co", desc: "Contaminación" },
      { col: "koi_fpflag_ec", desc: "Coincide con otro objeto" },
    ],
  },
];

export default function SyntaxModal({ requestCloseSyntax, isClosing }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("right");
  const [isLeaving, setIsLeaving] = useState(false);
  const [leaveDir, setLeaveDir] = useState(null);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);

  const transitionDelay = 300; // ms, matches CSS exit timing

  const handleNext = () => {
    // leave to the left, then enter from right
    setLeaveDir('left');
    setIsLeaving(true);
    setTimeout(() => {
      setIndex((i) => (i + 1) % tables.length);
      setIsLeaving(false);
      setDirection('right');
    }, transitionDelay);
  };

  const handlePrev = () => {
    // leave to the right, then enter from left
    setLeaveDir('right');
    setIsLeaving(true);
    setTimeout(() => {
      setIndex((i) => (i - 1 + tables.length) % tables.length);
      setIsLeaving(false);
      setDirection('left');
    }, transitionDelay);
  };

  // accessibility: focus management + keyboard
  useEffect(() => {
    // focus prev button when modal opens
    prevBtnRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'ArrowRight') { handleNext(); }
      if (e.key === 'ArrowLeft') { handlePrev(); }
      if (e.key === 'Escape') { requestCloseSyntax(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [requestCloseSyntax]);

  const current = tables[index];

  return (
    <div
      className={`modal-backdrop ${isClosing ? "backdrop-exit" : "backdrop-enter"}`}
      onClick={requestCloseSyntax}
    >
      <div
        className={`modal-card ${isClosing ? "modal-exit" : "modal-enter"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="modal-title">{current.title}</h3>

        {/* Announce current section for screen readers */}
        <div className="sr-only" aria-live="polite">{current.title}</div>

        {/* Contenedor de la tabla con animación slide */}
        <div className={`slide-container ${isLeaving ? `slide-leave-${leaveDir}` : (direction === 'right' ? 'slide-right' : 'slide-left')}`}>
          <table className={`modal-table`}>
            <thead>
              <tr>
                <th>Identificador</th>
                <th>Significado</th>
              </tr>
            </thead>
            <tbody>
              {current.data.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.col}</td>
                  <td>{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="modal-actions">
          <button ref={prevBtnRef} onClick={handlePrev} className="btn" aria-label="Previous table">⬅</button>
          <span aria-hidden>{index + 1} / {tables.length}</span>
          <button ref={nextBtnRef} onClick={handleNext} className="btn" aria-label="Next table">➡</button>
          <button className="btn btn-primary" onClick={requestCloseSyntax}>Cerrar</button>
        </div>
      </div>
    </div>
  );
}
