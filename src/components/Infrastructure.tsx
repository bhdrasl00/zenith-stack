import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Activity } from 'lucide-react';
import infraImg from '../assets/server_closeup_1772388848709.png';

const Infrastructure: React.FC = () => {
    const points = [
        { title: "Tier-III Tasarım", desc: "Uluslararası standartlarda %99.982 erişilebilirlik." },
        { title: "Türk Telekom Fiber", desc: "Ultra düşük gecikmeli, yedekli fiber omurga altyapısı." },
        { title: "Intel & AMD Gücü", desc: "En son nesil Xeon ve EPYC işlemci seçenekleri." },
        { title: "N+1 Enerji", desc: "Kesintisiz güç kaynakları ve dizel jeneratör desteği." }
    ];

    const techSpecs = [
        { label: "Toplam Bandwidth", value: "1.4 Tbps" },
        { label: "UPS Verimliliği", value: "%99.9" },
        { label: "Soğutma Sistemi", value: "N+2 Hassas Klima" },
        { label: "Depolama Yapısı", value: "100% NVMe Cluster" },
        { label: "Fiziksel Güvenlik", value: "7 Katmanlı Geçiş" },
        { label: "Ortalama Sıcaklık", value: "21.5°C" }
    ];

    return (
        <section id="infrastructure" className="section-padding relative overflow-hidden bg-surface transition-colors duration-500">
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative lg:order-2"
                    >
                        <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full"></div>
                        <img
                            src={infraImg}
                            alt="Data center hardware"
                            className="relative rounded-[2.5rem] shadow-2xl border border-border-theme w-full"
                        />

                        {/* Floating Card - Environment Stats */}
                        <div className="absolute -bottom-10 -right-10 hidden md:block glass-morphism p-8 rounded-3xl shadow-2xl max-w-xs transition-colors border border-primary/20">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 rounded-2xl bg-secondary/10">
                                    <Activity className="text-secondary animate-pulse" />
                                </div>
                                <div className="font-black text-xs text-text-main uppercase tracking-widest">Canlı Ortam Verileri</div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Sıcaklık</div>
                                    <div className="text-xl font-black text-emerald-500">22.4°C</div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Nem</div>
                                    <div className="text-xl font-black text-blue-500">%45</div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Güç Yükü</div>
                                    <div className="text-xl font-black text-amber-500">%62</div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Uptime</div>
                                    <div className="text-xl font-black text-primary">365 GÜN</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:order-1"
                    >
                        <h2 className="text-4xl md:text-5xl font-black text-text-main mb-8 leading-tight tracking-tight transition-colors uppercase">
                            Kusursuz Mühendislik, <br />
                            <span className="text-gradient">Maksimum Performans</span>
                        </h2>
                        <p className="text-slate-500 text-lg mb-12 leading-relaxed font-medium transition-colors">
                            ZenithStack altyapısı, Türk Telekom'un güçlü fiber omurgası ve en son nesil Intel Xeon & AMD EPYC işlemcilerle donatılmıştır.
                            Mersin lokasyonlu merkezimizde verileriniz her zaman en yüksek hızda ve güvende.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-8 mb-12">
                            {points.map((point, index) => (
                                <div key={index} className="flex gap-4 group">
                                    <div className="mt-1 flex-shrink-0 transition-transform group-hover:scale-110">
                                        <CheckCircle2 className="text-primary" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-text-main mb-1 leading-tight group-hover:text-primary transition-colors uppercase">{point.title}</h4>
                                        <p className="text-slate-500 text-sm leading-relaxed font-semibold transition-colors">{point.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Technical Specs Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-t border-border-theme pt-12">
                            {techSpecs.map((spec, i) => (
                                <div key={i} className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                                    <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">{spec.label}</div>
                                    <div className="text-sm font-black text-text-main transition-colors">{spec.value}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Infrastructure;

