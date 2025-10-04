import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Stars from "./Stars"; // el que ya tienes

gsap.registerPlugin(ScrollTrigger);

const ScrollZoomSection = ({
  telescopeImg = "https://images.unsplash.com/photo-1589848315097-ba7b903cc1cc?q=80&w=2070&auto=format&fit=crop",
  planetImg = "https://upload.wikimedia.org/wikipedia/commons/5/56/Jupiter_and_its_shrunken_Great_Red_Spot.jpg",
  showMarkers = false,
}) => {
  const wrapperRef = useRef(null);
  const telescopeRef = useRef(null);
  const planetRef = useRef(null);
  const featuresRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapperRef.current,
        start: "top top",
        end: "+=150%",
        pin: true,
        scrub: true,
        markers: showMarkers,
      },
      defaults: { ease: "power1.inOut" },
    });

    // =============== 1) Igual que tu snippet: zoom al <img> ==================
    tl.to(telescopeRef.current, {
      scale: 2,
      z: 350,
      transformOrigin: "center center",
    }, 0);

    // =============== 2) Movimiento del planeta ===============================
    tl.fromTo(planetRef.current,
      { xPercent: -50, yPercent: -50, scale: 1, opacity: 1 },
      { scale: 1.15, duration: 0.35 },
      0.05
    ).to(planetRef.current, {
      x: "-30vw", // planeta se va a la izquierda
      yPercent: -50,
      scale: 1.05,
    }, 0.4);

    // =============== 3) Features (opcional) ==================================
    if (featuresRef.current) {
      const cards = featuresRef.current.querySelectorAll(".feature-card");
      tl.fromTo(cards, { x: "8vw", opacity: 0 }, { x: 0, opacity: 1, stagger: 0.1, duration: 0.6 }, 0.45);
    }

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(s => s.kill());
    };
  }, [showMarkers]);

  return (
    <div ref={wrapperRef} className="wrapper">
      {/* Estrellas detrás, con máscara para ocultar el centro */}
      <div className="stars-masked">
        <Stars />
      </div>

      <div className="content">
        <section className="section hero" />
      </div>

      <div className="image-container">
        <img ref={telescopeRef} src={telescopeImg} alt="image" />
      </div>

      {/* Planeta centrado al inicio */}
      <img ref={planetRef} className="planet" src={planetImg} alt="planet" />

      {/* Panel de funciones a la derecha (opcional) */}
      <aside ref={featuresRef} className="features">
        <div className="feature-card">
          <h3>Explorar Rifas</h3>
          <p>Descubre premios y vendedores destacados.</p>
        </div>
        <div className="feature-card">
          <h3>Mis Boletos</h3>
          <p>Consulta tus números y estado.</p>
        </div>
        <div className="feature-card">
          <h3>Notificaciones</h3>
          <p>Resultados y envíos en tiempo real.</p>
        </div>
        <div className="feature-card">
          <h3>Pagos & Perfil</h3>
          <p>Gestiona tarjetas y seguridad.</p>
        </div>
      </aside>
    </div>
  );
};

export default ScrollZoomSection;
