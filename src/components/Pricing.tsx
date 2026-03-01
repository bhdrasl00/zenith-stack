import React from 'react';
import { motion } from 'framer-motion';
import { Check, Cpu, Activity } from 'lucide-react';

const serverConfigs = [
    {
        name: "Nexus Gamer Lite",
        cpu: "Ryzen 5 5600G",
        ram: "16GB DDR4",
        disk: "256GB NVMe",
        traffic: "5TB",
        price: "2.500",
        color: "from-green-500/20 to-emerald-500/20",
        isGame: true
    },
    {
        name: "Nexus Gamer Pro",
        cpu: "Ryzen 9 7950X",
        ram: "32GB DDR5",
        disk: "1TB NVMe Gen4",
        traffic: "15TB",
        price: "5.500",
        color: "from-purple-500/20 to-pink-500/20",
        isGame: true
    },
    {
        name: "Nexus Start",
        cpu: "8 Core Xeon",
        ram: "32GB DDR4",
        disk: "512GB NVMe",
        traffic: "10TB",
        price: "10.000",
        color: "from-blue-500/20 to-cyan-500/20"
    },
    {
        name: "Nexus Pro",
        cpu: "16 Core Xeon",
        ram: "64GB DDR4",
        disk: "1TB NVMe",
        traffic: "25TB",
        price: "14.500",
        color: "from-cyan-500/20 to-primary/20"
    },
    {
        name: "AMD EPYC Silver",
        cpu: "24 Core EPYC",
        ram: "128GB DDR4",
        disk: "2TB NVMe",
        traffic: "50TB",
        price: "18.000",
        color: "from-primary/20 to-secondary/20"
    },
    {
        name: "Nexus Enterprise",
        cpu: "32 Core Xeon",
        ram: "128GB DDR4",
        disk: "2TB NVMe Gen4",
        traffic: "100TB",
        price: "22.500",
        color: "from-indigo-500/20 to-purple-500/20"
    },
    {
        name: "AMD EPYC Gold",
        cpu: "48 Core EPYC",
        ram: "256GB DDR4",
        disk: "4TB NVMe RAID",
        traffic: "Sınırsız",
        price: "27.000",
        color: "from-secondary/20 to-pink-500/20"
    },
    {
        name: "Nexus Titan",
        cpu: "64 Core Xeon Dual",
        ram: "512GB DDR4",
        disk: "8TB NVMe RAID",
        traffic: "Sınırsız",
        price: "31.500",
        color: "from-pink-500/20 to-red-500/20"
    },
    {
        name: "AMD EPYC Platinum",
        cpu: "96 Core EPYC",
        ram: "768GB DDR4",
        disk: "12TB NVMe RAID",
        traffic: "Sınırsız",
        price: "35.000",
        color: "from-orange-500/20 to-yellow-500/20"
    },
    {
        name: "Nexus Quantum",
        cpu: "128 Core EPYC Dual",
        ram: "1TB DDR4",
        disk: "20TB NVMe Enterprise",
        traffic: "Sınırsız",
        price: "38.500",
        color: "from-emerald-500/20 to-teal-500/20"
    },
    {
        name: "Nexus Ultimate",
        cpu: "Custom High-End",
        ram: "2TB DDR4",
        disk: "40TB NVMe Enterprise",
        traffic: "Sınırsız 10G",
        price: "40.000",
        color: "from-primary/30 to-secondary/30"
    }
];

const Pricing: React.FC = () => {
    return (
        <section id="pricing" className="section-padding bg-surface/50 transition-colors duration-500">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-primary bg-primary/10 rounded-full border border-primary/20"
                    >
                        Fiyatlandırma
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 transition-colors uppercase">
                        Yüksek Performans, <span className="text-gradient">Şeffaf Fiyatlar</span>
                    </h2>
                    <p className="text-slate-500 font-medium leading-relaxed transition-colors">
                        İhtiyacınıza en uygun konfigürasyonu seçin. Tüm sunucularımız Mersin lokasyonlu olup, Türk Telekom fiber altyapısı ile desteklenmektedir.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {serverConfigs.map((config, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ y: -10 }}
                            className={`relative p-8 rounded-[2.5rem] glass-morphism group transition-all duration-300 overflow-hidden`}
                        >
                            {/* Accent Background */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${config.color} opacity-40 group-hover:opacity-60 transition-opacity`}></div>

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <h3 className="text-xl font-black text-text-main group-hover:text-primary transition-colors uppercase">{config.name}</h3>
                                        <div className="flex items-baseline gap-1 mt-2">
                                            <span className="text-3xl font-black text-text-main leading-none transition-colors">₺{config.price}</span>
                                            <span className="text-slate-500 text-sm font-bold uppercase tracking-widest transition-colors">/ay</span>
                                        </div>
                                    </div>
                                    <div className="p-3 rounded-2xl bg-white/10 border border-white/20 text-primary group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg">
                                        <Cpu size={24} />
                                    </div>
                                </div>

                                <div className="space-y-4 mb-10">
                                    <div className="flex items-center gap-3 text-slate-500 text-sm font-semibold transition-colors">
                                        <Check size={16} className="text-primary" />
                                        <span>{config.cpu}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-500 text-sm font-semibold transition-colors">
                                        <Check size={16} className="text-primary" />
                                        <span>{config.ram} BELLEK</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-500 text-sm font-semibold transition-colors">
                                        <Check size={16} className="text-primary" />
                                        <span>{config.disk} DEP.</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-500 text-sm font-semibold transition-colors">
                                        <Activity size={16} className="text-primary" />
                                        <span>{config.traffic} Trafik</span>
                                    </div>
                                </div>

                                <a href="#contact" className="w-full py-4 flex items-center justify-center rounded-2xl font-black text-xs uppercase tracking-widest border border-border-theme text-text-main hover:bg-primary hover:text-white hover:border-primary transition-all active:scale-95 cursor-pointer shadow-sm">
                                    Hemen Yapılandır
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;

