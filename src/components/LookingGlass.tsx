import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Search, Zap } from 'lucide-react';

const LookingGlass: React.FC = () => {
    const [ip] = useState('185.165.x.x');
    const [testing, setTesting] = useState(false);
    const [results, setResults] = useState<{ loc: string, ping: number }[]>([]);

    const runTest = () => {
        setTesting(true);
        setResults([]);

        const locations = [
            { loc: "İstanbul, TR", base: 8 },
            { loc: "Ankara, TR", base: 12 },
            { loc: "Frankfurt, DE", base: 45 },
            { loc: "Londra, UK", base: 52 },
            { loc: "Amsterdam, NL", base: 48 },
            { loc: "New York, US", base: 110 }
        ];

        locations.forEach((loc, i) => {
            setTimeout(() => {
                setResults(prev => [...prev, {
                    loc: loc.loc,
                    ping: loc.base + Math.floor(Math.random() * 5)
                }]);
                if (i === locations.length - 1) setTesting(false);
            }, (i + 1) * 400);
        });
    };

    return (
        <section id="speed-test" className="section-padding relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
                            Mersin'den Dünyaya <br />
                            <span className="text-gradient">Işık Hızında Erişim</span>
                        </h2>
                        <p className="text-slate-300 text-lg mb-10 font-medium leading-relaxed">
                            Global omurgamız ve Türkiye içi peering ağımızla en düşük gecikme sürelerini sunuyoruz. Bulunduğunuz lokasyondan ZenithStack'ya olan mesafeyi şimdi test edin.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-white">
                                <div className="p-3 rounded-2xl bg-primary/20"><Globe size={24} className="text-primary" /></div>
                                <div>
                                    <div className="font-black text-xl">Düşük Gecikme (Low Latency)</div>
                                    <div className="text-slate-400 text-sm">Türkiye içi ortalama 15ms gecikme.</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-white">
                                <div className="p-3 rounded-2xl bg-secondary/20"><Zap size={24} className="text-secondary" /></div>
                                <div>
                                    <div className="font-black text-xl">100Gbps+ Kapasite</div>
                                    <div className="text-slate-400 text-sm">Yedekli ve yüksek kapasiteli omurga.</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-morphism p-1 rounded-[2.5rem] border border-white/10 shadow-3xl">
                        <div className="bg-slate-950 p-8 md:p-12 rounded-[2.3rem] font-mono text-sm">
                            <div className="flex flex-col md:flex-row gap-4 mb-10">
                                <div className="flex-1 relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary font-bold">{'>'}</div>
                                    <input
                                        type="text"
                                        value={ip}
                                        readOnly
                                        className="w-full bg-slate-900 border border-white/5 rounded-xl py-4 pl-10 pr-4 text-emerald-500 font-bold focus:outline-none"
                                    />
                                </div>
                                <button
                                    onClick={runTest}
                                    disabled={testing}
                                    className="px-8 py-4 bg-primary/20 border border-primary/40 rounded-xl text-primary font-black uppercase tracking-widest hover:bg-primary/30 transition-all disabled:opacity-50"
                                >
                                    {testing ? 'RUNNING...' : 'EXECUTE TRACE'}
                                </button>
                            </div>

                            <div className="space-y-2 max-h-[400px] overflow-y-auto custom-scrollbar">
                                {results.length > 0 ? (
                                    <>
                                        <div className="text-slate-600 mb-4 tracking-tighter">
                                            ZenithStack Looking Glass v2.4.0 (Build 5912)<br />
                                            Source: AS197654 (ZenithStack DC - Mersin/TR)<br />
                                            -------------------------------------------
                                        </div>
                                        {results.map((res, i) => (
                                            <motion.div
                                                initial={{ opacity: 0, x: -5 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                key={i}
                                                className="flex items-center gap-4 py-1"
                                            >
                                                <span className="text-slate-700 w-4">{i + 1}</span>
                                                <span className="text-slate-400 min-w-[140px]">{res.loc}</span>
                                                <span className="text-slate-600">......</span>
                                                <span className={`font-bold ${res.ping < 30 ? 'text-emerald-500' : res.ping < 60 ? 'text-yellow-500' : 'text-red-500'}`}>
                                                    {res.ping} ms
                                                </span>
                                                <span className="text-slate-800 text-[10px] hidden md:inline">[TTL=54 via 10.255.0.{i + 1}]</span>
                                            </motion.div>
                                        ))}
                                        {testing && (
                                            <div className="animate-pulse text-primary mt-4">_</div>
                                        )}
                                    </>
                                ) : (
                                    <div className="h-[300px] flex flex-col items-center justify-center text-slate-800 text-center uppercase tracking-[0.3em]">
                                        <Search size={48} className="mb-4 opacity-20" />
                                        Ready for interaction
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LookingGlass;

