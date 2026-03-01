import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
    {
        q: "Veri merkeziniz nerede bulunuyor?",
        a: "Veri merkezimiz Mersin'in merkez lokasyonunda, yüksek güvenlikli ve Tier-III tasarım standartlarına uygun özel bir tesiste bulunmaktadır."
    },
    {
        q: "Mevcut sunucumu nasıl taşıyabilirim?",
        a: "Uzman teknik ekibimiz taşıma sürecini sizin için planlar. Verilerinizi kesintisiz ve güvenli bir şekilde ZenithStack altyapısına ücretsiz olarak taşıyoruz."
    },
    {
        q: "Hangi ödeme yöntemlerini kabul ediyorsunuz?",
        a: "Kredi kartı, banka havalesi ve kripto paralar dahil olmak üzere tüm yaygın ödeme yöntemlerini kabul ediyoruz. Aylık veya yıllık ödeme planları mevcuttur."
    },
    {
        q: "DDOS saldırılarına karşı koruma var mı?",
        a: "Evet, her sunucumuz Türk Telekom omurgası üzerinde 1Tbps+ kapasiteli gelişmiş DDOS koruma sistemleri ile otomatik olarak korunmaktadır."
    },
    {
        q: "Sunucularıma fiziksel erişim sağlayabilir miyim?",
        a: "Colocation müşterilerimiz, önceden randevu alarak ve güvenlik prosedürlerini takip ederek 7/24 fiziksel erişim sağlayabilirler."
    }
];

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="section-padding bg-slate-950/20">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                        Sıkça Sorulan <span className="text-gradient">Sorular</span>
                    </h2>
                    <p className="text-slate-300 font-medium">
                        ZenithStack hakkında merak ettiğiniz temel soruların cevapları. Daha fazlası için teknik ekibimizle görüşebilirsiniz.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="rounded-2xl border border-white/5 bg-white/5 overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full p-6 flex items-center justify-between text-left hover:bg-white/10 transition-all group"
                            >
                                <span className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                                    {faq.q}
                                </span>
                                {openIndex === index ? (
                                    <ChevronUp className="text-primary" />
                                ) : (
                                    <ChevronDown className="text-slate-500" />
                                )}
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="p-6 pt-0 text-slate-400 font-medium leading-relaxed border-t border-white/5">
                                            {faq.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;

