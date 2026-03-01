import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
    return (
        <section id="contact" className="section-padding relative">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto glass-morphism p-4 md:p-12 rounded-[2.5rem] relative overflow-hidden">
                    {/* Decoration */}
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/10 blur-[80px] rounded-full"></div>
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 blur-[80px] rounded-full"></div>

                    <div className="grid lg:grid-cols-2 gap-16 relative z-10">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                                İletişim
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                                Bizimle <br />
                                <span className="text-gradient">İletişime Geçin</span>
                            </h2>
                            <p className="text-slate-400 text-lg mb-10 max-w-md leading-relaxed">
                                Mersin'deki modern veri merkezimiz ve teknik ekibimizle projeleriniz için en uygun çözümü uzman ekibimizle birlikte belirleyin.
                            </p>

                            <div className="space-y-8">
                                <div className="flex items-center gap-5 group">
                                    <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-300">
                                        <Mail className="text-primary" size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">E-posta Adresi</p>
                                        <p className="font-bold text-slate-200 text-lg">destek@ZenithStack.com.tr</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-5 group">
                                    <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-secondary/10 group-hover:border-secondary/20 transition-all duration-300">
                                        <Phone className="text-secondary" size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Telefon Hattı</p>
                                        <p className="font-bold text-slate-200 text-lg">+90 (324) 555 01 33</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-5 group">
                                    <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-300">
                                        <MapPin className="text-primary" size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Genel Merkez</p>
                                        <p className="font-bold text-slate-200 text-lg leading-snug">Mersin Veri Teknolojileri Bölgesi, No: 33, Mersin</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-900/40 p-8 md:p-10 rounded-[2rem] border border-white/5 shadow-inner">
                            <form className="space-y-6">
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Ad Soyad</label>
                                        <input type="text" className="w-full bg-slate-950/50 border border-white/10 p-4 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all text-slate-200 placeholder:text-slate-700" placeholder="Örn: Ali Yılmaz" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">E-posta</label>
                                        <input type="email" className="w-full bg-slate-950/50 border border-white/10 p-4 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all text-slate-200 placeholder:text-slate-700" placeholder="ali@gmail.com" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Konu</label>
                                    <div className="relative">
                                        <select className="w-full bg-slate-950/50 border border-white/10 p-4 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all text-slate-200 appearance-none">
                                            <option>Hizmet Talebi</option>
                                            <option>Teknik Destek</option>
                                            <option>Fiyat Teklifi</option>
                                            <option>İş Birliği</option>
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                                            <MessageSquare size={18} />
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Mesajınız</label>
                                    <textarea rows={4} className="w-full bg-slate-950/50 border border-white/10 p-4 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all text-slate-200 placeholder:text-slate-700" placeholder="Sizin için neler yapabiliriz?"></textarea>
                                </div>
                                <button type="submit" className="glow-btn w-full flex justify-center items-center gap-3">
                                    Mesajı Gönder <Send size={18} />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;

