'use client';

import { motion } from 'framer-motion';
import { Cpu, Terminal, Layers, ChevronRight } from 'lucide-react';

const features = [
    {
        icon: DroneIcon,
        title: 'Advanced Piloting',
        description: 'Master FPV and commercial drone flight with our expert-led sessions.',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: Cpu,
        title: 'Embedded Systems',
        description: 'Deep dive into microcontrollers, flight controllers, and custom PCB design.',
        color: 'from-purple-500 to-pink-500'
    },
    {
        icon: Terminal,
        title: 'Custom Firmware',
        description: 'Learn to code and optimize flight firmware for peak performance.',
        color: 'from-orange-500 to-red-500'
    },
    {
        icon: Layers,
        title: 'Hardware Assembly',
        description: 'Hands-on training in assembling high-performance aerial vehicles.',
        color: 'from-green-500 to-emerald-500'
    }
];

function DroneIcon({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
            <path d="M12 12l-8 -8" />
            <path d="M12 12l8 -8" />
            <path d="M12 12l-8 8" />
            <path d="M12 12l8 8" />
            <path d="M2 2l4 4" />
            <path d="M18 18l4 4" />
            <path d="M18 2l4 -4" />
            <path d="M2 22l4 -4" />
        </svg>
    );
}

export default function Services() {
    return (
        <section id="training" className="py-32 bg-slate-950 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-2 mb-6 text-xs font-black tracking-widest text-primary uppercase bg-primary/10 rounded-full border border-primary/20"
                    >
                        Engineering Mastery
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black font-display mb-8 leading-tight"
                    >
                        Elite Training <span className="text-slate-500">Modules</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-slate-400 max-w-2xl leading-relaxed font-medium"
                    >
                        Our curriculum is designed by world-class engineers. We blend high-level electronics with cutting-edge drone technology to deliver unparalleled training experiences.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="p-10 rounded-[32px] glass-morphism border border-white/5 hover:border-primary/40 transition-all duration-300 group flex flex-col h-full shadow-2xl"
                        >
                            <div className={`w-16 h-16 rounded-2xl bg-linear-to-br ${feature.color} p-0.5 mb-8 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all duration-300`}>
                                <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
                                    <feature.icon className="w-8 h-8 text-white" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-black mb-4 text-white font-display uppercase tracking-tight">{feature.title}</h3>
                            <p className="text-slate-400 text-lg leading-relaxed font-medium grow">
                                {feature.description}
                            </p>
                            <div className="mt-8 pt-6 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center text-primary font-bold text-sm tracking-widest uppercase">
                                <span>Learn More</span>
                                <ChevronRight className="w-4 h-4 ml-2" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
