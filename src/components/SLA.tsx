import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Clock, ShieldAlert, Headphones } from 'lucide-react';

const slaItems = [
    {
        icon: <Clock className="text-primary" size={40} />,
        title: "%99.99 Uptime Garantisi",
        desc: "Yedekli enerji ve soğutma sistemlerimizle kesintisiz erişilebilirlik sağlıyoruz. Taahhüdümüzün arkasındayız."
    },
    {
        icon: <ShieldCheck className="text-primary" size={40} />,
        title: "15 Dakika Destek Yanıtı",
        desc: "Teknik sorunlarınıza en geç 15 dakika içinde ilk müdahaleyi garantiliyoruz. Profesyonel ekip her an hazır."
    },
    {
        icon: <ShieldAlert className="text-primary" size={40} />,
        title: "Sıfır Veri Kaybı",
        desc: "Donanımsal arızalara karşı RAID yapılandırmaları ve opsiyonel coğrafi yedekleme ile verileriniz %100 güvende."
    },
    {
        icon: <Headphones className="text-primary" size={40} />,
        title: "7/24 Yerinde Müdahale",
        desc: "Mersin veri merkezimizde görevli uzman personelimiz, fiziksel müdahaleler için yılın 365 günü görevi başında."
    }
];

const SLA: React.FC = () => {
    return (
        <section id="sla" className="section-padding relative overflow-hidden bg-slate-900/20">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                        ZenithStack <span className="text-gradient">Güven Taahhüdü</span>
                    </h2>
                    <p className="text-slate-300 font-medium text-lg leading-relaxed">
                        Kurumsal projeleriniz için sadece sunucu değil, sürdürülebilir bir iş ortaklığı sunuyoruz. Servis seviyesi garantilerimizle riskleri sıfıra indirin.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {slaItems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 rounded-3xl border border-white/5 bg-white/5 backdrop-blur-sm hover:border-primary/30 hover:bg-white/10 transition-all duration-300 group"
                        >
                            <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-black text-white mb-4 group-hover:text-primary transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-slate-400 text-sm leading-relaxed font-medium">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SLA;

