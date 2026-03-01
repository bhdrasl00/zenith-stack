import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const TrustCenter: React.FC = () => {
    const certs = [
        { title: "ISO 27001", desc: "Bilgi Güvenliği Yönetimi" },
        { title: "Tier III Design", desc: "Uptime Institute Standartları" },
        { title: "PCI-DSS", desc: "Ödeme Kartı Sektörü Güvenliği" },
        { title: "ISO 9001", desc: "Kalite Yönetim Sistemi" },
        { title: "KVKK", desc: "Kişisel Verilerin Korunması" },
        { title: "ISO 22301", desc: "İş Sürekliliği Yönetimi" }
    ];

    return (
        <section id="trust" className="section-padding bg-surface/30 surface-effects transition-colors duration-500">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-primary bg-primary/10 rounded-full border border-primary/20"
                    >
                        Güven & Uyumluluk
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 transition-colors uppercase">
                        Global <span className="text-gradient">Standartlarda</span> Güvenlik
                    </h2>
                    <p className="text-slate-500 font-medium transition-colors">
                        ZenithStack, en yüksek global güvenlik standartları ve sertifikasyonlarına sahip altyapısı ile verilerinizi güvence altına alır.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {certs.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="p-6 glass-morphism rounded-2xl flex flex-col items-center text-center group transition-all"
                        >
                            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all shadow-glow-primary">
                                <Award size={24} />
                            </div>
                            <h3 className="text-sm font-black text-text-main mb-1 transition-colors uppercase">{cert.title}</h3>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight transition-colors">{cert.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustCenter;

