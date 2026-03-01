import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Monitor, Settings, BarChart } from 'lucide-react';
import mockupImg from '../assets/control_panel_mockup_1772391539056.png';

const PanelShowcase: React.FC = () => {
    const features = [
        { icon: <Monitor size={20} />, title: "Anlık İzleme", desc: "CPU, RAM ve Trafik verilerini saniyelik takip edin." },
        { icon: <Settings size={20} />, title: "Tek Tıkla Reinstall", desc: "İşletim sistemini saniyeler içinde yeniden kurun." },
        { icon: <BarChart size={20} />, title: "Gelişmiş İstatistikler", desc: "Detaylı kullanım raporları ile planlama yapın." }
    ];

    return (
        <section id="panel" className="section-padding bg-slate-900/10">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div className="order-2 lg:order-1 relative">
                        <div className="absolute -inset-10 bg-primary/20 blur-[100px] rounded-full"></div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-3xl shadow-primary/5 group"
                        >
                            <img
                                src={mockupImg}
                                alt="Control Panel Mockup"
                                className="w-full transition-transform duration-1000 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                        </motion.div>
                    </div>

                    <div className="order-1 lg:order-2">
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
                            Güçlü Kontrol, <br />
                            <span className="text-gradient">Parmaklarınızın Ucunda</span>
                        </h2>
                        <p className="text-slate-300 text-lg font-medium leading-relaxed mb-10">
                            ZenithStack müşteri paneli, sunucularınızı dünyanın her yerinden en ince ayrıntısına kadar yönetmeniz için tasarlandı. Basitleştirilmiş ama güçlü bir deneyim.
                        </p>

                        <div className="space-y-8">
                            {features.map((f, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.2 }}
                                    className="flex gap-6"
                                >
                                    <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                                        {f.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-black text-white mb-2">{f.title}</h4>
                                        <p className="text-slate-400 font-medium text-sm leading-relaxed">{f.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <a href="#contact" className="mt-12 group flex items-center justify-center lg:justify-start gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-black uppercase tracking-widest hover:bg-white/10 transition-all cursor-pointer">
                            Paneli Keşfedin <CheckCircle2 className="text-primary group-hover:scale-110 transition-transform" size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PanelShowcase;

