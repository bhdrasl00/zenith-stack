import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';

const posts = [
    {
        title: "Mersin Veri Merkezi Yatırımlarımız Büyüyor",
        desc: "ZenithStack olarak Mersin lokasyonumuzda kapasite artırımına gittik. Yeni Intel Xeon gen4 işlemciler stoklarda.",
        date: "12 Mart 2024",
        author: "Teknik Ekip",
        category: "Duyurular"
    },
    {
        title: "Hibrit Bulut Çözümleriyle Maliyetleri Düşürün",
        desc: "Şirketiniz için doğru bulut stratejisini nasıl belirlersiniz? Hibrit bulut avantajlarını derinlemesine inceledik.",
        date: "08 Mart 2024",
        author: "Ar-Ge Birimi",
        category: "Teknoloji"
    },
    {
        title: "Veri Güvenliğinde Yeni Standartlar",
        desc: "ZenithStack olarak ISO/IEC 27001 sertifikasyon sürecimizi tamamladık. Verileriniz artık daha güvende.",
        date: "05 Mart 2024",
        author: "Güvenlik Lab",
        category: "Güvenlik"
    }
];

const Blog: React.FC = () => {
    return (
        <section id="blog" className="section-padding bg-slate-950/40">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                            Teknoloji & <span className="text-gradient">İçerik</span>
                        </h2>
                        <p className="text-slate-300 font-medium text-lg leading-relaxed">
                            Veri merkezi dünyasındaki son gelişmeleri, teknik makaleleri ve ZenithStack duyurularını buradan takip edin.
                        </p>
                    </div>
                    <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2 group cursor-pointer whitespace-nowrap">
                        Tüm Yazılar <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[16/10] bg-slate-900 rounded-3xl overflow-hidden mb-8 border border-white/5 group-hover:border-primary/30 transition-all duration-500">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-40 group-hover:scale-110 transition-transform duration-700"></div>
                                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-primary border border-white/10">
                                    {post.category}
                                </div>
                            </div>

                            <div className="flex items-center gap-6 mb-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                                <div className="flex items-center gap-2"><Calendar size={12} className="text-primary" /> {post.date}</div>
                                <div className="flex items-center gap-2"><User size={12} className="text-primary" /> {post.author}</div>
                            </div>

                            <h3 className="text-2xl font-black text-white mb-4 group-hover:text-primary transition-colors leading-tight">
                                {post.title}
                            </h3>

                            <p className="text-slate-400 font-medium text-sm leading-relaxed line-clamp-2">
                                {post.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;

