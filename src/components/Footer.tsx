import React from 'react';
import { Server, Github, Twitter, Linkedin, ChevronRight } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="pt-20 pb-10 border-t border-white/5 bg-slate-950">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-2 mb-8 group cursor-pointer">
                            <Server className="text-primary group-hover:rotate-12 transition-transform duration-300" size={32} />
                            <span className="text-2xl font-black tracking-tighter text-white">
                                ZENITH<span className="text-primary">STACK</span>
                            </span>
                        </div>
                        <p className="text-slate-400 text-lg max-w-sm leading-relaxed mb-8">
                            ZenithStack olarak Mersin'den tüm dünyaya hibrit bulut, bare-metal ve ultra hızlı ağ çözümleri sunuyoruz. 15 yılı aşkın tecrübe ile güvenli yarınları inşa ediyoruz.
                        </p>
                        <div className="flex gap-4">
                            {[Linkedin, Twitter, Github].map((Icon, i) => (
                                <a key={i} href="#" className="h-10 w-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-primary/20 hover:border-primary/50 transition-all text-white hover:-translate-y-1">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold text-lg mb-8 tracking-tight">Hızlı Bağlantılar</h4>
                        <ul className="space-y-4">
                            {['Hizmetler', 'Altyapı', 'Global Ağ', 'Destek Merkezi'].map((link, i) => (
                                <li key={i}>
                                    <a href="#" className="text-slate-500 hover:text-primary transition-colors flex items-center gap-2 group text-sm font-medium">
                                        <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold text-lg mb-8 tracking-tight">İletişim</h4>
                        <ul className="space-y-4 text-sm text-slate-500 font-medium">
                            <li className="flex flex-col">
                                <span className="text-[10px] uppercase tracking-widest font-black text-slate-700 mb-1">Telefon</span>
                                <span className="text-slate-300 font-bold">+90 (324) 555 01 33</span>
                            </li>
                            <li className="flex flex-col">
                                <span className="text-[10px] uppercase tracking-widest font-black text-slate-700 mb-1">E-posta</span>
                                <span className="text-slate-300 font-bold">destek@ZenithStack.com.tr</span>
                            </li>
                            <li className="flex flex-col text-slate-300 leading-relaxed">
                                <span className="text-[10px] uppercase tracking-widest font-black text-slate-700 mb-1">Adres</span>
                                Mersin Veri Teknolojileri Bölgesi, No: 33, Mersin
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-600 text-sm font-medium">
                        © 2024 <span className="text-slate-500">ZenithStack Network.</span> Tüm hakları saklıdır.
                    </p>
                    <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-700">
                        <a href="#" className="hover:text-primary transition-colors">KVKK</a>
                        <a href="#" className="hover:text-primary transition-colors">Çerez Politikası</a>
                        <a href="#" className="hover:text-primary transition-colors">SLA</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

