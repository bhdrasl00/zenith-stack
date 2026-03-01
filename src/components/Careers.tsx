import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ArrowRight, MapPin, Users } from 'lucide-react';

const jobs = [
    { title: "Senior System Administrator", type: "Tam Zamanlı", loc: "Mersin DC", icon: <Briefcase /> },
    { title: "React/Next.js Engineer", type: "Remote / Hybrid", loc: "Türkiye Geneli", icon: <Users /> },
    { title: "Cyber Security Specialist", type: "Tam Zamanlı", loc: "Mersin DC", icon: <Briefcase /> }
];

const Careers: React.FC = () => {
    return (
        <section id="careers" className="section-padding bg-slate-950/20">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-transparent p-1 px-1 rounded-[3rem] border border-white/10">
                    <div className="bg-slate-900/60 p-10 md:p-16 rounded-[2.9rem] flex flex-col lg:flex-row gap-16 items-center">
                        <div className="flex-1">
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                                Ekibimize <span className="text-gradient">Katılın</span>
                            </h2>
                            <p className="text-slate-300 font-medium text-lg leading-relaxed mb-10">
                                Türkiye'nin en modern veri merkezi teknolojilerini birlikte geliştirelim. Yetenekli ve tutkulu profesyonelleri arıyoruz.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <div className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white text-xs font-black uppercase tracking-widest">Global Standartlar</div>
                                <div className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white text-xs font-black uppercase tracking-widest">Sürekli Eğitim</div>
                            </div>
                        </div>

                        <div className="flex-1 w-full space-y-4">
                            {jobs.map((job, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all group flex items-center justify-between cursor-pointer"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="text-primary group-hover:scale-110 transition-transform">{job.icon}</div>
                                        <div>
                                            <h4 className="font-black text-white group-hover:text-primary transition-colors">{job.title}</h4>
                                            <div className="flex items-center gap-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">
                                                <span>{job.type}</span>
                                                <span className="flex items-center gap-1"><MapPin size={10} /> {job.loc}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <ArrowRight size={18} className="text-slate-700 group-hover:text-primary transition-colors" />
                                </motion.div>
                            ))}
                            <button className="w-full py-5 text-xs font-black uppercase tracking-widest text-primary hover:text-white transition-colors">
                                Tüm Pozisyonları Görüntüle
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Careers;

