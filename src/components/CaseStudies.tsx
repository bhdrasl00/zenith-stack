import React from 'react';
import { motion } from 'framer-motion';
import { Star, TrendingUp, Building2, Quote } from 'lucide-react';

const CaseStudies: React.FC = () => {
    const stories = [
        {
            client: "Global Finans Bank",
            logo: <Building2 className="text-blue-500" />,
            metric: "%40 Performans Artışı",
            desc: "ZenithStack'nın ultra düşük gecikmeli ağ altyapısı ile finansal işlemlerimizi artık 2 kat hızlı gerçekleştiriyoruz.",
            tag: "Finans"
        },
        {
            client: "TechStream Gaming",
            logo: <Building2 className="text-rose-500" />,
            metric: "Sıfır DDoS Kesintisi",
            desc: "Nexus Shield sayasinde turnuvalarımızda saniyede 1TB'ın üzerindeki saldırıları bile hissetmeden püskürttüler.",
            tag: "Gaming"
        },
        {
            client: "E-Ticaret Devleri",
            logo: <Building2 className="text-amber-500" />,
            metric: "1M+ Eşzamanlı Kullanıcı",
            desc: "Black Friday dönemindeki rekor trafikte bile altyapımız bir saniye bile tökezlemedi. Nexus yanımızdaydı.",
            tag: "E-Ticaret"
        }
    ];

    return (
        <section id="case-studies" className="section-padding bg-surface/30 relative transition-colors duration-500">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-amber-500 bg-amber-500/10 rounded-full border border-amber-500/20"
                    >
                        Başarı Hikayeleri
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 uppercase tracking-tighter transition-colors">
                        Sektör <span className="text-gradient">Liderlerinin</span> Tercihi
                    </h2>
                    <p className="text-slate-500 text-lg font-medium max-w-2xl mx-auto transition-colors">
                        ZenithStack altyapısıyla işini büyüten, dijital dönüşümünü tamamlayan öncü kurumların başarı hikayeleri.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {stories.map((story, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="p-10 glass-morphism rounded-[3rem] border border-border-theme relative flex flex-col transition-all"
                        >
                            <div className="absolute top-10 right-10 opacity-10">
                                <Quote size={60} />
                            </div>

                            <div className="w-16 h-16 rounded-3xl bg-surface border border-border-theme shadow-lg flex items-center justify-center mb-8">
                                {story.logo}
                            </div>

                            <div className="flex-grow">
                                <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-2 px-3 py-1 bg-primary/10 inline-block rounded-full">{story.tag}</div>
                                <h3 className="text-2xl font-black text-text-main mb-4 transition-colors">{story.client}</h3>
                                <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8 transition-colors">"{story.desc}"</p>
                            </div>

                            <div className="pt-8 border-t border-border-theme flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                                    <TrendingUp size={20} />
                                </div>
                                <div>
                                    <div className="text-lg font-black text-emerald-500">{story.metric}</div>
                                    <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Temel Başarı Metriği</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 p-12 glass-morphism rounded-[3rem] border border-border-theme flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-8">
                        <div className="flex -space-x-4">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-16 h-16 rounded-full border-4 border-surface bg-slate-200 overflow-hidden">
                                    <img src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="User" />
                                </div>
                            ))}
                        </div>
                        <div>
                            <div className="text-2xl font-black text-text-main transition-colors">5000+ Mutlu Müşteri</div>
                            <div className="flex gap-1 mt-1">
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} className="fill-amber-500 text-amber-500" />)}
                            </div>
                        </div>
                    </div>
                    <button className="px-10 py-5 bg-primary text-white font-black uppercase tracking-widest text-xs rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-glow-primary">
                        Sizin Hikayenizi Yazalım
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CaseStudies;

