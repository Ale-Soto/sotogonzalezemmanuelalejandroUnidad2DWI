
import React, { useEffect, useRef } from "react";
import NasaDashboard from './NasaDashboard';
import AboutUs from './AboutUs';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Stars from "./Stars";
import "../Styles/scrollZoom.css";
import "../Styles/Stars.css";
import "../Styles/globals.css";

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
      <div className="content mb-20">
        <div className="hero-content mb-10">
          {/* <AboutUs /> */}
         <NasaDashboard />
        </div>
      </div>
    </div>
  );
};

export default ScrollZoomSection;
