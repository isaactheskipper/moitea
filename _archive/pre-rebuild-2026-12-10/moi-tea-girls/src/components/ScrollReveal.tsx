import { motion, useScroll, useTransform } from 'framer-motion';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  once?: boolean;
  direction?: 'up' | 'down' | 'left' | 'right';
  distance?: string;
  threshold?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  duration = 0.8,
  once = true,
  direction = 'up',
  distance = '40px',
  threshold = 0.1,
}) => {
  // Map direction to transform values
  const getTransform = () => {
    switch (direction) {
      case 'up': return { y: distance, opacity: 0 };
      case 'down': return { y: `-${distance}`, opacity: 0 };
      case 'left': return { x: distance, opacity: 0 };
      case 'right': return { x: `-${distance}`, opacity: 0 };
    }
  };

  const initial = getTransform();

  return (
    <motion.div
      initial={initial}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      viewport={{ once, amount: threshold }}
      className="scroll-reveal"
    >
      {children}
    </motion.div>
  );
};

interface ParallaxImageProps {
  src: string;
  alt: string;
  speed?: number;
  className?: string;
}

export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  speed = 0.2,
  className,
}) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 100 * speed]);

  return (
    <motion.div
      style={{
        overflow: 'hidden',
        ...(className ? { className } : {}),
      }}
    >
      <motion.img
        src={src}
        alt={alt}
        style={{
          y,
          scale: 1.1,
        }}
        className="image-cover w-full h-full"
        loading="lazy"
      />
    </motion.div>
  );
};