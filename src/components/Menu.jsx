import React from 'react';
import { motion } from 'framer-motion';

const cocktails = [
    {
        name: "Subsoil Secret",
        description: "Nuestra mezcla insignia de gin infusionado con moras, licor de violetas y limón.",
        price: "$6.500",
        color: "from-purple-500 to-indigo-500"
    },
    {
        name: "Golden Hour",
        description: "Una mezcla refrescante de Aperol, espumante y jugo fresco de pomelo.",
        price: "$5.800",
        color: "from-orange-400 to-pink-500"
    },
    {
        name: "Midnight Mule",
        description: "Vodka, lima fresca, cerveza de jengibre y un toque de licor de moras.",
        price: "$6.000",
        color: "from-blue-600 to-purple-600"
    },
    {
        name: "Neon Sour",
        description: "Pisco, limón, almíbar, clara de huevo y un toque de té de mariposa.",
        price: "$6.200",
        color: "from-cyan-400 to-blue-500"
    }
];

const Menu = () => {
    return (
        <section id="menu" className="py-20 bg-[#0c0c0c] text-white">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Cócteles de <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Autor</span></h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">Artesanales, creados por nuestros expertos para encender tus sentidos.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {cocktails.map((drink, index) => (
                        <motion.div
                            key={drink.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
                        >
                            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${drink.color} opacity-20 blur-2xl -mr-10 -mt-10 group-hover:opacity-40 transition-opacity`}></div>

                            <h3 className="text-2xl font-bold mb-2 group-hover:text-purple-400 transition-colors">{drink.name}</h3>
                            <p className="text-gray-400 text-sm mb-6 h-12">{drink.description}</p>

                            <div className="flex justify-between items-center mt-4 border-t border-white/10 pt-4">
                                <span className="text-xl font-bold text-white">{drink.price}</span>
                                <span className="text-xs uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors">Premium</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a href="#" className="inline-block border-b border-purple-500 text-purple-400 hover:text-white pb-1 transition-colors">Ver Menú Completo</a>
                </div>
            </div>
        </section>
    );
};

export default Menu;
