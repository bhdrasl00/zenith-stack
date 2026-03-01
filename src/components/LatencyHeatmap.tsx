import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const LatencyHeatmap: React.FC = () => {
    const locations = [
        { city: "Istanbul", ping: "1ms", x: 55, y: 40, heat: "bg-emerald-500" },
        { city: "Frankfurt", ping: "28ms", x: 45, y: 35, heat: "bg-emerald-400" },
        { city: "London", ping: "35ms", x: 40, y: 30, heat: "bg-emerald-400" },
        { city: "New York", ping: "85ms", x: 20, y: 38, heat: "bg-amber-400" },
        { city: "Singapore", ping: "145ms", x: 85, y: 65, heat: "bg-rose-400" },
        { city: "Dubai", ping: "42ms", x: 65, y: 55, heat: "bg-emerald-400" },
        { city: "Tokyo", ping: "190ms", x: 92, y: 45, heat: "bg-rose-500" }
    ];

    return (
        <section id="latency-map" className="section-padding bg-surface/50 relative transition-colors duration-500 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-emerald-500 bg-emerald-500/10 rounded-full border border-emerald-500/20"
                        >
                            <MapPin size={14} /> Global Performans
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-black text-text-main mb-8 leading-tight transition-colors uppercase">
                            Hız <span className="text-gradient">Isı Haritası</span>
                        </h2>
                        <p className="text-slate-500 text-lg font-medium leading-relaxed mb-12 transition-colors">
                            Dünya çapındaki ana ağ çıkışlarımız ve optimize edilmiş peering anlaşmalarımız ile her noktaya en düşük gecikmeyle ulaşın.
                        </p>

                        <div className="space-y-6">
                            <div className="p-8 glass-morphism rounded-3xl border border-border-theme">
                                <div className="text-3xl font-black text-text-main mb-2 transition-colors">1ms</div>
                                <div className="text-xs font-black text-slate-500 uppercase tracking-widest">İstanbul İçi Gecikme</div>
                                <div className="mt-4 w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '99%' }}
                                        className="h-full bg-emerald-500"
                                    ></motion.div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-6 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                                    <div className="text-emerald-500 font-black text-xl">18+</div>
                                    <div className="text-[10px] font-black text-slate-500 uppercase mt-1 transition-colors">Global Peering</div>
                                </div>
                                <div className="p-6 bg-blue-500/5 rounded-2xl border border-blue-500/10">
                                    <div className="text-blue-500 font-black text-xl">Tbps+</div>
                                    <div className="text-[10px] font-black text-slate-500 uppercase mt-1 transition-colors">Ağ Kapasitesi</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative aspect-video glass-morphism rounded-[3rem] border border-border-theme overflow-hidden bg-slate-900/40 p-12">
                        <div className="absolute inset-0 opacity-20 pointer-events-none">
                            <svg viewBox="0 0 1000 500" className="w-full h-full fill-slate-500">
                                <path d="M211.3,101.4c-4.6,1.4-9.3,2.8-13.9,4.2c-5.1,1.5-10.2,3-15.3,4.6c-4.4,1.4-8.8,2.7-13.1,4.1c-5,1.6-10,3.3-15.1,4.9c-4,1.3-8,2.6-12,3.9c-4,1.3-8,2.7-11.9,4.1c-4.1,1.4-8.1,2.9-12.2,4.4c-4,1.5-8.1,3-12.1,4.5c-3.1,1.1-6.1,2.3-9.2,3.5c-4.6,1.8-9.1,3.7-13.6,5.5c-3.5,1.4-7,2.8-10.4,4.3c-2,0.9-4,1.7-6,2.6c-1,0.4-2.1,0.9-3.1,1.3c-0.6,0.3-1.1,0.5-1.7,0.8c-2.3,1-4.7,2.1-7.1,3.1c-4.4,2.2-8.7,4.5-13.1,6.8c-3.6,1.9-7.1,3.7-10.7,5.6c-1.4,0.7-2.7,1.4-4,2.1c-2,1.1-4,2.2-6,3.2c-1.6,0.9-3.2,1.7-4.8,2.6c-0.8,0.4-1.6,0.8-2.3,1.3c-1.8,1-3.6,2.1-5.3,3.3c-0.5,0.3-0.9,0.7-1.4,1c-0.6,0.5-1.1,0.9-1.7,1.4c-0.3,0.2-0.6,0.5-0.8,0.7c-0.2,0.2-0.5,0.4-0.7,0.5c-0.3,0.3-0.5,0.5-0.8,0.8c-0.1,0.1-0.2,0.2-0.3,0.3v0.1c-3.4,4.2-4.1,12.3-1.5,18.1c0.7,1.6,1.6,3.1,2.6,4.5c0.5,0.7,1.1,1.4,1.7,2c1.7,1.8,3.7,3.3,5.8,4.5c0.4,0.2,0.8,0.5,1.2,0.7c0.8,0.4,1.7,0.9,2.5,1.2c0.4,0.1,0.7,0.3,1.1,0.4c0.1,0,0.1,0,0.2,0.1c0.3,0.1,0.5,0.2,0.8,0.3c0.1,0,0.2,0.1,0.2,0.1c1.2,0.4,2.4,0.6,3.6,0.8c1.6,0.2,3.3,0.4,5,0.5h0.1c2,0.1,4.1,0.1,6.1,0.1c1.2,0,2.3,0,3.5-0.1c1-0.1,2.1-0.2,3.1-0.3c0.4,0,0.8-0.1,1.2-0.1c0.1,0,0.1,0,0.2,0c0.3,0,0.6-0.1,0.9-0.1c0.1,0,0.2-0.1,0.3-0.1c0.4-0.1,0.8-0.2,1.3-0.2c0.5-0.1,1-0.2,1.5-0.4c0.5-0.1,0.9-0.2,1.4-0.3c1-0.3,2-0.6,3.1-0.9c4.2-1.3,8.4-2.6,12.6-3.8c4.2-1.2,8.3-2.5,12.5-3.8c4.1-1.3,8.3-2.6,12.4-3.9s8.2-2.7,12.4-4.1c4.2-1.4,8.3-2.8,12.5-4.2c4.1-1.4,8.3-2.8,12.4-4.3c4.1-1.5,8.2-3.1,12.3-4.6c4.1-1.5,8.2-3.1,12.4-4.6c4.2-1.6,8.4-3.2,12.6-4.7c4.2-1.5,8.5-3,12.7-4.5c4-1.4,8-2.8,12-4.2c3.7-1.3,7.4-2.5,11.1-3.8c2.8-0.9,5.5-1.9,8.3-2.8C204.3,103.8,207.8,102.6,211.3,101.4z" />
                                <path d="M472.1,388.4c-4.9,3.7-9.8,7.3-14.7,11c-1.4,1-2.8,2.1-4.2,3.2c-0.8,0.7-1.6,1.4-2.4,2.2c-1.5,1.5-3,2.9-4.5,4.4c-2.3,2.2-4.6,4.3-6.9,6.5c-4,3.8-7.9,7.5-11.9,11.3c-2.8,2.7-5.5,5.3-8.3,8.1c-1.5,1.5-3,2.9-4.5,4.4c-1,1-2,1.9-3.1,2.9c-0.5,0.5-1,1-1.5,1.4s-1.1,1-1.7,1.5c-2.2,2-4.4,4.1-6.6,6.2c-4,3.7-8.1,7.3-12.1,11c-2.8,2.5-5.6,5-8.4,7.5c-1.5,1.3-3,2.7-4.5,4c-1.1,1-2.2,2.1-3.3,3.1c-0.6,0.6-1.2,1.1-1.8,1.7s-1,1-1.5,1.4c-1,0.9-2.1,1.9-3.1,2.9c-1,1-2,2-3.1,2.9c-0.3,0.3-0.6,0.6-0.9,0.9c-0.1,0.1-0.1,0.2-0.2,0.2c-0.3,0.3-0.5,0.7-0.8,1s-0.5,0.6-0.7,0.8c-0.2,0.3-0.4,0.6-0.6,0.8c-0.3,0.4-0.6,0.8-0.9,1.1c-0.1,0.1-0.1,0.1-0.1,0.2c-1.8,2.4-3.5,4.7-5.3,7.1c-1,1.3-2.1,2.5-3.1,3.8c-0.1,0.2-0.2,0.3-0.3,0.5h-0.1l-1,1.2c-0.1,0.1-0.2,0.2-0.3,0.3v0.1c-3.4,4.2-4.1,12.3-1.5,18.1c0.7,1.6,1.6,3.1,2.6,4.5c0.5,0.7,1.1,1.4,1.7,2c1.7,1.8,3.7,3.3,5.8,4.5c0.4,0.2,0.8,0.5,1.2,0.7c0.8,0.4,1.7,0.9,2.5,1.2c0.4,0.1,0.7,0.3,1.1,0.4h0.2c0.3,0.1,0.5,0.2,0.8,0.3h0.1c1,0.3,2,0.6,3.1,0.8c2.4,0.4,4.8,0.6,7.2,0.8h0.2c2,0.1,4,0.1,6.1,0.1c1.2,0,2.3-0.1,3.5-0.1c0.1,0,0.2,0,0.3,0h0.2c0.1,0,0.2,0,0.3-0.1h0.2c0.5-0.1,1-0.2,1.5-0.2c0.1,0,0.1,0,0.2,0c1-0.2,2.1-0.4,3.1-0.6c0.1,0,0.1,0,0.2-0.1l0.3-0.1l0.4-0.1l0.5-0.1c12.2-3.3,24.4-6.6,36.5-9.9c12-3.3,23.9-6.6,35.9-9.9c12.1-3.3,24.2-6.6,36.3-9.9c12.1-3.3,24.3-6.6,36.4-9.9c12.1-3.3,24.2-6.6,36.3-9.9c12.1-3.3,24.2-6.6,36.3-9.9c12.1-3.3,24.2-6.6,36.4-9.9c12.1-3.3,24.2-6.6,36.3-9.9c12.1-3.3,24.2-6.6,36.4-9.9c12.3-3.3,24.6-6.7,36.9-10.1c12.2-3.4,24.5-6.8,36.7-10.1c4.9-1.4,9.9-2.7,14.8-4.1c11.7-3.2,23.5-6.4,35.2-9.6c4-1.1,8-2.2,12-3.3c3.7-1,7.3-2,11-3c2.8-0.8,5.5-1.5,8.3-2.3c2.9-0.8,5.8-1.5,8.7-2.3l0.3-0.1c3.5-0.9,6.9-1.9,10.4-2.8c4.6-1.3,9.1-2.6,13.7-3.9c3.1-0.9,6.2-1.8,9.3-2.8c4-1.1,8.1-2.3,12.1-3.4c4.1-1.2,8.1-2.4,12.2-3.6c4-1.2,8-2.4,11.9-3.7c4.1-1.3,8.2-2.5,12.2-3.8c4.1-1.3,8.1-2.6,12.2-4c4.1-1.4,8.1-2.7,12.2-4.1s8.1-2.8,12.2-4.2c3.1-1.1,6.2-2.2,9.3-3.3c4.7-1.7,9.3-3.5,14-5.2c3.5-1.3,6.9-2.7,10.4-4c2-0.8,4-1.6,6-2.4l3.1-1.2l1.7-0.7c2.3-1,4.6-2,6.9-3c4.7-2.1,9.3-4.1,14-6.2c3.6-1.6,7.2-3.3,10.8-5c1.4-0.6,2.8-1.3,4.1-1.9c2.1-1,4.1-2.1,6.2-3.1c1.6-0.8,3.3-1.7,4.9-2.6c0.8-0.4,1.6-0.8,2.4-1.3c1.9-1.1,3.7-2.1,5.6-3.3c0.5-0.3,1-0.7,1.5-1c0.1-0.1,0.2-0.2,0.3-0.2v-0.1c3.4-4.2,4.1-12.3,1.5-18.1c-0.7-1.6-1.6-3.1-2.6-4.5c-0.5-0.7-1.1-1.4-1.7-2c-1.7-1.8-3.7-3.3-5.8-4.5c-0.4-0.2-0.8-0.5-1.2-0.7c-0.8-0.4-1.7-0.9-2.5-1.2c-0.4-0.1-0.7-0.3-1.1-0.4l-0.2-0.1c-0.3-0.1-0.5-0.2-0.8-0.3l-0.1-0.1c-1.2-0.4-2.4-0.6-3.6-0.8s-3.3-0.4-5-0.5h-0.1c-2-0.1-4.1-0.1-6.1-0.1c-1.2,0-2.3,0-3.5,0.1c-1,0.1-2.1,0.2-3.1,0.3c-0.4,0-0.8,0.1-1.2,0.1h-0.2c-0.3,0-0.6,0.1-0.9,0.1l-0.3,0.1l-1.3,0.2l-1.5,0.4c-0.5,0.1-0.9,0.2-1.4,0.3c-1,0.3-2,0.6-3.1,0.9c-12.2,3.3-24.3,6.6-36.5,9.9c-12,3.3-23.9,6.6-35.9,9.9c-12.2,3.3-24.3,6.6-36.5,9.9s-24.3,6.6-36.5,9.9s-24.3,6.6-36.5,9.9s-24.3,6.6-36.5,9.9s-24.3,6.6-36.5,9.9s-24.3,6.6-36.5,9.9s-24.3,6.6-36.5,9.9c-12.3,3.3-24.6,6.7-36.9,10.1C508.8,378.3,490.5,383.4,472.1,388.4z" />
                            </svg>
                        </div>

                        {locations.map((loc, i) => (
                            <motion.div
                                key={i}
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                                className="absolute -translate-x-1/2 -translate-y-1/2 group"
                            >
                                <div className={`w-4 h-4 rounded-full ${loc.heat} shadow-glow-primary animate-pulse`}></div>

                                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/80 backdrop-blur-md rounded-lg border border-white/20 opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap">
                                    <div className="text-[10px] font-black text-white uppercase tracking-widest">{loc.city}</div>
                                    <div className="text-[12px] font-black text-emerald-400">{loc.ping}</div>
                                </div>
                            </motion.div>
                        ))}

                        <div className="absolute top-8 right-8 flex items-center gap-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                            <span className="flex items-center gap-2"><div className="w-2 h-2 bg-emerald-500 rounded-full"></div> &lt;20ms</span>
                            <span className="flex items-center gap-2"><div className="w-2 h-2 bg-amber-500 rounded-full"></div> 20-100ms</span>
                            <span className="flex items-center gap-2"><div className="w-2 h-2 bg-rose-500 rounded-full"></div> &gt;100ms</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LatencyHeatmap;

