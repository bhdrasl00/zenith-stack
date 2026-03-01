import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ShieldAlert, ShieldCheck, Zap, Activity, Lock } from 'lucide-react';

const ShieldSection: React.FC = () => {
    const [attacks, setAttacks] = useState<any[]>([]);
    const [stats, setStats] = useState({
        blocked: 12450892,
        load: 12,
        activeSectors: 24
    });

    useEffect(() => {
        const interval = setInterval(() => {
            const newAttack = {
                id: Math.random(),
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 4 + 2
            };
            setAttacks(prev => [...prev.slice(-15), newAttack]);
            setStats(prev => ({
                ...prev,
                blocked: prev.blocked + Math.floor(Math.random() * 100),
                load: Math.floor(Math.random() * 5) + 10
            }));
        }, 800);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="security-elite" className="section-padding bg-surface relative overflow-hidden transition-colors duration-500">
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-primary)_0%,transparent_70%)]"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-rose-500 bg-rose-500/10 rounded-full border border-rose-500/20"
                        >
                            <ShieldAlert size={14} /> Canlı Güvenlik Ağı
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-black text-text-main mb-8 leading-tight transition-colors uppercase">
                            Nexus <span className="text-rose-500">Shield</span> Pro+
                        </h2>
                        <p className="text-slate-500 text-lg font-medium leading-relaxed mb-12 transition-colors">
                            Dünyanın en gelişmiş DDoS koruma altyapısı ile sunucularınız her an güvende. Yapay zeka destekli Nexus Shield, saldırıları henüz omurgamıza ulaşmadan saniyeler içinde absorbe eder.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            {[
                                { icon: <ShieldCheck className="text-emerald-500" />, label: "Engellenen Saldırı", value: stats.blocked.toLocaleString(), sub: "Toplam" },
                                { icon: <Zap className="text-rose-500" />, label: "Ağ Yükü", value: `%${stats.load}`, sub: "Stabil" },
                                { icon: <Activity className="text-blue-500" />, label: "Tepki Süresi", value: "0.2ms", sub: "Ultra Hızlı" },
                                { icon: <Lock className="text-amber-500" />, label: "SSL Sertifikası", value: "Sınırsız", sub: "Ücretsiz" }
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -5 }}
                                    className="p-6 glass-morphism rounded-3xl border border-border-theme transition-all"
                                >
                                    <div className="mb-4">{stat.icon}</div>
                                    <div className="text-2xl font-black text-text-main transition-colors mb-1">{stat.value}</div>
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="aspect-square glass-morphism rounded-[3rem] border border-rose-500/20 bg-black/20 p-8 overflow-hidden relative">
                            {/* Scanning Radar Effect */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 border-r-2 border-rose-500/30 rounded-full scale-[0.9]"
                            ></motion.div>

                            <div className="absolute inset-0 flex items-center justify-center opacity-20">
                                <div className="w-[80%] h-[80%] border border-rose-500/20 rounded-full"></div>
                                <div className="absolute w-[60%] h-[60%] border border-rose-500/20 rounded-full"></div>
                                <div className="absolute w-[40%] h-[40%] border border-rose-500/20 rounded-full"></div>
                            </div>

                            {/* Center Shield Icon */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="w-24 h-24 bg-rose-500/20 rounded-full flex items-center justify-center border border-rose-500/40 shadow-glow-rose"
                                >
                                    <Shield size={48} className="text-rose-500" />
                                </motion.div>
                            </div>

                            {/* Attack Particles */}
                            <AnimatePresence>
                                {attacks.map(attack => (
                                    <motion.div
                                        key={attack.id}
                                        initial={{ opacity: 0, scale: 0, x: `${attack.x}%`, y: `${attack.y}%` }}
                                        animate={{
                                            opacity: [0, 1, 0],
                                            scale: [0.5, 1.5, 0.5],
                                            x: "50%",
                                            y: "50%"
                                        }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className="absolute w-2 h-2 bg-rose-400 rounded-full blur-[2px]"
                                    ></motion.div>
                                ))}
                            </AnimatePresence>

                            <div className="absolute bottom-8 left-8 right-8 p-4 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10">
                                <div className="flex justify-between items-center text-[10px] font-black text-rose-500 uppercase tracking-widest">
                                    <span className="flex items-center gap-2"><div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></div> Live Probe</span>
                                    <span>Nexus-DC-TR-01</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ShieldSection;

