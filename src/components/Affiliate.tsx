import React from 'react';
import { motion } from 'framer-motion';
import { Users, Gift, TrendingUp, Handshake } from 'lucide-react';

const Affiliate: React.FC = () => {
    return (
        <section id="affiliate" className="section-padding bg-surface transition-colors duration-500 relative">
            <div className="container mx-auto px-4">
                <div className="glass-morphism rounded-[3rem] p-8 md:p-20 overflow-hidden transition-colors">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-secondary bg-secondary/10 rounded-full border border-secondary/20">
                                Ortaklık Programı
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-text-main mb-8 leading-tight transition-colors uppercase">
                                Birlikte <span className="text-secondary">Kazanalım</span>
                            </h2>
                            <p className="text-slate-500 text-lg font-medium leading-relaxed mb-10 transition-colors">
                                ZenithStack gücünü çevrenizle paylaşın. Referans olduğunuz her müşteri için ömür boyu komisyon veya kullanım kredisi kazanma fırsatını kaçırmayın.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <button className="glow-btn !bg-secondary shadow-secondary/20 hover:shadow-secondary/40">Şimdi Başvur</button>
                                <button className="px-8 py-3 rounded-xl border-2 border-border-theme text-slate-500 font-bold hover:border-secondary hover:text-secondary transition-all shadow-sm">Detaylı Bilgi</button>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                { icon: <Gift />, title: "%15 Komisyon", desc: "Her ödemeden düzenli pay." },
                                { icon: <TrendingUp />, title: "Anlık Takip", desc: "Özel affiliate paneli." },
                                { icon: <Users />, title: "Ömür Boyu", desc: "Müşteri kaldığı sürece kazanç." },
                                { icon: <Handshake />, title: "Özel Destek", desc: "Size özel hesap yöneticisi." }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ scale: 1.05 }}
                                    className="p-8 glass-morphism rounded-[2rem] border border-border-theme shadow-xl transition-colors"
                                >
                                    <div className="w-12 h-12 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center mb-6 shadow-glow-secondary">
                                        {item.icon}
                                    </div>
                                    <h3 className="font-black text-text-main text-sm uppercase mb-2 transition-colors">{item.title}</h3>
                                    <p className="text-slate-500 text-xs font-semibold leading-relaxed transition-colors">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Affiliate;

