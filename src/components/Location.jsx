import React from 'react';
import { MapPin, Phone, Instagram, Clock } from 'lucide-react';

const Location = () => {
    return (
        <section id="contact" className="py-20 bg-[#0a0a0a] border-t border-white/5">
            <div className="container mx-auto px-4">

                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">Ubicación</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                    {/* Contact Info */}
                    <div className="space-y-8 flex flex-col justify-center">

                        <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-colors group">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-purple-500/10 rounded-full text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Dirección</h3>
                                    <p className="text-gray-400">Villa Carlos Paz, Córdoba</p>
                                    <a
                                        href="https://maps.app.goo.gl/csaTrojqa8PQVtkU7"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-pink-500 hover:text-pink-400 mt-2 inline-block uppercase tracking-wider font-semibold"
                                    >
                                        Cómo Llegar
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-colors group">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-purple-500/10 rounded-full text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Reservas / VIP</h3>
                                    <p className="text-gray-400 text-lg">3541 64-2834</p>
                                    <a
                                        href="https://wa.me/5493541642834"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-pink-500 hover:text-pink-400 mt-2 inline-block uppercase tracking-wider font-semibold"
                                    >
                                        Contactar por WhatsApp
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-colors group">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-purple-500/10 rounded-full text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Horarios</h3>
                                    <p className="text-gray-400">Jue - Sáb: 21:00 - 05:00</p>
                                    <p className="text-gray-400">Dom: 20:00 - 03:00</p>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Map */}
                    <div className="h-[500px] w-full bg-white/5 rounded-2xl overflow-hidden border border-white/10 relative">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3405.088339195726!2d-64.50348702347293!3d-31.41165697426402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x942d6640d6777c71%3A0x6f6959955436733c!2sIbiza%20Subsoil!5e0!3m2!1ses!2sar!4v1703698000000!5m2!1ses!2sar"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            title="Ibiza Subsoil Location"
                            className="grayscale hover:grayscale-0 transition-all duration-500"
                        ></iframe>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Location;
