import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Palette, Zap, MousePointer2, Monitor } from 'lucide-react';

const DashboardPreview: React.FC = () => {
    return (
        <section id="nexus-panel" className="section-padding bg-surface/50 relative transition-colors duration-500 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-primary bg-primary/10 rounded-full border border-primary/20"
                    >
                        Management 2.0
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 leading-tight uppercase transition-colors">
                        Sınırları <span className="text-gradient">Panelinizde</span> Zorlayın
                    </h2>
                    <p className="text-slate-500 font-medium transition-colors">
                        Sır gibi sakladığımız yeni Nexus Management Panel ile sunucularınızı artık bir oyun oynar gibi, ultra akıcı ve detaylı bir arayüzle yöneteceksiniz.
                    </p>
                </div>

                <div className="relative max-w-6xl mx-auto">
                    <div className="absolute inset-0 bg-primary/20 blur-[150px] rounded-full opacity-30"></div>

                    <div className="relative glass-morphism rounded-[4rem] border border-border-theme overflow-hidden bg-slate-900 shadow-3xl transform -rotate-2 hover:rotate-0 transition-transform duration-1000">
                        {/* Fake Dashboard Header */}
                        <div className="h-20 bg-black/40 border-b border-white/5 flex items-center justify-between px-10">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center font-black text-white">N</div>
                                <div className="hidden md:block">
                                    <div className="text-xs font-black text-white uppercase tracking-widest">Nexus Core</div>
                                    <div className="text-[10px] text-slate-500">Panel v4.0.0-beta</div>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10"></div>
                                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10"></div>
                            </div>
                        </div>

                        {/* Fake Dashboard Content */}
                        <div className="p-12 grid grid-cols-12 gap-10">
                            <div className="col-span-12 md:col-span-3 space-y-6">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className="h-12 bg-white/5 rounded-xl border border-white/5 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>
                                ))}
                            </div>
                            <div className="col-span-12 md:col-span-9">
                                <div className="grid grid-cols-3 gap-6 mb-10">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="h-40 glass-morphism rounded-3xl border border-white/5"></div>
                                    ))}
                                </div>
                                <div className="h-80 glass-morphism rounded-[2.5rem] border border-primary/20 bg-primary/5 flex items-center justify-center group relative cursor-none">
                                    <div className="text-center">
                                        <Zap className="w-16 h-16 text-primary mx-auto mb-6 animate-bounce" />
                                        <div className="text-2xl font-black text-white uppercase tracking-tighter">İnanılmaz Hız</div>
                                        <div className="text-xs text-slate-500 mt-2">GPU Destekli Arayüz Çayırı</div>
                                    </div>
                                    {/* Custom Cursor for Preview */}
                                    <motion.div
                                        animate={{ x: [0, 200, -100, 0], y: [0, 100, -50, 0] }}
                                        transition={{ duration: 10, repeat: Infinity }}
                                        className="absolute top-20 left-20 pointer-events-none"
                                    >
                                        <MousePointer2 className="text-primary fill-primary" />
                                        <div className="ml-4 mt-4 px-3 py-1 bg-primary text-white text-[8px] font-black rounded-full shadow-glow-primary">Admin</div>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Features Overlay */}
                    <div className="grid md:grid-cols-4 gap-6 mt-12 relative z-10">
                        {[
                            { icon: <Palette />, text: "Kişiselleştirilebilir Temalar" },
                            { icon: <Monitor />, text: "Gerçek Zamanlı Metrikler" },
                            { icon: <Zap />, text: "GPU Hızlandırma" },
                            { icon: <Layout />, text: "Drag & Drop Yönetim" }
                        ].map((f, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.05 }}
                                className="p-6 glass-morphism rounded-3xl border border-border-theme flex items-center gap-4 transition-all"
                            >
                                <div className="text-primary">{f.icon}</div>
                                <span className="text-[10px] font-black text-text-main uppercase tracking-widest">{f.text}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DashboardPreview;

