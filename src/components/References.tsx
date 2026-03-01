import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Globe, Cpu, Database, Cloud, Shield, Zap, Activity } from 'lucide-react';

const References: React.FC = () => {
    const companies = [
        { name: "Türk Telekom", icon: <Globe /> }, { name: "Turkcell", icon: <Building2 /> },
        { name: "Vodafone TR", icon: <Cloud /> }, { name: "Getir", icon: <Zap /> },
        { name: "Trendyol", icon: <Database /> }, { name: "Hepsiburada", icon: <Cpu /> },
        { name: "Yemeksepeti", icon: <Activity /> }, { name: "Aselsan", icon: <Shield /> },
        { name: "Havelsan", icon: <Shield /> }, { name: "Baykar", icon: <Zap /> },
        { name: "Thy Teknik", icon: <Building2 /> }, { name: "Garanti BBVA", icon: <Database /> },
        { name: "Akbank", icon: <Database /> }, { name: "İş Bankası", icon: <Database /> },
        { name: "Ziraat Teknoloji", icon: <Cpu /> }, { name: "QNB Finansbank", icon: <Database /> },
        { name: "Papara", icon: <Zap /> }, { name: "Mina", icon: <Activity /> },
        { name: "Tübitak", icon: <Cpu /> }, { name: "PttTeknoloji", icon: <Globe /> },
        { name: "KoçSistem", icon: <Building2 /> }, { name: "Netaş", icon: <Cloud /> },
        { name: "Logo Yazılım", icon: <Cpu /> }, { name: "Softtech", icon: <Activity /> },
        { name: "Foreks", icon: <Zap /> }, { name: "Peak Games", icon: <Activity /> },
        { name: "Dream Games", icon: <Activity /> }, { name: "Martı", icon: <Zap /> },
        { name: "İyzico", icon: <Shield /> }, { name: "PayTR", icon: <Shield /> }
    ];

    return (
        <section id="references" className="section-padding bg-surface relative overflow-hidden transition-colors duration-500">
            <div className="container mx-auto px-4 mb-16">
                <div className="text-center max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-primary bg-primary/10 rounded-full border border-primary/20"
                    >
                        Güçlü Referanslar
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 uppercase tracking-tighter transition-colors">
                        Bize <span className="text-gradient">Güvenen</span> 1000+ Şirket
                    </h2>
                    <p className="text-slate-500 font-medium transition-colors">
                        Sektörün devlerinden yenilikçi girişimlere kadar geniş bir yelpazede global referanslarımızla altyapımızı kanıtlıyoruz.
                    </p>
                </div>
            </div>

            {/* Scrolling Marquee 1 */}
            <div className="flex whitespace-nowrap overflow-hidden relative mb-8">
                <motion.div
                    animate={{ x: [0, -1000] }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="flex gap-8 items-center"
                >
                    {[...companies, ...companies].map((company, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-4 px-10 py-6 glass-morphism rounded-3xl border border-border-theme flex-shrink-0 group hover:border-primary/40 transition-all"
                        >
                            <div className="text-primary group-hover:scale-110 transition-transform">{company.icon}</div>
                            <span className="text-lg font-black text-text-main uppercase tracking-widest transition-colors">{company.name}</span>
                        </div>
                    ))}
                </motion.div>
                <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-surface to-transparent z-10"></div>
                <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-surface to-transparent z-10"></div>
            </div>

            {/* Scrolling Marquee 2 (Reverse) */}
            <div className="flex whitespace-nowrap overflow-hidden relative">
                <motion.div
                    animate={{ x: [-1000, 0] }}
                    transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                    className="flex gap-8 items-center"
                >
                    {[...companies.reverse(), ...companies].map((company, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-4 px-10 py-6 glass-morphism rounded-3xl border border-border-theme flex-shrink-0 group hover:border-primary/40 transition-all"
                        >
                            <div className="text-emerald-500 group-hover:scale-110 transition-transform">{company.icon}</div>
                            <span className="text-lg font-black text-text-main uppercase tracking-widest transition-colors">{company.name}</span>
                        </div>
                    ))}
                </motion.div>
                <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-surface to-transparent z-10"></div>
                <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-surface to-transparent z-10"></div>
            </div>
        </section>
    );
};

export default References;

