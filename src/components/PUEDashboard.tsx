import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Thermometer, Wind, Activity, BarChart3, ShieldCheck } from 'lucide-react';

const PUEDashboard: React.FC = () => {
    const [pue, setPue] = useState(1.082);
    const [itLoad, setItLoad] = useState(842);
    const [coolingLoad, setCoolingLoad] = useState(68);

    useEffect(() => {
        const interval = setInterval(() => {
            setPue(1.08 + Math.random() * 0.005);
            setItLoad(prev => prev + (Math.random() > 0.5 ? 1 : -1));
            setCoolingLoad(prev => prev + (Math.random() > 0.5 ? 0.5 : -0.5));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="pue-dashboard" className="section-padding bg-slate-950 relative overflow-hidden">
            {/* Background Tech Grid */}
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:32px_32px]"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="flex-1">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-500/10 rounded-full border border-emerald-500/20"
                        >
                            Exclusive: Energy Efficiency Monitoring
                        </motion.div>
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-8 uppercase tracking-tighter italic">
                            Real-Time <span className="text-emerald-500">PUE</span> Dashboard
                        </h2>
                        <p className="text-slate-400 text-lg font-medium leading-relaxed mb-10 max-w-xl">
                            ZenithStack veri merkezlerinin enerji verimliliğini anlık olarak takip edin. Endüstri standardı olan 1.5'in çok altında, 1.08 PUE değeriyle ultra verimli operasyon yönetiyoruz.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition-all">
                                <Activity className="text-emerald-500 mb-4" size={24} />
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Carbon Footprint</div>
                                <div className="text-2xl font-black text-white">Net Zero <span className="text-xs text-emerald-500 italic">Target 2028</span></div>
                            </div>
                            <div className="p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition-all">
                                <ShieldCheck className="text-emerald-500 mb-4" size={24} />
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Grid Stability</div>
                                <div className="text-2xl font-black text-white">99.999% <span className="text-xs text-emerald-500 italic">Resilient</span></div>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 w-full">
                        <div className="glass-morphism rounded-[3rem] border border-white/10 p-8 md:p-12 relative overflow-hidden bg-slate-900/40">
                            {/* Dashboard Header */}
                            <div className="flex justify-between items-center mb-10 border-b border-white/5 pb-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                                    <span className="text-[10px] font-black text-white uppercase tracking-widest">System Online: Mersin-DC1</span>
                                </div>
                                <BarChart3 className="text-slate-600" size={20} />
                            </div>

                            {/* PUE Gauge Simulation */}
                            <div className="flex flex-col items-center justify-center py-10 relative">
                                <svg className="w-64 h-64 -rotate-90">
                                    <circle cx="128" cy="128" r="110" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                                    <motion.circle
                                        cx="128" cy="128" r="110"
                                        fill="none"
                                        stroke="#10b981"
                                        strokeWidth="12"
                                        strokeDasharray="691"
                                        initial={{ strokeDashoffset: 691 }}
                                        animate={{ strokeDashoffset: 691 - (691 * 0.85) }}
                                        transition={{ duration: 2, ease: "easeOut" }}
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <div className="text-6xl font-black text-white tracking-tighter italic">{pue.toFixed(3)}</div>
                                    <div className="text-[13px] font-black text-emerald-500 uppercase tracking-[0.3em] mt-2">Current PUE</div>
                                </div>
                            </div>

                            {/* Metrics Grid */}
                            <div className="grid grid-cols-3 gap-4 mt-10">
                                <div className="flex flex-col items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <Zap size={16} className="text-yellow-500 mb-2" />
                                    <div className="text-lg font-black text-white">{itLoad} kW</div>
                                    <div className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mt-1">IT Load</div>
                                </div>
                                <div className="flex flex-col items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <Wind size={16} className="text-blue-500 mb-2" />
                                    <div className="text-lg font-black text-white">{coolingLoad.toFixed(1)} kW</div>
                                    <div className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mt-1">Cooling</div>
                                </div>
                                <div className="flex flex-col items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <Thermometer size={16} className="text-red-500 mb-2" />
                                    <div className="text-lg font-black text-white">21.8°C</div>
                                    <div className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mt-1">Inlet Temp</div>
                                </div>
                            </div>

                            {/* Efficiency Mode Toggle Visual */}
                            <div className="mt-8 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                    <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Hyper-Efficient Mode Active</span>
                                </div>
                                <div className="text-[10px] font-black text-slate-500 italic">Saving 14.2% Grid Power</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PUEDashboard;

