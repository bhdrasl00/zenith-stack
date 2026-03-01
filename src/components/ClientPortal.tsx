import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Layout, BarChart, HardDrive, Cpu, Users } from 'lucide-react';

const ClientPortal: React.FC = () => {
    return (
        <section id="portal" className="section-padding relative overflow-hidden bg-slate-900/20">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-primary bg-primary/10 rounded-full border border-primary/20">
                            Yönetim Paneli
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
                            Sunucularınız <span className="text-gradient">Parmaklarınızın Ucunda</span>
                        </h2>
                        <p className="text-slate-300 text-lg font-medium leading-relaxed mb-12">
                            Nexus Panel ile tüm altyapınızı tek bir merkezden yönetin. Anlık metrikler, yedekleme yönetimi ve teknik destek tek ekranda.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                { icon: <Layout />, label: "Gelişmiş Dashboard" },
                                { icon: <BarChart />, label: "Anlık Trafik İzleme" },
                                { icon: <Lock />, label: "DDoS Koruması" },
                                { icon: <Users />, label: "Takım Yönetimi" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 group">
                                    <div className="p-3 bg-white/5 border border-white/5 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                        {item.icon}
                                    </div>
                                    <span className="font-black text-white text-sm uppercase tracking-widest">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <div className="relative">
                        {/* Mockup Frame */}
                        <motion.div
                            initial={{ opacity: 0, rotateY: -15, scale: 0.9 }}
                            whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
                            viewport={{ once: true }}
                            className="glass-morphism rounded-[2.5rem] border border-white/20 bg-slate-900/60 p-6 md:p-8 shadow-3xl overflow-hidden relative"
                        >
                            <div className="w-full bg-slate-950/80 rounded-2xl overflow-hidden flex flex-col h-[400px]">
                                {/* Portal Header */}
                                <div className="h-16 border-b border-white/5 px-6 flex items-center justify-between bg-black/20">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                                        <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
                                    </div>
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">nexus.data/panel</div>
                                </div>

                                {/* Portal Content */}
                                <div className="flex flex-1">
                                    {/* Sidebar */}
                                    <div className="w-20 border-r border-white/5 p-4 flex flex-col gap-6 items-center pt-8">
                                        <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center"><Layout size={18} /></div>
                                        <div className="w-10 h-10 rounded-xl text-slate-700 flex items-center justify-center"><Cpu size={18} /></div>
                                        <div className="w-10 h-10 rounded-xl text-slate-700 flex items-center justify-center"><HardDrive size={18} /></div>
                                        <div className="w-10 h-10 rounded-xl text-slate-700 flex items-center justify-center"><BarChart size={18} /></div>
                                    </div>
                                    {/* Main Area */}
                                    <div className="flex-1 p-8 space-y-6">
                                        <div className="h-8 w-40 bg-white/5 rounded-lg mb-8"></div>
                                        <div className="grid grid-cols-3 gap-4">
                                            <div className="h-24 bg-primary/10 rounded-2xl border border-primary/20 flex flex-col items-center justify-center">
                                                <div className="text-primary font-black text-xl leading-none">99%</div>
                                                <div className="text-[8px] font-bold text-slate-500 mt-2 uppercase">Uptime</div>
                                            </div>
                                            <div className="h-24 bg-white/5 rounded-2xl border border-white/5 flex flex-col items-center justify-center">
                                                <div className="text-white font-black text-xl leading-none">4.2 TB</div>
                                                <div className="text-[8px] font-bold text-slate-500 mt-2 uppercase">Traffic</div>
                                            </div>
                                            <div className="h-24 bg-white/5 rounded-2xl border border-white/5 flex flex-col items-center justify-center">
                                                <div className="text-emerald-500 font-black text-xl leading-none">Healthy</div>
                                                <div className="text-[8px] font-bold text-slate-500 mt-2 uppercase">Status</div>
                                            </div>
                                        </div>
                                        <div className="h-32 bg-white/5 rounded-2xl border border-white/5 overflow-hidden p-6 relative">
                                            <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
                                            <div className="h-full w-full flex items-end gap-1">
                                                {[...Array(20)].map((_, i) => (
                                                    <div key={i} className="flex-1 bg-primary/40 rounded-t" style={{ height: `${20 + Math.random() * 80}%` }}></div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating elements for depth */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute -top-10 -right-10 bg-primary/20 backdrop-blur-xl border border-primary/30 p-4 rounded-2xl shadow-2xl z-20"
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary rounded-lg text-white"><ShieldCheck size={18} /></div>
                                <div className="pr-4">
                                    <div className="text-[10px] font-black text-white uppercase tracking-widest">Active Firewall</div>
                                    <div className="text-[9px] font-bold text-slate-400">14 Attacks Blocked</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const ShieldCheck = ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
);

export default ClientPortal;

