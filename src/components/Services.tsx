import React from 'react';
import { motion } from 'framer-motion';
import { Server, Cloud, Shield, Database, Cpu, Globe, ArrowRight } from 'lucide-react';

const serviceList = [
    {
        icon: <Server className="text-primary" size={32} />,
        title: "Mersin Colocation",
        description: "Kendi donanımınızı, Tier-III standartlarındaki premium veri merkezimizde barındırın. Tam yedekli enerji ve internet.",
        capacity: "92%",
        tags: ["Tier-III", "Smart Hands", "UPS N+1"]
    },
    {
        icon: <Cloud className="text-primary" size={32} />,
        title: "Turbo Bulut Sunucular",
        description: "Ölçeklenebilir, yüksek performanslı NVMe SSD tabanlı bulut sunucular ile işinizi hızlandırın.",
        capacity: "88%",
        tags: ["KVM", "Auto-Scale", "NVMe"]
    },
    {
        icon: <Shield className="text-primary" size={32} />,
        title: "Gelişmiş Siber Güvenlik",
        description: "DDoS koruması, Web Application Firewall (WAF) ve sürekli trafik izleme ile verileriniz güvende.",
        capacity: "99%",
        tags: ["L7 WAF", "Anti-DDoS", "VPC"]
    },
    {
        icon: <Database className="text-primary" size={32} />,
        title: "Yedekleme & Depolama",
        description: "Felaket kurtarma senaryolarına uygun, coğrafi yedekli veri depolama çözümleri.",
        capacity: "75%",
        tags: ["S3 Compatible", "Encryption", "Snapshot"]
    },
    {
        icon: <Cpu className="text-primary" size={32} />,
        title: "GPU Hesaplama Clusters",
        description: "Yapay zeka ve render işlemleri için optimize edilmiş yüksek performanslı GPU kümeleri.",
        capacity: "94%",
        tags: ["H100/A100", "CUDA", "AI Ready"]
    },
    {
        icon: <Globe className="text-primary" size={32} />,
        title: "Global Edge CDN",
        description: "İçeriğinizi dünyaya en düşük gecikme ile ulaştırın. 50+ lokasyonda Edge sunucuları.",
        capacity: "82%",
        tags: ["BGP Optim.", "HTTP/3", "Anycast"]
    }
];

const Services: React.FC = () => {
    return (
        <section id="services" className="section-padding bg-surface/50 transition-colors duration-500">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 tracking-tight uppercase transition-colors">
                        Gelecek Nesil <span className="text-gradient">Hizmetlerimiz</span>
                    </h2>
                    <p className="text-slate-500 text-lg leading-relaxed font-medium transition-colors">
                        İş ihtiyaçlarınız için modüler, güvenli ve yüksek performanslı çözümler sunuyoruz. Mersin lokasyonlu altyapımız ile her zaman bir adım öndesiniz.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {serviceList.map((service, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -8 }}
                            className="group glass-morphism p-10 rounded-[2.5rem] transition-all duration-300 relative overflow-hidden flex flex-col h-full"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                                {service.icon}
                            </div>

                            <div className="flex justify-between items-start mb-8">
                                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                                    {service.icon}
                                </div>
                                <div className="text-right">
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Kapasite</div>
                                    <div className="text-xs font-black text-emerald-500">{service.capacity}</div>
                                </div>
                            </div>

                            <h3 className="text-2xl font-black text-text-main mb-4 group-hover:text-primary transition-colors uppercase">
                                {service.title}
                            </h3>

                            <p className="text-slate-500 font-medium leading-relaxed mb-8 transition-colors flex-grow">
                                {service.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {service.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-black text-slate-400 uppercase tracking-widest transition-colors group-hover:border-primary/20 group-hover:text-primary/60">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <a href="#contact" className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-[0.2em] hover:gap-4 transition-all group-hover:brightness-125 cursor-pointer">
                                Detaylar <ArrowRight size={16} />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

