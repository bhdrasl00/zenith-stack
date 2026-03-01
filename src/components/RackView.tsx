import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, HardDrive, Cpu as Gpu, Database, CircleDot } from 'lucide-react';

const RackView: React.FC = () => {
    const [selectedServer, setSelectedServer] = useState<number | null>(0);

    const servers = [
        { id: 1, name: "Nexus-Node-01", cp: "AMD EPYC 9654", ram: "512GB DDR5", storage: "8TB NVMe", status: "Active" },
        { id: 2, name: "Nexus-Node-02", cp: "AMD EPYC 9654", ram: "1TB DDR5", storage: "16TB NVMe", status: "Active" },
        { id: 3, name: "Nexus-GPU-01", cp: "Intel Xeon Gold", ram: "256GB Platinum", storage: "4TB NVMe", status: "Active" },
        { id: 4, name: "Nexus-Node-03", cp: "AMD EPYC 9654", ram: "512GB DDR5", storage: "8TB NVMe", status: "Maintenance" },
        { id: 5, name: "Nexus-Node-04", cp: "AMD EPYC 9654", ram: "512GB DDR5", storage: "8TB NVMe", status: "Active" },
        { id: 6, name: "Nexus-Backup-01", cp: "Intel Xeon Silver", ram: "128GB ECC", storage: "100TB SAS", status: "Active" }
    ];

    return (
        <section id="rack-view" className="section-padding bg-surface relative transition-colors duration-500 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-blue-500 bg-blue-500/10 rounded-full border border-blue-500/20"
                    >
                        Donanım Mimarisi
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 uppercase tracking-tighter transition-colors">
                        Sanal Değil, <span className="text-gradient">Gerçek </span> Altyapı
                    </h2>
                    <p className="text-slate-500 font-medium transition-colors">
                        Dünya standartlarındaki donanım seçimlerimize göz atın. Tier III veri merkezi standartlarında en üst düzey marka ve bileşenleri kullanıyoruz.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-12 items-start">
                    {/* 3D Rack Render */}
                    <div className="lg:col-span-12 flex flex-col items-center">
                        <div className="relative w-full max-w-4xl bg-slate-900 rounded-3xl p-12 border border-white/5 shadow-2xl overflow-hidden">
                            {/* Rack Rails */}
                            <div className="absolute left-6 top-0 bottom-0 w-2 bg-slate-800 shadow-inner"></div>
                            <div className="absolute right-6 top-0 bottom-0 w-2 bg-slate-800 shadow-inner"></div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
                                {servers.map((server, i) => (
                                    <motion.div
                                        key={server.id}
                                        onClick={() => setSelectedServer(i)}
                                        whileHover={{ scale: 1.02 }}
                                        className={`p-6 bg-slate-800/50 border-2 rounded-2xl cursor-pointer transition-all ${selectedServer === i ? 'border-primary shadow-glow-primary' : 'border-white/5 hover:border-white/20'
                                            }`}
                                    >
                                        <div className="flex justify-between items-center mb-4">
                                            <div className="flex gap-2">
                                                <div className="w-1 h-3 bg-emerald-500 rounded-full"></div>
                                                <div className="w-1 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                                            </div>
                                            <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{server.name}</span>
                                        </div>
                                        <div className="flex justify-center gap-1 mb-4">
                                            <div className="w-20 h-1 bg-slate-700 rounded-full overflow-hidden">
                                                <div className="w-1/3 h-full bg-primary"></div>
                                            </div>
                                            <div className="w-2 h-1 bg-emerald-500 rounded-full"></div>
                                        </div>
                                        <div className="flex justify-end gap-1">
                                            <CircleDot size={8} className={server.status === 'Active' ? 'text-emerald-500' : 'text-rose-500'} />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Detail Modal/Section */}
                        <AnimatePresence mode="wait">
                            {selectedServer !== null && (
                                <motion.div
                                    key={selectedServer}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="mt-12 w-full max-w-4xl p-8 glass-morphism rounded-3xl border border-border-theme grid md:grid-cols-4 gap-8"
                                >
                                    <div className="space-y-4">
                                        <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center"><Cpu size={24} /></div>
                                        <div className="text-xs font-black text-slate-500 uppercase tracking-widest">İşlemci</div>
                                        <div className="text-lg font-black text-text-main transition-colors">{servers[selectedServer].cp}</div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center"><Database size={24} /></div>
                                        <div className="text-xs font-black text-slate-500 uppercase tracking-widest">Bellek</div>
                                        <div className="text-lg font-black text-text-main transition-colors">{servers[selectedServer].ram}</div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center"><HardDrive size={24} /></div>
                                        <div className="text-xs font-black text-slate-500 uppercase tracking-widest">Depolama</div>
                                        <div className="text-lg font-black text-text-main transition-colors">{servers[selectedServer].storage}</div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center"><Gpu size={24} /></div>
                                        <div className="text-xs font-black text-slate-500 uppercase tracking-widest">Ağ Kartı</div>
                                        <div className="text-lg font-black text-text-main transition-colors">100Gbps Dual</div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RackView;

