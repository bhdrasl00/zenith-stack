import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Maximize2, HardDrive, ShoppingCart, Zap, Share2 } from 'lucide-react';

const cpuTypes = [
    { id: 'xeon', name: 'Intel Xeon Gold', mult: 1, icon: <Cpu size={16} /> },
    { id: 'epyc', name: 'AMD EPYC', mult: 1.2, icon: <Cpu size={16} /> },
    { id: 'ryzen', name: 'Ryzen 9 7950X', mult: 1.5, icon: <Zap size={16} /> },
    { id: 'i9', name: 'Core i9-14900K', mult: 1.8, icon: <Zap size={16} /> }
];

const Configurator: React.FC = () => {
    const [cpu, setCpu] = useState(16);
    const [ram, setRam] = useState(64);
    const [disk, setDisk] = useState(1);
    const [network, setNetwork] = useState(1000); // MBPS
    const [cpuType, setCpuType] = useState(cpuTypes[0]);
    const [gpu, setGpu] = useState(false);
    const [managed, setManaged] = useState(false);
    const [ddosTier, setDdosTier] = useState('Standard');
    const [price, setPrice] = useState(0);

    useEffect(() => {
        // Updated pricing logic: (Base + components) * cpuType.mult
        let base = 5000 + (cpu * 500) + (ram * 100) + (disk * 800) + (network / 100 * 200);
        if (gpu) base += 15000;
        if (managed) base += 2500;
        if (ddosTier === 'Advanced') base += 3500;
        if (ddosTier === 'Elite') base += 8000;

        const calculated = Math.round(base * cpuType.mult);
        setPrice(calculated);
    }, [cpu, ram, disk, network, cpuType, gpu, managed, ddosTier]);

    const formatNetwork = (val: number) => {
        if (val < 1000) return `${val} MBPS`;
        return `${(val / 1000).toFixed(1)} GBPS`.replace('.0', '');
    };

    return (
        <section id="configurator" className="section-padding relative overflow-hidden bg-slate-900/10">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-secondary bg-secondary/10 rounded-full border border-secondary/20"
                    >
                        Özel Çözüm
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                        Kendi Sunucunu <span className="text-gradient">Kendin Tasarla</span>
                    </h2>
                    <p className="text-slate-300 font-medium">
                        İhtiyacın olan kaynakları özgürce belirle, sana özel konfigürasyonu anında oluşturup fiyatını gör.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-stretch">
                    <div className="glass-morphism p-8 md:p-12 rounded-[2.5rem] border border-white/10 space-y-12">
                        {/* CPU Type Selection */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-3 text-white mb-4">
                                <div className="p-2 bg-primary/20 rounded-lg text-primary"><Cpu size={20} /></div>
                                <span className="text-xl font-black">İşlemci Modeli</span>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {cpuTypes.map((type) => (
                                    <button
                                        key={type.id}
                                        onClick={() => setCpuType(type)}
                                        className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden group ${cpuType.id === type.id
                                            ? 'bg-primary/20 border-primary shadow-lg shadow-primary/10'
                                            : 'bg-white/5 border-white/10 hover:border-white/20'
                                            }`}
                                    >
                                        <div className={`text-[10px] font-black uppercase tracking-widest mb-1 ${cpuType.id === type.id ? 'text-primary' : 'text-slate-500'}`}>
                                            {type.id === 'ryzen' || type.id === 'i9' ? 'Gamer Series' : 'Enterprise'}
                                        </div>
                                        <div className="text-white font-bold flex items-center justify-between">
                                            {type.name}
                                            <span className={`${cpuType.id === type.id ? 'text-primary' : 'text-slate-600'}`}>{type.icon}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* CPU Slider */}
                        <div className="space-y-6">
                            <div className="flex justify-between items-end">
                                <div className="flex items-center gap-3 text-white">
                                    <div className="p-2 bg-primary/20 rounded-lg text-primary"><Maximize2 size={20} /></div>
                                    <span className="text-xl font-black">Çekirdek Sayısı</span>
                                </div>
                                <span className="text-2xl font-black text-primary">{cpu} vCore</span>
                            </div>
                            <input
                                type="range" min="4" max="128" step="4" value={cpu}
                                onChange={(e) => setCpu(Number(e.target.value))}
                                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary"
                            />
                        </div>

                        {/* RAM Slider */}
                        <div className="space-y-6">
                            <div className="flex justify-between items-end">
                                <div className="flex items-center gap-3 text-white">
                                    <div className="p-2 bg-secondary/20 rounded-lg text-secondary"><Maximize2 size={20} /></div>
                                    <span className="text-xl font-black">Bellek (RAM)</span>
                                </div>
                                <span className="text-2xl font-black text-secondary">{ram} GB</span>
                            </div>
                            <input
                                type="range" min="8" max="1024" step="8" value={ram}
                                onChange={(e) => setRam(Number(e.target.value))}
                                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-secondary"
                            />
                        </div>

                        {/* Disk Slider */}
                        <div className="space-y-6">
                            <div className="flex justify-between items-end">
                                <div className="flex items-center gap-3 text-white">
                                    <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-500"><HardDrive size={20} /></div>
                                    <span className="text-xl font-black">Depolama (NVMe)</span>
                                </div>
                                <span className="text-2xl font-black text-emerald-500">{disk} TB</span>
                            </div>
                            <input
                                type="range" min="1" max="20" step="1" value={disk}
                                onChange={(e) => setDisk(Number(e.target.value))}
                                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                            />
                        </div>

                        {/* Network Slider */}
                        <div className="space-y-6">
                            <div className="flex justify-between items-end">
                                <div className="flex items-center gap-3 text-white">
                                    <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-500"><Share2 size={20} /></div>
                                    <span className="text-xl font-black">Hız (Bandwidth)</span>
                                </div>
                                <span className="text-2xl font-black text-indigo-500">{formatNetwork(network)}</span>
                            </div>
                            <input
                                type="range" min="100" max="10000" step="100" value={network}
                                onChange={(e) => setNetwork(Number(e.target.value))}
                                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                            />
                        </div>

                        {/* Extra Toggles */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                            <button
                                onClick={() => setGpu(!gpu)}
                                className={`p-6 rounded-2xl border flex flex-col gap-2 transition-all ${gpu ? 'bg-primary/20 border-primary' : 'bg-white/5 border-white/10'}`}
                            >
                                <div className="flex justify-between items-center text-white">
                                    <span className="text-xs font-black uppercase tracking-widest">GPU Desteği (H100)</span>
                                    <div className={`w-8 h-4 rounded-full relative transition-colors ${gpu ? 'bg-primary' : 'bg-slate-700'}`}>
                                        <div className={`absolute top-1 w-2 h-2 bg-white rounded-full transition-all ${gpu ? 'right-1' : 'left-1'}`}></div>
                                    </div>
                                </div>
                                <div className="text-[10px] text-slate-500 text-left">Yapay zeka ve yüksek işlem gücü için.</div>
                            </button>

                            <button
                                onClick={() => setManaged(!managed)}
                                className={`p-6 rounded-2xl border flex flex-col gap-2 transition-all ${managed ? 'bg-secondary/20 border-secondary' : 'bg-white/5 border-white/10'}`}
                            >
                                <div className="flex justify-between items-center text-white">
                                    <span className="text-xs font-black uppercase tracking-widest">Yönetilen (Managed)</span>
                                    <div className={`w-8 h-4 rounded-full relative transition-colors ${managed ? 'bg-secondary' : 'bg-slate-700'}`}>
                                        <div className={`absolute top-1 w-2 h-2 bg-white rounded-full transition-all ${managed ? 'right-1' : 'left-1'}`}></div>
                                    </div>
                                </div>
                                <div className="text-[10px] text-slate-500 text-left">7/24 Teknik destek ve yönetim dahil.</div>
                            </button>
                        </div>

                        {/* DDoS Tiers */}
                        <div className="space-y-4">
                            <div className="text-xs font-black text-slate-500 uppercase tracking-widest">DDoS Koruma Seviyesi</div>
                            <div className="grid grid-cols-3 gap-3">
                                {['Standard', 'Advanced', 'Elite'].map(tier => (
                                    <button
                                        key={tier}
                                        onClick={() => setDdosTier(tier)}
                                        className={`py-3 px-4 rounded-xl border text-[10px] font-black uppercase transition-all ${ddosTier === tier ? 'bg-emerald-500/20 border-emerald-500 text-emerald-500' : 'bg-white/5 border-white/10 text-slate-400'}`}
                                    >
                                        {tier}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <motion.div
                        layout
                        className="glass-morphism p-12 rounded-[2.5rem] border border-white/20 bg-gradient-to-br from-primary/10 to-secondary/10 flex flex-col justify-between"
                    >
                        <div>
                            <h3 className="text-2xl font-black text-white mb-8 border-b border-white/10 pb-4">Yapılandırma Özeti</h3>
                            <div className="space-y-4 mb-12">
                                <div className="flex justify-between text-slate-300 font-bold">
                                    <span>İşlemci Mimarisi</span>
                                    <span className="text-white font-black">{cpuType.name}</span>
                                </div>
                                <div className="flex justify-between text-slate-300 font-bold">
                                    <span>Çekirdek Kapasitesi</span>
                                    <span className="text-white">{cpu} vCore Gücü</span>
                                </div>
                                <div className="flex justify-between text-slate-300 font-bold">
                                    <span>Bellek Miktarı</span>
                                    <span className="text-white">{ram} GB DDR4/DDR5</span>
                                </div>
                                <div className="flex justify-between text-slate-300 font-bold">
                                    <span>Disk Alanı</span>
                                    <span className="text-white">{disk} TB NVMe Gen4</span>
                                </div>
                                <div className="flex justify-between text-slate-300 font-bold">
                                    <span>Erişim Hızı</span>
                                    <span className="text-white font-black">{formatNetwork(network)} Port</span>
                                </div>
                                <div className="flex justify-between text-slate-300 font-bold border-t border-white/5 pt-4">
                                    <span>GPU Durumu</span>
                                    <span className={gpu ? 'text-primary' : 'text-slate-500'}>{gpu ? 'H100 AKTİF' : 'DEVRE DIŞI'}</span>
                                </div>
                                <div className="flex justify-between text-slate-300 font-bold">
                                    <span>DDoS Koruması</span>
                                    <span className="text-emerald-500">{ddosTier.toUpperCase()}</span>
                                </div>
                                <div className="flex justify-between text-slate-300 font-bold">
                                    <span>Destek Paketi</span>
                                    <span className={managed ? 'text-secondary' : 'text-slate-500'}>{managed ? '7/24 MANAGED' : 'STANDART'}</span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-white/10">
                            <div className="flex justify-between items-center mb-8">
                                <div className="text-slate-400 font-black uppercase tracking-widest text-xs">Aylık Tahmini Ücret</div>
                                <div className="text-5xl font-black text-white flex items-baseline gap-1">
                                    ₺{price.toLocaleString('tr-TR')}
                                    <span className="text-sm text-slate-500 uppercase tracking-widest">/ay</span>
                                </div>
                            </div>
                            <a href="#contact" className="w-full flex items-center justify-center gap-3 py-5 bg-primary rounded-2xl text-white font-black uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-primary/20">
                                <ShoppingCart size={20} /> Siparişi Oluştur
                            </a>
                            <p className="text-center mt-4 text-slate-500 text-xs font-medium flex items-center justify-center gap-2">
                                <Zap size={14} className="text-yellow-500" /> Kurulum Süresi: Yaklaşık 4 Saat
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Configurator;

