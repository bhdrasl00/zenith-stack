import React from 'react';
import { Activity, CheckCircle2 } from 'lucide-react';

const UptimeStats: React.FC = () => {
    // Simulated uptime segments for 90 days (each segment 1 day)
    const segments = Array.from({ length: 90 }, (_, i) => ({
        id: i,
        status: i === 42 || i === 78 ? 'issue' : 'up'
    }));

    return (
        <section id="uptime" className="section-padding bg-surface transition-colors duration-500 relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-emerald-600 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                            Performans İzleme
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-text-main mb-8 leading-tight transition-colors uppercase">
                            %99.99 <span className="text-gradient">Erişilebilirlik</span> Geçmişi
                        </h2>
                        <p className="text-slate-500 text-lg font-medium leading-relaxed mb-12 transition-colors">
                            Altyapımızın performansını şeffaf bir şekilde paylaşıyoruz. Son 90 günlük uptime verilerimiz tüm servislerimizde kesintisizlik standardımızı kanıtlıyor.
                        </p>

                        <div className="flex gap-8">
                            <div className="space-y-1">
                                <div className="text-3xl font-black text-emerald-500">365 Gün</div>
                                <div className="text-xs font-black text-slate-500 uppercase tracking-widest transition-colors">Sıfır Kesinti</div>
                            </div>
                            <div className="w-px h-12 bg-border-theme"></div>
                            <div className="space-y-1">
                                <div className="text-3xl font-black text-primary">4 ms</div>
                                <div className="text-xs font-black text-slate-500 uppercase tracking-widest transition-colors">Ort. Gecikme</div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-morphism rounded-[2.5rem] p-8 md:p-12 relative transition-colors">
                        <div className="flex justify-between items-center mb-8">
                            <div className="flex items-center gap-3">
                                <Activity className="text-emerald-500" />
                                <span className="font-black text-text-main uppercase tracking-widest text-sm transition-colors">Sistem Durumu</span>
                            </div>
                            <div className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-[10px] font-black uppercase border border-emerald-500/20">
                                Tüm Sistemler Aktif
                            </div>
                        </div>

                        <div className="space-y-6">
                            {[
                                { name: "Network Omurgası", uptime: "100%" },
                                { name: "Güç & Enerji", uptime: "99.99%" },
                                { name: "Soğutma Sistemleri", uptime: "100%" }
                            ].map((item, i) => (
                                <div key={i} className="space-y-3">
                                    <div className="flex justify-between text-xs font-black text-text-main uppercase transition-colors">
                                        <span>{item.name}</span>
                                        <span className="text-emerald-500">{item.uptime}</span>
                                    </div>
                                    <div className="flex gap-[2px] h-6">
                                        {segments.map(seg => (
                                            <div
                                                key={seg.id}
                                                className={`flex-1 rounded-sm ${seg.status === 'up' ? 'bg-emerald-500' : 'bg-amber-400'} shadow-sm shadow-black/5`}
                                                title={`Day ${90 - seg.id}: ${seg.status === 'up' ? 'Operational' : 'Partial Outage'}`}
                                            ></div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 pt-8 border-t border-border-theme flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest transition-colors">
                            <span>90 Gün Önce</span>
                            <span className="flex items-center gap-2 transition-colors"><CheckCircle2 size={12} className="text-emerald-500" /> %99.99 Uptime</span>
                            <span>Bugün</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default UptimeStats;

