import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
    const [isVisible, setIsVisible] = useState(false);
    const [isHovering, setIsHovering] = useState(false);

    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    const springX = useSpring(mouseX, { stiffness: 250, damping: 24, mass: 0.2 });
    const springY = useSpring(mouseY, { stiffness: 250, damping: 24, mass: 0.2 });

    useEffect(() => {
        if (!window.matchMedia('(pointer: fine)').matches) return;

        const updateMousePosition = (e) => {
            mouseX.set(e.clientX - 10);
            mouseY.set(e.clientY - 10);
            setIsVisible(true);
        };

        const handleMouseOver = (e) => {
            const interactive = e.target.closest('a, button, [role="button"], input, textarea, .cursor-hover');
            setIsHovering(Boolean(interactive));
        };

        const handleMouseLeave = () => {
            setIsVisible(false);
        };

        window.addEventListener('mousemove', updateMousePosition, { passive: true });
        document.addEventListener('mouseover', handleMouseOver, { passive: true });
        document.documentElement.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            document.removeEventListener('mouseover', handleMouseOver);
            document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [mouseX, mouseY]);

    if (!isVisible) return null;

    return (
        <motion.div
            aria-hidden="true"
            className="fixed top-0 left-0 w-5 h-5 rounded-full pointer-events-none z-[9999] mix-blend-difference bg-white"
            style={{ x: springX, y: springY }}
            animate={{ scale: isHovering ? 3 : 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        />
    );
}
