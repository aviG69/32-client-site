import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

// Page transition variants - Apple-style smooth transitions
const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98,
  },
  enter: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94], // Apple's spring curve
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 1.02,
    transition: {
      duration: 0.25,
      ease: [0.55, 0.055, 0.675, 0.19], // Apple's ease-in
    },
  },
};

// Container variants for staggered children
const containerVariants = {
  initial: { opacity: 0 },
  enter: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

// Item variants for staggered animations
const itemVariants = {
  initial: { opacity: 0, y: 20 },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.2,
      ease: [0.55, 0.055, 0.675, 0.19],
    },
  },
};

/**
 * PageTransitionWrapper - wraps page content for smooth transitions
 */
export function PageTransitionWrapper({ children }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="enter"
        exit="exit"
        variants={pageVariants}
        style={{ width: '100%' }}
      >
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * StaggerContainer - for components that need staggered children animations
 */
export function StaggerContainer({ children, className = '', ...props }) {
  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="initial"
      animate="enter"
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggerItem - individual items in a staggered container
 */
export function StaggerItem({ children, className = '', delay = 0, ...props }) {
  return (
    <motion.div
      className={className}
      variants={itemVariants}
      transition={{ delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * FadeInUp - simple fade in up animation
 */
export function FadeInUp({ children, className = '', delay = 0, ...props }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * FadeIn - simple fade in animation
 */
export function FadeIn({ children, className = '', delay = 0, ...props }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * ScaleIn - scale in animation
 */
export function ScaleIn({ children, className = '', delay = 0, ...props }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.5,
        ease: [0.34, 1.56, 0.64, 1], // Spring
        delay,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * SlideInRight - slide in from right
 */
export function SlideInRight({ children, className = '', delay = 0, ...props }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * SlideInLeft - slide in from left
 */
export function SlideInLeft({ children, className = '', delay = 0, ...props }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * HoverLift - lift on hover (for cards)
 */
export function HoverLift({ children, className = '', ...props }) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -8, transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * MagneticButton - button with magnetic hover effect
 */
export function MagneticButton({ children, className = '', onClick, ...props }) {
  return (
    <motion.button
      className={className}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
}

/**
 * Parallax - parallax scroll effect
 */
export function Parallax({ children, speed = 0.3, className = '', ...props }) {
  return (
    <motion.div
      className={className}
      style={{ transform: `translateY(${speed * 100}%)` }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * ScrollReveal - reveals content on scroll using framer-motion's viewport
 */
export function ScrollReveal({ 
  children, 
  className = '', 
  once = true,
  margin = "-100px",
  ...props 
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin }}
      transition={{
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggeredList - list with staggered children
 */
export function StaggeredList({ children, className = '', staggerDelay = 0.08, ...props }) {
  return (
    <motion.ul
      className={className}
      variants={{
        initial: { opacity: 0 },
        enter: {
          opacity: 1,
          transition: { staggerChildren: staggerDelay },
        },
      }}
      initial="initial"
      animate="enter"
      {...props}
    >
      {React.Children.map(children, (child, index) => 
        React.cloneElement(child, {
          variants: {
            initial: { opacity: 0, y: 20 },
            enter: { 
              opacity: 1, 
              y: 0,
              transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
            },
          },
        })
      )}
    </motion.ul>
  );
}

export default PageTransitionWrapper;