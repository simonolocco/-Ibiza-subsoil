import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 bg-black text-white relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-12">

                    <div className="md:w-1/2 relative">
                        <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg opacity-30 blur-xl"></div>
                        <img
                            src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1920&auto=format&fit=crop"
                            alt="Party Crowd"
                            className="relative rounded-lg shadow-2xl border border-white/10 w-full h-[500px] object-cover"
                        />
                    </div>

                    <div className="md:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">
                                Más que un <span className="text-purple-500">Pub</span>
                            </h2>
                            <p className="text-gray-400 text-lg leading-relaxed mb-6">
                                Ubicado en el corazón de Villa Carlos Paz, Ibiza Subsoil te trae una experiencia underground única. Nos especializamos en
                                <span className="text-white font-semibold"> cócteles de autor </span>
                                creados por mixólogos expertos y hosteamos las fiestas con
                                <span className="text-white font-semibold"> DJ en vivo </span>
                                más salvajes que mantienen la energía alta hasta el amanecer.
                            </p>
                            <p className="text-gray-400 text-lg leading-relaxed mb-8">
                                Ya sea que busques empezar la noche con un trago sofisticado o bailar hasta que salga el sol, Subsoil es tu destino.
                            </p>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="p-4 bg-white/5 rounded-lg border border-white/10 text-center">
                                    <h3 className="text-3xl font-bold text-pink-500 mb-1">50+</h3>
                                    <p className="text-xs uppercase tracking-widest text-gray-400">Tragos Únicos</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-lg border border-white/10 text-center">
                                    <h3 className="text-3xl font-bold text-purple-500 mb-1">Live</h3>
                                    <p className="text-xs uppercase tracking-widest text-gray-400">DJ Sets</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
