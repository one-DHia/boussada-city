import { motion } from 'framer-motion';

export default function SplitText({ children, className, delay = 0 }) {
    const text = children.toString();
    const isArabic = /[\u0600-\u06FF]/.test(text);
    const items = isArabic ? text.split(" ") : text.split("");

    const container = {
        hidden: { opacity: 0 },
        visible: () => ({
            opacity: 1,
            transition: { staggerChildren: isArabic ? 0.2 : 0.05, delayChildren: delay * 0.1 }
        })
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 70
            }
        },
        hidden: {
            opacity: 0,
            y: 50,
            filter: "blur(10px)",
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 70
            }
        }
    };

    return (
        <motion.div
            className={`inline-block overflow-hidden ${className}`}
            variants={container}
            initial="hidden"
            animate="visible"
            dir={isArabic ? 'rtl' : 'ltr'}
        >
            {items.map((item, index) => (
                <motion.span variants={child} key={index} className="inline-block relative">
                    {item === " " ? "\u00A0" : item}
                    {isArabic && index < items.length - 1 && "\u00A0"}
                </motion.span>
            ))}
        </motion.div>
    );
}
