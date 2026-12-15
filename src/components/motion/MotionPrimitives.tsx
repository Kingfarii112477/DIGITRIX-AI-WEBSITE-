import {
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const AGENCY_EASE = [0.16, 1, 0.3, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.14,
} as const;

export function ScrollProgressBeam() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReduced) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-gradient-to-r from-[#176BFF] via-[#16C8F5] to-[#7546EF]"
    />
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 22,
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: prefersReduced ? 0 : 0.62,
        delay: prefersReduced ? 0 : delay,
        ease: AGENCY_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface Perspective3DRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'flip';
  distance?: number;
}

export function Perspective3DReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 36,
}: Perspective3DRevealProps) {
  const prefersReduced = useReducedMotion();

  const getInitialTransform = () => {
    switch (direction) {
      case 'left':
        return {
          opacity: 0,
          x: -distance,
          y: 12,
          rotateY: 16,
          rotateX: 4,
          scale: 0.94,
        };
      case 'right':
        return {
          opacity: 0,
          x: distance,
          y: 12,
          rotateY: -16,
          rotateX: 4,
          scale: 0.94,
        };
      case 'flip':
        return {
          opacity: 0,
          y: distance,
          rotateX: 22,
          scale: 0.92,
        };
      case 'up':
      default:
        return {
          opacity: 0,
          y: distance,
          rotateX: 14,
          scale: 0.95,
        };
    }
  };

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : getInitialTransform()}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
      }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: prefersReduced ? 0 : 0.72,
        delay: prefersReduced ? 0 : delay,
        ease: AGENCY_EASE,
      }}
      style={{
        transformPerspective: 1100,
        transformOrigin: 'center bottom',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxLayerProps {
  children: ReactNode;
  targetRef: RefObject<HTMLElement | null>;
  yRange?: [number, number];
  xRange?: [number, number];
  rotateRange?: [number, number];
  scaleRange?: [number, number];
  offset?: ['start end' | 'start start', 'end start' | 'end end'];
  className?: string;
}

export function ParallaxLayer({
  children,
  targetRef,
  yRange = [0, 0],
  xRange = [0, 0],
  rotateRange = [0, 0],
  scaleRange = [1, 1],
  offset = ['start end', 'end start'],
  className = '',
}: ParallaxLayerProps) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset,
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });

  const y = useTransform(smoothProgress, [0, 1], yRange);
  const x = useTransform(smoothProgress, [0, 1], xRange);
  const rotate = useTransform(smoothProgress, [0, 1], rotateRange);
  const scale = useTransform(smoothProgress, [0, 1], scaleRange);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      style={{ y, x, rotate, scale }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface DepthImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function DepthImageReveal({
  children,
  delay = 0,
  className = '',
}: DepthImageRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 1 }
          : {
              opacity: 0,
              scale: 1.1,
              rotateX: 8,
              clipPath: 'inset(10% 0% 10% 0% round 12px)',
            }
      }
      whileInView={{
        opacity: 1,
        scale: 1,
        rotateX: 0,
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
      }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: prefersReduced ? 0 : 0.78,
        delay: prefersReduced ? 0 : delay,
        ease: AGENCY_EASE,
      }}
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerGroup({
  children,
  className = '',
  staggerDelay = 0.08,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReduced ? 0 : staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, y: 26, rotateX: 12, scale: 0.96 },
        visible: {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          transition: {
            duration: prefersReduced ? 0 : 0.64,
            ease: AGENCY_EASE,
          },
        },
      }}
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MagneticWrapperProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrapper({
  children,
  className = '',
  strength = 0.24,
}: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setCanHover(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
    }
  }, []);

  if (prefersReduced || !canHover) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onPointerMove={(event) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const deltaX = (event.clientX - (rect.left + rect.width / 2)) * strength;
        const deltaY = (event.clientY - (rect.top + rect.height / 2)) * strength;
        x.set(deltaX);
        y.set(deltaY);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 6.5,
  glowColor = 'rgba(23, 107, 255, 0.14)',
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const scale = useMotionValue(1);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const springRotateX = useSpring(rotateX, { stiffness: 210, damping: 22 });
  const springRotateY = useSpring(rotateY, { stiffness: 210, damping: 22 });
  const springScale = useSpring(scale, { stiffness: 240, damping: 24 });
  const springGlareOpacity = useSpring(glareOpacity, { stiffness: 200, damping: 25 });

  const backgroundGlow = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, ${glowColor}, transparent 70%)`;

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setCanHover(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
    }
  }, []);

  if (prefersReduced || !canHover) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{
        transformPerspective: 1050,
        rotateX: springRotateX,
        rotateY: springRotateY,
        scale: springScale,
        transformStyle: 'preserve-3d',
      }}
      onPointerMove={(event) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;

        rotateX.set((0.5 - py) * (maxTilt * 2));
        rotateY.set((px - 0.5) * (maxTilt * 2));
        scale.set(1.015);
        glareX.set(px * 100);
        glareY.set(py * 100);
        glareOpacity.set(1);
      }}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
        scale.set(1);
        glareOpacity.set(0);
      }}
      className={`relative ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: backgroundGlow, opacity: springGlareOpacity }}
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity"
      />
      {children}
    </motion.div>
  );
}

interface CountUpNumberProps {
  target: number;
  prefix?: string;
  suffix?: string;
  padZero?: number;
  formatLocale?: boolean;
  durationMs?: number;
  className?: string;
}

export function CountUpNumber({
  target,
  prefix = '',
  suffix = '',
  padZero = 0,
  formatLocale = false,
  durationMs = 850,
  className = '',
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!isInView || prefersReduced) {
      setDisplayValue(target);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setDisplayValue(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReduced, target, durationMs]);

  const formatted = formatLocale
    ? displayValue.toLocaleString('en-US')
    : padZero > 0
      ? String(displayValue).padStart(padZero, '0')
      : String(displayValue);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
