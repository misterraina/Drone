'use client';

import { motion } from 'framer-motion';
import { ChevronRight, Play, Shield, Zap } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-32 pb-20">
            {/* Background with Grid and Glow */}
            <div className="absolute inset-0 bg-grid z-0 opacity-50" />
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse z-0" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-1000 z-0" />

            <div className="container mx-auto px-6 relative z-20">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative z-30"
                    >
                        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black tracking-widest uppercase mb-8">
                            <Zap className="w-3.5 h-3.5" />
                            <span>Next-Gen Flight Academy</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl xl:text-8xl font-black font-display leading-[1.1] mb-8">
                            Master the <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-accent to-primary text-glow">
                                Aerial Art
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-xl leading-relaxed font-medium">
                            We are a team of expert engineers dedicated to mastering drone technology and advanced electronics. We provide premium training for colleges, events, and industry professionals.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-6">
                            <button className="w-full sm:w-auto px-10 py-5 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] hover:scale-105 transition-all duration-300">
                                <span className="text-lg">Start Training</span>
                                <ChevronRight className="w-6 h-6" />
                            </button>
                            <button className="w-full sm:w-auto px-10 py-5 glass-morphism text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-white/10 hover:scale-105 transition-all duration-300">
                                <Play className="w-6 h-6 fill-white" />
                                <span className="text-lg">Watch Demos</span>
                            </button>
                        </div>

                        <div className="mt-16 flex items-center gap-12 text-slate-500">
                            <div className="flex flex-col">
                                <span className="text-3xl font-black text-white">500+</span>
                                <span className="text-sm font-bold uppercase tracking-widest text-slate-500">Engineers</span>
                            </div>
                            <div className="w-px h-12 bg-white/10" />
                            <div className="flex flex-col">
                                <span className="text-3xl font-black text-white">50+</span>
                                <span className="text-sm font-bold uppercase tracking-widest text-slate-500">Workshops</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="relative z-10 lg:ml-auto max-w-2xl"
                    >
                        <div className="relative rounded-[40px] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] bg-slate-900">
                            <img
                                src="/hero-drone.png"
                                alt="High-tech Drone"
                                className="w-full h-full object-cover animate-float"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent" />
                        </div>

                        {/* Decorative Blur Elements */}
                        <div className="absolute -top-12 -right-12 w-64 h-64 bg-accent/20 rounded-full blur-3xl z-[-1]" />
                        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-primary/20 rounded-full blur-3xl z-[-1]" />

                        {/* Floating Status Cards */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 1, duration: 0.8 }}
                            className="absolute -top-6 -left-6 glass-morphism p-5 rounded-3xl hidden xl:block shadow-2xl border-white/20"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center">
                                    <Zap className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Power Grid</div>
                                    <div className="text-base font-black text-white">100% Stable</div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 1.2, duration: 0.8 }}
                            className="absolute bottom-10 -right-10 glass-morphism p-5 rounded-3xl hidden xl:block shadow-2xl border-white/20"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center">
                                    <Shield className="w-6 h-6 text-green-500" />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Safety System</div>
                                    <div className="text-base font-black text-white">Active & Secure</div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
