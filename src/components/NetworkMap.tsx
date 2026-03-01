import React from 'react';
import { motion } from 'framer-motion';
import { Network, Activity, ShieldCheck, Zap } from 'lucide-react';

const NetworkMap: React.FC = () => {
    const nodes = [
        { id: 1, name: "Mersin (HQ)", x: 60, y: 40, active: true },
        { id: 2, name: "Frankfurt", x: 45, y: 30, ping: "42ms" },
        { id: 3, name: "London", x: 41, y: 28, ping: "51ms" },
        { id: 4, name: "New York", x: 25, y: 35, ping: "108ms" },
        { id: 5, name: "Dubai", x: 65, y: 50, ping: "28ms" },
        { id: 6, name: "Singapore", x: 80, y: 70, ping: "145ms" }
    ];

    return (
        <section id="network" className="section-padding bg-surface/50 transition-colors duration-500 relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-emerald-500 bg-emerald-500/10 rounded-full border border-emerald-500/20"
                    >
                        Bağlılık & Kapasite
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 transition-colors uppercase">
                        Global <span className="text-gradient">Omurga Ağımız</span>
                    </h2>
                    <p className="text-slate-500 font-medium transition-colors">
                        Düşük gecikme süreli, yedekli ve 100Gbps+ kapasiteli global ağımızla dünyayı birbirine bağlıyoruz.
                    </p>
                </div>

                <div className="relative glass-morphism rounded-[3rem] p-8 md:p-20 overflow-hidden transition-colors">
                    <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none"></div>

                    {/* Simplified Map Background */}
                    <div className="relative aspect-video w-full max-w-5xl mx-auto border border-border-theme rounded-3xl bg-surface/40 p-1 overflow-hidden transition-colors">
                        <svg viewBox="0 0 100 100" className="w-full h-full opacity-60">
                            {/* Connection Lines from Mersin */}
                            {nodes.filter(n => !n.active).map(n => (
                                <motion.line
                                    key={n.id}
                                    x1="60" y1="40" x2={n.x} y2={n.y}
                                    stroke="var(--primary)"
                                    strokeWidth="0.5"
                                    strokeDasharray="2,2"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    whileInView={{ pathLength: 1, opacity: 0.4 }}
                                    viewport={{ once: true }}
                                />
                            ))}

                            {/* Ping Animation Dots */}
                            {nodes.filter(n => !n.active).map(n => (
                                <motion.circle
                                    key={`pulse-${n.id}`}
                                    cx={n.x} cy={n.y} r="0.8"
                                    fill="var(--primary)"
                                    animate={{ r: [0.8, 2, 0.8], opacity: [0.3, 0.8, 0.3] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
                                />
                            ))}
                        </svg>

                        {/* Interactive Nodes Overlay */}
                        {nodes.map(node => (
                            <motion.div
                                key={node.id}
                                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                                className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                            >
                                <div className={`w-4 h-4 rounded-full ${node.active ? 'bg-primary ring-4 ring-primary/20 scale-125' : 'bg-slate-400 group-hover:bg-primary'} transition-all shadow-lg`}></div>
                                <div className="absolute top-6 left-1/2 -translate-x-1/2 glass-morphism px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-20 shadow-2xl">
                                    <div className="text-[10px] font-black text-text-main uppercase">{node.name}</div>
                                    {!node.active && <div className="text-[9px] font-bold text-primary">{node.ping} Latency</div>}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 border-t border-border-theme pt-16">
                        <div className="space-y-2">
                            <div className="text-emerald-500 mb-4"><Activity size={24} /></div>
                            <div className="text-2xl font-black text-text-main transition-colors">100Gbps+</div>
                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Ağ Omurgası</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-primary mb-4"><Network size={24} /></div>
                            <div className="text-2xl font-black text-text-main transition-colors">Tier 3</div>
                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Veri Merkezi</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-secondary mb-4"><ShieldCheck size={24} /></div>
                            <div className="text-2xl font-black text-text-main transition-colors">99.99%</div>
                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">SLA Garantisi</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-indigo-500 mb-4"><Zap size={24} /></div>
                            <div className="text-2xl font-black text-text-main transition-colors">4ms</div>
                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">TR İçi Ping</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NetworkMap;

