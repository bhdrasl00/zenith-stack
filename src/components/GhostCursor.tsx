import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Particle {
    id: number;
    x: number;
    y: number;
    char: string;
}

const GhostCursor: React.FC = () => {
    const [particles, setParticles] = useState<Particle[]>([]);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const chars = ['0', '1', '<', '>', '/', '{', '}'];

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY });

            const newParticle: Particle = {
                id: Date.now(),
                x: e.clientX,
                y: e.clientY,
                char: chars[Math.floor(Math.random() * chars.length)]
            };

            setParticles(prev => [...prev.slice(-15), newParticle]);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    initial={{ opacity: 0.8, scale: 1, y: 0 }}
                    animate={{ opacity: 0, scale: 0.5, y: 20 }}
                    transition={{ duration: 0.8 }}
                    onAnimationComplete={() => {
                        setParticles(prev => prev.filter(item => item.id !== p.id));
                    }}
                    style={{
                        position: 'absolute',
                        left: p.x,
                        top: p.y,
                        transform: 'translate(-50%, -50%)',
                    }}
                    className="text-primary font-mono text-[10px] whitespace-nowrap blur-[1px]"
                >
                    {p.char}
                </motion.div>
            ))}
            <motion.div
                animate={{ x: mousePos.x, y: mousePos.y }}
                transition={{ type: 'spring', damping: 20, stiffness: 300, mass: 0.5 }}
                className="absolute w-4 h-4 rounded-full border border-primary/40 bg-primary/10 -translate-x-1/2 -translate-y-1/2"
            />
        </div>
    );
};

export default GhostCursor;

