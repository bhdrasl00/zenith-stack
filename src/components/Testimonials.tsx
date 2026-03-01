import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const reviews = [
    {
        name: "Alp Gürses",
        position: "CTO, FinansTek",
        review: "Mersin lokasyonlu bu kadar kaliteli bir altyapı beklemiyorduk. 2 yıldır tek bir saniye bile kesinti yaşamadık. Teknik ekip inanılmaz bilgili.",
        avatar: "AG"
    },
    {
        name: "Selma Yılmaz",
        position: "IT Manager, Global Lojistik",
        review: "Yapay zeka modellerimiz için GPU clusters hizmeti alıyoruz. Performans ve destek süresi Avrupa'daki rakiplerinden çok daha iyi.",
        avatar: "SY"
    },
    {
        name: "Murat Erden",
        position: "E-ticaret Direktörü, MarkaSepeti",
        review: "Kampanya dönemlerindeki devasa trafik artışlarını ZenithStack sayesinde sorunsuz atlattık. Ölçeklenebilirlik gerçekten müthiş.",
        avatar: "ME"
    }
];

const Testimonials: React.FC = () => {
    return (
        <section id="testimonials" className="section-padding bg-slate-900/40 relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                        Liderlerin <span className="text-gradient">Tercihi</span>
                    </h2>
                    <p className="text-slate-300 font-medium">
                        Farklı sektörlerden yüzlerce kurumsal müşteri, dijital altyapısını ZenithStack'nın güvenli ellerine teslim etti.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((rev, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-morphism p-10 rounded-[2.5rem] border border-white/5 bg-white/5 relative group hover:border-primary/20 transition-all duration-300"
                        >
                            <Quote className="absolute top-8 right-8 text-white/5 group-hover:text-primary/10 transition-colors" size={64} />

                            <div className="flex gap-1 mb-6 text-yellow-500">
                                {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                            </div>

                            <p className="text-slate-300 italic font-medium leading-relaxed mb-10 relative z-10">
                                "{rev.review}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/20 flex items-center justify-center text-primary font-black text-xl">
                                    {rev.avatar}
                                </div>
                                <div>
                                    <div className="text-lg font-black text-white">{rev.name}</div>
                                    <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">{rev.position}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

