
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Stars from "./Stars";
import "../Styles/scrollZoom.css";
import "../Styles/Stars.css";

gsap.registerPlugin(ScrollTrigger);

const ScrollZoomSection = () => {
  const wrapperRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: ".wrapper",
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: true,
          markers: false,
        }
      })
      .to(".image-container img", {
        scale: 2,
        z: 350,
        transformOrigin: "center center",
        ease: "power1.inOut"
      })
      .to(
        ".hero-content",
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.inOut"
        },
        "<"
      );
    }, wrapperRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="wrapper" ref={wrapperRef}>
      <Stars />
      <div className="image-container">
        <img src="https://assets-global.website-files.com/63ec206c5542613e2e5aa784/643312a6bc4ac122fc4e3afa_main%20home.webp" alt="image" />
      </div>
      <div className="content">
        <div className="hero-content">
          <img src="https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=2069&auto=format&fit=crop" alt="Inner content" className="hero-image" />
        </div>
      </div>
    </div>
  );
};

export default ScrollZoomSection;
