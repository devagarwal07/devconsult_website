"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  children: string;
  className?: string;
  type?: "chars" | "words" | "lines";
  stagger?: number;
  delay?: number;
}

export default function TextReveal({
  children,
  className = "",
  type = "chars",
  stagger = 0.02,
  delay = 0,
}: TextRevealProps) {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const splitText = new SplitType(textRef.current, { types: type });
    const targets = splitText[type];

    if (!targets) return;

    gsap.set(targets, { 
      y: 100, 
      opacity: 0,
      rotateX: -90,
      transformOrigin: "top center"
    });

    const tl = gsap.timeline({
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play reverse play reverse",
        },
    });

    tl.to(targets, {
      y: 0,
      opacity: 1,
      rotateX: 0,
      stagger: stagger,
      duration: 1,
      ease: "power4.out",
      delay: delay,
    });

    return () => {
      splitText.revert();
    };
  }, [children, type, stagger, delay]);

  return (
    <div ref={textRef} className={className}>
      {children}
    </div>
  );
}
