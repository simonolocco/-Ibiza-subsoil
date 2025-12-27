import React from 'react';
import { Instagram, Facebook, Calendar, ArrowUp } from 'lucide-react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-black text-white pt-20 pb-10 border-t border-white/5">
            <div className="container mx-auto px-4">

                <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-16">

                    <div className="md:w-1/3">
                        <h2 className="text-3xl font-bold mb-6">IBIZA <span className="text-purple-500">SUBSOIL</span></h2>
                        <p className="text-gray-400 mb-6">
                            Viví la mejor experiencia nocturna en Villa Carlos Paz.
                            Cócteles premium, DJs internacionales y una atmósfera inolvidable.
                        </p>
                        <div className="flex gap-4">
                            <a href="https://www.instagram.com/" target="_blank" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-purple-600 transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-10 md:gap-20">
                        <div>
                            <h4 className="font-bold text-lg mb-4">Accesos Rápidos</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#home" className="hover:text-purple-400 transition-colors">Inicio</a></li>
                                <li><a href="#about" className="hover:text-purple-400 transition-colors">Nosotros</a></li>
                                <li><a href="#menu" className="hover:text-purple-400 transition-colors">Menú</a></li>
                                <li><a href="#events" className="hover:text-purple-400 transition-colors">Eventos</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-lg mb-4">Contacto</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li>3541 64-2834</li>
                                <li>Villa Carlos Paz</li>
                                <li>Córdoba, Argentina</li>
                            </ul>
                        </div>
                    </div>

                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Ibiza Subsoil. Todos los derechos reservados.</p>

                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-2 text-purple-500 hover:text-white transition-colors text-sm font-semibold uppercase tracking-wider"
                    >
                        Volver al inicio <ArrowUp size={16} />
                    </button>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
