import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1570572225850-c752496a7751?q=80&w=2070&auto=format&fit=crop"
                    alt="Ibiza Subsoil Atmosphere"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-purple-900/30" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="text-purple-400 font-medium tracking-[0.5em] mb-4 uppercase text-sm md:text-base">
                        Villa Carlos Paz
                    </h2>
                    <h1 className="text-5xl md:text-8xl font-black text-white mb-6 leading-tight tracking-tighter">
                        IBIZA <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
                            SUBSOIL
                        </span>
                    </h1>
                    <p className="text-gray-300 text-lg md:text-2xl mb-10 max-w-2xl mx-auto font-light">
                        Cócteles de Autor & Underground Vibes. <br />
                        La mejor experiencia nocturna de la villa.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="#menu"
                            className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold tracking-widest uppercase transition-all transform hover:scale-105"
                        >
                            Ver Menú
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-4 bg-transparent border border-white/30 hover:bg-white/10 text-white font-bold tracking-widest uppercase transition-all backdrop-blur-sm"
                        >
                            Reservar
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 text-white/50"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
            >
                <ChevronDown size={32} />
            </motion.div>
        </section>
    );
};

export default Hero;
