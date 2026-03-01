import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, BrainCircuit, Activity } from 'lucide-react';

const TrafficForecast: React.FC = () => {
    return (
        <section id="ai-forecast" className="section-padding bg-surface relative overflow-hidden transition-colors duration-500">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-emerald-500 bg-emerald-500/10 rounded-full border border-emerald-500/20"
                        >
                            <BrainCircuit size={14} /> Yapay Zeka Analitiği
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-black text-text-main mb-8 leading-tight transition-colors uppercase">
                            Yük <span className="text-emerald-500">Tahminleme</span> AI
                        </h2>
                        <p className="text-slate-500 text-lg font-medium leading-relaxed mb-12 transition-colors">
                            Nexus AI, ağ trafiğinizi milisaniyelik hassasiyetle analiz ederek önümüzdeki 24 saatin yük haritasını çıkarır. Sistemsel darboğazlar oluşmadan önce kaynakları otomatik optimize eder.
                        </p>

                        <div className="p-8 glass-morphism rounded-3xl border border-border-theme relative overflow-hidden">
                            <div className="flex justify-between items-end h-40 gap-2">
                                {[40, 60, 45, 80, 55, 90, 70, 85, 40, 60].map((h, i) => (
                                    <div key={i} className="flex-grow flex flex-col justify-end gap-2 group">
                                        <motion.div
                                            initial={{ height: 0 }}
                                            whileInView={{ height: `${h}%` }}
                                            className={`${i > 6 ? 'bg-emerald-500/40 border-emerald-500' : 'bg-primary/20 border-primary'} border-t-2 w-full transition-all group-hover:brightness-125`}
                                        ></motion.div>
                                        <div className="text-[8px] font-black text-slate-500 text-center uppercase">{i + 12}:00</div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
                                <span className="flex items-center gap-2"><div className="w-2 h-2 bg-primary rounded-full"></div> Mevcut Veri</span>
                                <span className="flex items-center gap-2"><div className="w-2 h-2 bg-emerald-500 rounded-full"></div> AI Tahmini</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        {[
                            { icon: <TrendingUp />, label: "Doğruluk Payı", value: "%99.4", desc: "Geçmiş veri analizi" },
                            { icon: <Activity />, label: "Oto-Scale Hızı", value: "<15sn", desc: "Anlık kaynak artırımı" },
                            { icon: <BrainCircuit />, label: "Öğrenilen Desen", value: "840K", desc: "Trafik kombinasyonu" },
                            { icon: <Activity />, label: "Enerji Tasarrufu", value: "%22", desc: "Idle optimizasyonu" }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="p-8 glass-morphism rounded-[2.5rem] border border-border-theme"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6">
                                    {item.icon}
                                </div>
                                <div className="text-3xl font-black text-text-main transition-colors mb-2">{item.value}</div>
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 transition-colors">{item.label}</div>
                                <div className="text-[10px] text-slate-400 font-medium">{item.desc}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrafficForecast;

