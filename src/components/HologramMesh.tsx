import React from 'react';
import { motion } from 'framer-motion';

const HologramMesh: React.FC = () => {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-20 dark:opacity-40 transition-opacity duration-500">
            {/* Perspective Grid */}
            <div className="absolute inset-0" style={{ perspective: '1000px' }}>
                <motion.div
                    animate={{ rotateX: [15, 20, 15], y: [0, -20, 0] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-x-[-50%] bottom-[-50%] top-[40%] bg-[linear-gradient(to_right,var(--color-primary)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-primary)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"
                    style={{
                        backgroundImage: `linear-gradient(to right, var(--color-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--color-primary) 1px, transparent 1px)`
                    }}
                ></motion.div>
            </div>

            {/* Glowing Points (City Lights) */}
            {[...Array(15)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{
                        opacity: [0, 0.5, 0],
                        scale: [0.5, 1.2, 0.5],
                        x: `${Math.random() * 100}%`,
                        y: `${Math.random() * 100}%`
                    }}
                    transition={{
                        duration: Math.random() * 5 + 5,
                        repeat: Infinity,
                        delay: Math.random() * 5
                    }}
                    className="absolute w-1 h-1 bg-primary rounded-full blur-[2px]"
                ></motion.div>
            ))}

            {/* Data Flow Lines */}
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={`flow-${i}`}
                    initial={{ x: '-10%', y: `${20 + i * 15}%`, opacity: 0 }}
                    animate={{ x: '110%', opacity: [0, 1, 0] }}
                    transition={{
                        duration: Math.random() * 2 + 3,
                        repeat: Infinity,
                        delay: i * 1.5,
                        ease: "linear"
                    }}
                    className="absolute h-[1px] w-40 bg-gradient-to-r from-transparent via-primary to-transparent"
                ></motion.div>
            ))}

            {/* Center Aura */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-primary)_0%,transparent_60%)] opacity-10"></div>
        </div>
    );
};

export default HologramMesh;

