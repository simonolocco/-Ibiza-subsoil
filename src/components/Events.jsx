import React from 'react';

const Events = () => {
    return (
        <section id="events" className="py-20 relative bg-black text-white overflow-hidden">
            {/* Background Video Placeholder or Graphic */}
            <div className="absolute inset-0 z-0 opacity-20">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545128485-c400e7702796?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-fixed"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row items-end justify-between mb-12 border-b border-white/10 pb-8">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter">
                            Agenda <span className="text-purple-600">Semanal</span>
                        </h2>
                        <p className="text-gray-400 mt-2">Los mejores DJs locales e invitados tocando House, Techno y Pop.</p>
                    </div>
                    <div className="mt-6 md:mt-0">
                        <button className="bg-white text-black px-6 py-3 font-bold uppercase hover:bg-purple-500 hover:text-white transition-all">
                            Ver Calendario
                        </button>
                    </div>
                </div>

                <div className="space-y-4">
                    {[
                        { day: "Jueves", title: "Ladies Night", genre: "Pop & Reggaeton", time: "23:00" },
                        { day: "Viernes", title: "Deep Subsoil", genre: "Deep House / Techno", time: "00:00" },
                        { day: "Sábados", title: "Main Event", genre: "Commercial & Hit Mix", time: "00:00" },
                    ].map((event, idx) => (
                        <div key={idx} className="group flex flex-col md:flex-row md:items-center justify-between py-8 border-b border-white/10 hover:bg-white/5 px-4 transition-colors cursor-pointer">
                            <div className="flex flex-col md:flex-row md:items-center gap-6">
                                <span className="text-purple-500 font-mono text-sm uppercase tracking-widest w-24">{event.day}</span>
                                <h3 className="text-3xl font-bold group-hover:translate-x-4 transition-transform duration-300">{event.title}</h3>
                            </div>
                            <div className="flex items-center gap-8 mt-4 md:mt-0 text-gray-400">
                                <span className="text-sm uppercase tracking-wider">{event.genre}</span>
                                <span className="font-mono text-white">{event.time}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Events;
