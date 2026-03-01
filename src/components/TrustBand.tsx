import React from 'react';

const partners = [
    "Türk Telekom", "Intel", "AMD", "Dell", "Cisco", "Juniper", "NVIDIA", "Samsung", "Western Digital"
];

const TrustBand: React.FC = () => {
    return (
        <div className="py-12 bg-slate-950/80 border-y border-white/5 overflow-hidden relative">
            <div className="flex whitespace-nowrap animate-scroll gap-20 items-center">
                {[...partners, ...partners].map((partner, index) => (
                    <span
                        key={index}
                        className="text-3xl md:text-5xl font-black text-white/20 hover:text-primary/40 transition-colors uppercase tracking-widest cursor-default select-none"
                    >
                        {partner}
                    </span>
                ))}
            </div>

            <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
        </div>
    );
};

export default TrustBand;

