import React from 'react';

const StatsTicker: React.FC = () => {
    const stats = [
        { label: "MERSİN UPTIME", value: "%99.998", color: "text-emerald-500" },
        { label: "AKTİF SUNUCU", value: "2.840+", color: "text-blue-500" },
        { label: "AĞ KAPASİTESİ", value: "1.4 TBPS", color: "text-primary" },
        { label: "ENERJİ TASARRUFU", value: "PUE 1.08", color: "text-emerald-400" },
        { label: "SİBER SAVUNMA", value: "AKTİF", color: "text-rose-500" },
        { label: "TEKNİK DESTEK", value: "7/24 CANLI", color: "text-amber-500" },
        { label: "YÜK DENGELEME", value: "OPTIMIZE", color: "text-violet-500" },
        { label: "GÜVENLİK SKORU", value: "SSL A+", color: "text-emerald-400" }
    ];

    return (
        <div className="bg-surface/80 border-b border-border-theme py-2.5 overflow-hidden relative z-[100] backdrop-blur-xl transition-colors duration-500">
            <div className="flex whitespace-nowrap animate-ticker gap-16 items-center">
                {[...stats, ...stats, ...stats, ...stats].map((stat, i) => (
                    <div key={i} className="flex items-center gap-3 group px-4">
                        <div className={`w-1.5 h-1.5 rounded-full ${stat.color.replace('text', 'bg')} shadow-[0_0_8px_rgba(var(--color-primary-rgb),0.5)] animate-pulse`}></div>
                        <span className="text-[9px] font-black tracking-[0.25em] text-slate-500 uppercase transition-colors">{stat.label}</span>
                        <span className={`text-[10px] font-black ${stat.color} group-hover:scale-110 transition-transform duration-300`}>{stat.value}</span>
                    </div>
                ))}
            </div>

            <style>{`
                @keyframes ticker {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-25%); }
                }
                .animate-ticker {
                    animation: ticker 35s linear infinite;
                }
            `}</style>
        </div>
    );
};

export default StatsTicker;

