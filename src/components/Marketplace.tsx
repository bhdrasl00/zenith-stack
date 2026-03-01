import React from 'react';
import { motion } from 'framer-motion';
import { Box, Layers, Terminal, Globe, Shield, Download } from 'lucide-react';

const Marketplace: React.FC = () => {
    const [filter, setFilter] = React.useState('All');
    const [showAll, setShowAll] = React.useState(false);

    const apps = [
        { name: "Ubuntu 22.04", icon: <Terminal />, cat: "OS" },
        { name: "CentOS 7", icon: <Terminal />, cat: "OS" },
        { name: "Docker", icon: <Box />, cat: "DevOps" },
        { name: "WordPress", icon: <Globe />, cat: "Web" },
        { name: "cPanel", icon: <Layers />, cat: "Panel" },
        { name: "Plesk", icon: <Layers />, cat: "Panel" },
        { name: "OpenVPN", icon: <Shield />, cat: "Security" },
        { name: "Minecraft", icon: <Download />, cat: "Gaming" },
        // Extended apps
        { name: "Debian 11", icon: <Terminal />, cat: "OS" },
        { name: "Node.js", icon: <Box />, cat: "DevOps" },
        { name: "Python", icon: <Terminal />, cat: "DevOps" },
        { name: "Nginx", icon: <Globe />, cat: "Web" },
        { name: "DirectAdmin", icon: <Layers />, cat: "Panel" },
        { name: "CyberPanel", icon: <Layers />, cat: "Panel" },
        { name: "Rust", icon: <Download />, cat: "Gaming" },
        { name: "Valheim", icon: <Download />, cat: "Gaming" }
    ];

    const categories = ['All', 'OS', 'DevOps', 'Web', 'Panel', 'Security', 'Gaming'];

    const filteredApps = apps.filter(app => {
        const matchesFilter = filter === 'All' || app.cat === filter;
        return matchesFilter;
    });

    const displayedApps = showAll ? filteredApps : filteredApps.slice(0, 8);

    return (
        <section id="marketplace" className="section-padding bg-surface transition-colors duration-500 relative">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-indigo-500 bg-indigo-500/10 rounded-full border border-indigo-500/20"
                    >
                        Nexus Apps
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 uppercase tracking-tighter transition-colors">
                        Tek Tıkla <span className="text-gradient">Marketplace</span>
                    </h2>
                    <p className="text-slate-500 font-medium transition-colors">
                        Saniyeler içinde ihtiyacınız olan altyapıyı kurun. Tüm uygulamalar optimize edilmiş ve güncel versiyonlarıyla sunulmaktadır.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => {
                                setFilter(cat);
                                if (cat !== 'All') setShowAll(true);
                            }}
                            className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer ${filter === cat
                                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                                    : 'bg-surface border border-border-theme text-slate-500 hover:border-primary'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {displayedApps.map((app, index) => (
                        <motion.div
                            key={`${app.name}-${index}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="p-8 glass-morphism rounded-[2.5rem] flex flex-col items-center group transition-all"
                        >
                            <div className="w-16 h-16 rounded-[1.5rem] bg-primary/5 text-slate-500 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                                {app.icon}
                            </div>
                            <h3 className="text-sm font-black text-text-main uppercase tracking-widest transition-colors">{app.name}</h3>
                            <span className="mt-2 text-[9px] font-black text-primary px-3 py-1 bg-primary/10 rounded-full uppercase tracking-widest">{app.cat}</span>
                        </motion.div>
                    ))}
                </div>

                {!showAll && filteredApps.length > 8 && (
                    <div className="mt-16 text-center">
                        <button
                            onClick={() => setShowAll(true)}
                            className="px-10 py-4 border-2 border-border-theme rounded-2xl text-slate-500 font-black uppercase tracking-widest text-xs hover:border-primary hover:text-primary transition-all cursor-pointer shadow-sm"
                        >
                            Tüm Uygulamaları Keşfet ({apps.length}+)
                        </button>
                    </div>
                )}

                {showAll && filter === 'All' && (
                    <div className="mt-16 text-center">
                        <button
                            onClick={() => setShowAll(false)}
                            className="px-10 py-4 border-2 border-border-theme rounded-2xl text-slate-500 font-black uppercase tracking-widest text-xs hover:border-primary hover:text-primary transition-all cursor-pointer shadow-sm"
                        >
                            Daha Az Göster
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Marketplace;

