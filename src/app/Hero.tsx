"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Hero() {
  const hero = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = hero.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(pointer: fine)");
    let frame = 0;
    let x = 0;
    let y = 0;
    const update = () => {
      frame = 0;
      const progress = Math.min(window.scrollY / element.offsetHeight, 1);
      element.style.setProperty("--pointer-x", `${x}px`);
      element.style.setProperty("--pointer-y", `${y}px`);
      element.style.setProperty("--scroll-y", `${progress * 65}px`);
      element.style.setProperty("--scroll-opacity", `${1 - progress * 0.65}`);
    };
    const schedule = () => {
      if (!motion.matches && !frame) frame = requestAnimationFrame(update);
    };
    const move = (event: PointerEvent) => {
      if (!pointer.matches) return;
      const bounds = element.getBoundingClientRect();
      x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 18;
      y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 12;
      schedule();
    };
    const reset = () => { x = 0; y = 0; schedule(); };
    const preference = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      ["--pointer-x", "--pointer-y", "--scroll-y", "--scroll-opacity"].forEach(key => element.style.removeProperty(key));
      schedule();
    };
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", reset);
    window.addEventListener("scroll", schedule, { passive: true });
    motion.addEventListener("change", preference);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", reset);
      window.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", preference);
    };
  }, []);

  return (
    <section className="hero" ref={hero} aria-labelledby="hero-title" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-art">
        <div className="robot-float">
          {/* Replace public/images/neuroaxis-robot.png to change the hero artwork. */}
          <Image src="/images/neuroaxis-robot.png" alt="Realistic humanoid robot with a visible brain illuminated by violet neural connections" fill sizes="(max-width: 700px) 100vw, 65vw" preload className="robot-image" />
          <div className="neural-glow" aria-hidden="true" />
          <div className="neural-point point-one" aria-hidden="true" />
          <div className="neural-point point-two" aria-hidden="true" />
          <div className="neural-point point-three" aria-hidden="true" />
        </div>
      </div>
      <div className="hero-content">
        <p className="eyebrow"><span className="status-dot" /> AT THE INTERSECTION OF MIND & MACHINE</p>
        <h1 id="hero-title">NEUROAXIS <span>AI</span></h1>
        <h2>Engineering Intelligence<br />for Healthcare.</h2>
        <p className="hero-description">Bridging neuroscience and artificial intelligence.<br className="desktop-break" /> Building a more intelligent future for human health.</p>
        <div className="hero-actions">
          <a className="button-primary" href="#projects">Explore projects <span aria-hidden="true">↗</span></a>
          <a className="button-text" href="#about">Discover the vision <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-disciplines"><span>MEDICAL AI</span><i /><span>NEUROSCIENCE</span><i /><span>DEEP LEARNING</span></div>
      </div>
      <div className="technical-label label-neural"><span>01 / COGNITION</span>Neural Networks<i /></div>
      <div className="technical-label label-imaging"><span>02 / PERCEPTION</span>Medical Imaging<i /></div>
      <div className="technical-label label-vision"><span>03 / VISION</span>Computer Vision<i /></div>
      <div className="technical-label label-learning"><span>04 / INTELLIGENCE</span>Deep Learning<i /></div>
      <div className="hero-bottom"><a href="#projects"><span aria-hidden="true">↓</span> SCROLL TO EXPLORE</a><span>HUMAN INSPIRED. INTELLIGENCE ENGINEERED.</span><span className="edition">NEUROAXIS / 01</span></div>
    </section>
  );
}
