import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Terminal, Globe, Key, ChevronRight, Copy } from 'lucide-react';

const APIDocs: React.FC = () => {
    const endpoints = [
        { method: "GET", url: "/v1/servers/list", desc: "Mevcut sunucularınızın listesini ve durumlarını çeker.", color: "text-emerald-500" },
        { method: "POST", url: "/v1/deploy/instance", desc: "Tek tıkla yeni bir bulut sunucu ayağa kaldırır.", color: "text-blue-500" },
        { method: "DELETE", url: "/v1/servers/{id}", desc: "Belirtilen sunucuyu tamamen siler ve kaynakları serbest bırakır.", color: "text-rose-500" },
        { method: "PUT", url: "/v1/network/firewall", desc: "Sunucunuzun firewall kurallarını anlık olarak günceller.", color: "text-amber-500" }
    ];

    return (
        <section id="api-docs" className="section-padding bg-surface/50 relative transition-colors duration-500">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div className="order-2 lg:order-1">
                        <div className="glass-morphism rounded-[2.5rem] p-8 border border-border-theme bg-slate-900 overflow-hidden shadow-2xl">
                            <div className="flex items-center gap-2 mb-6 p-3 bg-white/5 rounded-xl border border-white/10">
                                <Terminal size={18} className="text-primary" />
                                <span className="text-xs font-mono text-slate-300">nexus-cli --deploy node-app</span>
                            </div>

                            <div className="space-y-4">
                                {endpoints.map((ep, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ x: 5 }}
                                        className="p-4 bg-surface/5 rounded-2xl border border-white/5 flex items-center justify-between group cursor-pointer transition-all"
                                    >
                                        <div className="flex items-center gap-4">
                                            <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded bg-white/5 ${ep.color}`}>{ep.method}</span>
                                            <div>
                                                <div className="text-xs font-mono text-slate-400 group-hover:text-primary transition-colors">{ep.url}</div>
                                                <div className="text-[10px] text-slate-500 mt-1">{ep.desc}</div>
                                            </div>
                                        </div>
                                        <ChevronRight size={14} className="text-slate-600 group-hover:text-primary transition-colors" />
                                    </motion.div>
                                ))}
                            </div>

                            <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                                </div>
                                <button className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-primary transition-colors">
                                    <Copy size={12} /> API Anahtarını Kopyala
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="order-1 lg:order-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-primary bg-primary/10 rounded-full border border-primary/20"
                        >
                            <Code2 size={14} /> Geliştirici Dostu
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-black text-text-main mb-8 leading-tight transition-colors uppercase">
                            Nexus <span className="text-gradient">API</span> Kontrolü
                        </h2>
                        <p className="text-slate-500 text-lg font-medium leading-relaxed mb-8 transition-colors">
                            Tüm altyapınızı programatik olarak yönetin. %100 RESTful uyumlu API'miz ve gelişmiş SDK'larımız ile otomasyonun gücünü keşfedin.
                        </p>

                        <div className="space-y-4">
                            {[
                                { icon: <Globe />, title: "Global Endpointlar", desc: "Dünyanın her yerinden en düşük gecikmeyle erişim." },
                                { icon: <Key />, title: "Oauth2 Güvenliği", desc: "Sektör standardı güvenli kimlik doğrulama modelleri." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-black text-text-main transition-colors uppercase tracking-widest">{item.title}</h3>
                                        <p className="text-xs text-slate-500 font-medium">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default APIDocs;

