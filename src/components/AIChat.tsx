import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot } from 'lucide-react';

const AIChat: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Merhaba! Ben Nexus AI. Size veri merkezimiz, sunucularımız veya teknik altyapımız hakkında nasıl yardımcı olabilirim?", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const chatRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (chatRef.current) {
            chatRef.current.scrollTop = chatRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Simulating AI Response
        setTimeout(() => {
            let response = "Anlıyorum. Bu konuda teknik ekibimize bilgi veriyorum. Size nasıl başka yardımcı olabilirim?";
            const it = input.toLowerCase();
            if (it.includes("fiyat") || it.includes("ücret")) response = "Fiyatlandırma politikamız çok şeffaftır. Ayda 10.000 TL'den başlayan Xeon paketlerimizden, 40.000 TL'lik EPYC paketlerimize kadar geniş bir yelpazemiz var. Pricing bölümünden detayları inceleyebilirsiniz.";
            if (it.includes("oyun") || it.includes("gamer")) response = "Oyun sunucularımız i9-14900K ve Ryzen 9 7950X işlemcilerle donatılmıştır. Düşük gecikme garantisi veriyoruz!";
            if (it.includes("nerede") || it.includes("lokasyon")) response = "Veri merkezimiz Mersin'de yer almaktadır. Tier 3 standartlarında, Türk Telekom omurgasına doğrudan bağlıyız.";

            setMessages(prev => [...prev, { id: Date.now() + 1, text: response, sender: 'bot' }]);
        }, 1000);
    };

    return (
        <div className="fixed bottom-24 right-8 z-[100]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="glass-morphism w-[350px] h-[500px] mb-6 rounded-3xl overflow-hidden border border-white/10 flex flex-col shadow-2xl"
                    >
                        {/* Header */}
                        <div className="p-6 bg-primary/20 border-b border-white/10 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                                    <Bot size={20} />
                                </div>
                                <div>
                                    <div className="text-white font-black text-sm uppercase">Nexus Assistant</div>
                                    <div className="text-[10px] text-primary flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Çevrimiçi
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div ref={chatRef} className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                            {messages.map(msg => (
                                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] p-4 rounded-2xl text-xs font-medium leading-relaxed ${msg.sender === 'user'
                                        ? 'bg-primary text-white rounded-tr-none'
                                        : 'bg-white/5 text-slate-300 border border-white/5 rounded-tl-none'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input */}
                        <div className="p-4 border-t border-white/10 bg-black/20">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Bir mesaj yazın..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-xs text-white focus:outline-none focus:border-primary/50 transition-all"
                                />
                                <button
                                    onClick={handleSend}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-primary hover:text-white transition-colors"
                                >
                                    <Send size={16} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/20 relative group"
            >
                <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20"></div>
                {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
                <div className="absolute -top-12 right-0 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl text-[10px] font-black uppercase text-white opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap">
                    Yardım mı lazım?
                </div>
            </motion.button>
        </div>
    );
};

export default AIChat;

