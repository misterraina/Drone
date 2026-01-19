'use client';

import { Cpu, Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="py-12 border-t border-white/5 bg-slate-950/50">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-primary/20 rounded-lg">
                            <Cpu className="w-5 h-5 text-primary" />
                        </div>
                        <span className="text-lg font-bold font-display tracking-tight text-white">
                            FLY<span className="text-primary italic">CORE</span>
                        </span>
                    </div>

                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} FlyCore Engineering. All rights reserved. Built by Engineers for the Sky.
                    </p>

                    <div className="flex items-center gap-6">
                        <a href="#" className="text-slate-500 hover:text-white transition-colors" aria-label="Twitter">
                            <Twitter className="w-5 h-5" />
                        </a>
                        <a href="#" className="text-slate-500 hover:text-white transition-colors" aria-label="LinkedIn">
                            <Linkedin className="w-5 h-5" />
                        </a>
                        <a href="#" className="text-slate-500 hover:text-white transition-colors" aria-label="GitHub">
                            <Github className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
