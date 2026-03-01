import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import heroImg from '../assets/hero_data_center_1772388834554.png';

import HologramMesh from './HologramMesh';

const Hero: React.FC = () => {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-screen flex items-center">
            <HologramMesh />
            {/* Background Decor */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[500px] h-[500px] bg-secondary/10 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-semibold mb-6"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            Yeni Nesil Mersin Veri Merkezi
                        </motion.div>

                        <h1 className="text-6xl md:text-8xl font-black text-text-main leading-none uppercase tracking-tighter mb-8 transition-colors">
                            ZENITH<br />
                            <span className="text-gradient">STACK</span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium transition-colors">
                            Türkiye'nin en gelişmiş veri merkezi altyapısı ile işinizi yarına hazırlayın.
                            Kesintisiz güç, ultra düşük gecikme ve %99.99 uptime garantisi.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-6">
                            <a href="#pricing" className="glow-btn px-10 relative group overflow-hidden flex items-center justify-center">
                                <span className="relative z-10 flex items-center gap-2 uppercase">Hemen Keşfet <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></span>
                            </a>
                            <a href="#infrastructure" className="px-10 py-3.5 glass-morphism rounded-xl text-text-main font-bold hover:bg-primary/10 transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-colors uppercase text-xs tracking-widest">
                                Altyapımızı İnceleyin <ChevronDown size={18} />
                            </a>
                        </div>

                        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 opacity-90">
                            <span className="text-xs font-black uppercase tracking-[0.2em] text-primary/80">Partnerlerimize Güvenin</span>
                            <div className="flex gap-8 items-center text-white font-black tracking-widest text-lg">
                                <a href="https://www.turktelekom.com.tr" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors cursor-pointer">Türk Telekom</a>
                                <a href="https://www.intel.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors cursor-pointer">Intel</a>
                                <a href="https://www.amd.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors cursor-pointer">AMD</a>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative z-10 group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                            <img
                                src={heroImg}
                                alt="Zenith Stack center"
                                className="relative rounded-2xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border border-white/10 transition-transform duration-500 group-hover:scale-[1.01]"
                            />
                        </div>

                        {/* Stats Overlay */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1, duration: 0.5 }}
                            className="absolute -bottom-8 -left-8 glass-morphism p-6 rounded-2xl shadow-2xl border border-white/10 z-20"
                        >
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                                    99.9
                                </div>
                                <div>
                                    <div className="text-white font-black text-xl leading-none">Uptime</div>
                                    <div className="text-slate-400 text-sm">Kesintisiz Erişilebilirlik</div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

