import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Sun, Wind } from 'lucide-react';

const Sustainability: React.FC = () => {
    return (
        <section id="green" className="section-padding bg-surface transition-colors duration-500 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-500/5 -skew-x-12 translate-x-1/2"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-emerald-500 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                            Yeşil Veri Merkezi
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-text-main mb-8 leading-tight transition-colors uppercase">
                            Sürdürülebilir <span className="text-emerald-500">Gelecek</span> Vizyonu
                        </h2>
                        <p className="text-slate-500 text-lg font-medium leading-relaxed mb-8 transition-colors">
                            Teknolojiyi güçlendirirken doğayı koruyoruz. Veri merkezimizde yenilenebilir enerji kaynakları ve ultra verimli soğutma sistemleri kullanarak karbon ayak izimizi minimize ediyoruz.
                        </p>

                        <div className="space-y-6">
                            {[
                                { icon: <Sun />, title: "%100 Yenilenebilir Enerji", desc: "Tüm operasyonlarımızda temiz enerji kullanıyoruz." },
                                { icon: <Wind />, title: "Ultra Verimli Soğutma", desc: "PUE 1.2 standartlarında enerji tasarrufu sağlıyoruz." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-5 group">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-emerald-500/20">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-black text-text-main text-sm uppercase tracking-widest mb-1 transition-colors">{item.title}</h3>
                                        <p className="text-slate-500 text-xs font-semibold transition-colors">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <div className="relative">
                        <div className="glass-morphism rounded-[3rem] p-12 overflow-hidden transition-colors">
                            <div className="text-center mb-10">
                                <div className="text-emerald-500 mb-4 flex justify-center drop-shadow-glow"><Leaf size={48} /></div>
                                <div className="text-5xl font-black text-text-main transition-colors">PUE 1.2</div>
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-2 transition-colors">Enerji Kullanım Verimliliği</div>
                            </div>

                            <div className="space-y-8">
                                <div className="h-4 bg-primary/5 rounded-full overflow-hidden flex border border-border-theme">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '85%' }}
                                        className="h-full bg-emerald-500 rounded-full shadow-glow-emerald"
                                    ></motion.div>
                                </div>
                                <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-500 tracking-widest transition-colors">
                                    <span>Yıllık Hedef</span>
                                    <span className="text-emerald-500">%85 Verimlilik Artışı</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                                        <div className="text-emerald-500 font-black text-xl">-45%</div>
                                        <div className="text-[8px] font-black text-slate-500 uppercase mt-1 transition-colors">Karbon Salınımı</div>
                                    </div>
                                    <div className="p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                                        <div className="text-emerald-500 font-black text-xl">120k+</div>
                                        <div className="text-[8px] font-black text-slate-500 uppercase mt-1 transition-colors">Ekilmiş Ağaç Eşdeğeri</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Sustainability;

