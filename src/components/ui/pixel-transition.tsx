import React, { useRef, useEffect, useState, useCallback, CSSProperties } from "react";
import { gsap } from "gsap";

interface PixelTransitionProps {
  firstContent: React.ReactNode;
  secondContent: React.ReactNode;
  gridSize?: number;
  pixelColor?: string;
  animationStepDuration?: number;
  className?: string;
  style?: CSSProperties;
  aspectRatio?: string;
  autoPlay?: boolean;
  onTransitionComplete?: () => void;
}

export const PixelTransition: React.FC<PixelTransitionProps> = ({
  firstContent,
  secondContent,
  gridSize = 7,
  pixelColor = "currentColor",
  animationStepDuration = 0.3,
  className = "",
  style = {},
  aspectRatio = "100%",
  autoPlay = false,
  onTransitionComplete,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pixelGridRef = useRef<HTMLDivElement | null>(null);
  const activeRef = useRef<HTMLDivElement | null>(null);
  const delayedCallRef = useRef<gsap.core.Tween | null>(null);

  const [isActive, setIsActive] = useState<boolean>(false);
  const [isComponentTouchDevice, setIsComponentTouchDevice] = useState<boolean>(false);

  useEffect(() => {
    // Check for touch device on client-side only
    setIsComponentTouchDevice(
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      (window.matchMedia && window.matchMedia("(pointer: coarse)").matches)
    );
  }, []);

  useEffect(() => {
    const pixelGridEl = pixelGridRef.current;
    if (!pixelGridEl) return;

    pixelGridEl.innerHTML = ""; // Clear previous pixels

    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        const pixel = document.createElement("div");
        pixel.classList.add("pixelated-image-card__pixel");
        pixel.classList.add("absolute", "hidden");
        
        pixel.style.backgroundColor = pixelColor === "currentColor" ? "currentColor" : pixelColor;

        const size = 100 / gridSize;
        pixel.style.width = `${size}%`;
        pixel.style.height = `${size}%`;
        pixel.style.left = `${col * size}%`;
        pixel.style.top = `${row * size}%`;

        pixelGridEl.appendChild(pixel);
      }
    }
  }, [gridSize, pixelColor]);

  const animatePixels = useCallback((activate: boolean): void => {
    setIsActive(activate);

    const pixelGridEl = pixelGridRef.current;
    const activeEl = activeRef.current;
    if (!pixelGridEl || !activeEl) return;

    const pixels = Array.from(pixelGridEl.querySelectorAll<HTMLDivElement>(
      ".pixelated-image-card__pixel"
    ));
    if (!pixels.length) return;

    gsap.killTweensOf(pixels);
    if (delayedCallRef.current) {
      delayedCallRef.current.kill();
    }

    gsap.set(pixels, { display: "none" });

    const totalPixels = pixels.length;
    const staggerDuration = animationStepDuration / totalPixels;

    // Animate pixels to appear
    gsap.to(pixels, {
      display: "block",
      duration: 0.001,
      stagger: {
        each: staggerDuration,
        from: "random",
      },
    });

    // After pixels appear, reveal the second content
    delayedCallRef.current = gsap.delayedCall(animationStepDuration, () => {
      activeEl.style.display = activate ? "block" : "none";
      if (onTransitionComplete) {
        onTransitionComplete();
      }
    });

    // Animate pixels to disappear after revealing second content
    gsap.to(pixels, {
      display: "none",
      duration: 0.001,
      delay: animationStepDuration,
      stagger: {
        each: staggerDuration,
        from: "random",
      },
    });
  }, [animationStepDuration, onTransitionComplete]);

  useEffect(() => {
    if (autoPlay) {
      const timer = setTimeout(() => {
        animatePixels(true);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [autoPlay, animatePixels]);

  const handleMouseEnter = (): void => {
    if (!isActive && !autoPlay) animatePixels(true);
  };
  const handleMouseLeave = (): void => {
    if (isActive && !autoPlay) animatePixels(false);
  };
  const handleClick = (): void => {
    if (!autoPlay) animatePixels(!isActive);
  };

  const baseContainerClasses = `
    ${className}
    rounded-lg
    w-full
    relative
    overflow-hidden
    ${!autoPlay ? 'cursor-pointer' : ''}
  `;

  return (
    <div
      ref={containerRef}
      className={baseContainerClasses}
      style={style}
      onMouseEnter={!isComponentTouchDevice && !autoPlay ? handleMouseEnter : undefined}
      onMouseLeave={!isComponentTouchDevice && !autoPlay ? handleMouseLeave : undefined}
      onClick={isComponentTouchDevice && !autoPlay ? handleClick : undefined}
    >
      <div style={{ paddingTop: aspectRatio }} />

      <div className="absolute inset-0 w-full h-full">{firstContent}</div>

      <div
        ref={activeRef}
        className="absolute inset-0 w-full h-full z-[2]"
        style={{ display: "none" }}
      >
        {secondContent}
      </div>

      <div
        ref={pixelGridRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[3]"
      />
    </div>
  );
}; 