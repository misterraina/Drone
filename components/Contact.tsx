'use client';

import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Contact() {
    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-primary/50 to-transparent" />

            <div className="container mx-auto px-6">
                <div className="glass-morphism rounded-[40px] overflow-hidden border border-white/10">
                    <div className="grid lg:grid-cols-2">
                        {/* Contact Info */}
                        <div className="p-12 lg:p-20 bg-primary/5">
                            <h2 className="text-4xl font-bold font-display mb-8">Ready to <span className="text-primary italic">Elevate</span>?</h2>
                            <p className="text-slate-400 mb-12 max-w-md">
                                Whether you&apos;re organizing a college tech-fest or seeking specialized corporate training, our team is ready to deliver.
                            </p>

                            <div className="space-y-8">
                                <div className="flex items-center gap-6 group">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                                        <Mail className="w-6 h-6 text-primary group-hover:text-white" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Email Us</div>
                                        <div className="text-lg text-white font-medium">contact@flycore.tech</div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 group">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                                        <Phone className="w-6 h-6 text-primary group-hover:text-white" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Call Us</div>
                                        <div className="text-lg text-white font-medium">+1 (234) 567-890</div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 group">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                                        <MapPin className="w-6 h-6 text-primary group-hover:text-white" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">HQ Location</div>
                                        <div className="text-lg text-white font-medium">Tech District, Neo City</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="p-12 lg:p-20 relative">
                            <form className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-400 ml-1">Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-white placeholder:text-slate-600"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-400 ml-1">Institution/Company</label>
                                        <input
                                            type="text"
                                            placeholder="University of Tech"
                                            className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-white placeholder:text-slate-600"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-400 ml-1">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-white placeholder:text-slate-600"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-400 ml-1">Message</label>
                                    <textarea
                                        rows={4}
                                        placeholder="Tell us about your event..."
                                        className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-white placeholder:text-slate-600 resize-none"
                                    />
                                </div>

                                <button className="w-full py-5 bg-primary hover:bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(59,130,246,0.3)] hover:shadow-[0_8px_30px_rgba(59,130,246,0.5)]">
                                    <span>Send Request</span>
                                    <Send className="w-5 h-5" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
