"use client";

import { useState } from "react";

export default function ContactForm({ email }: { email?: string }) {
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [status, setStatus] = useState<{
        type: 'idle' | 'loading' | 'success' | 'error';
        message?: string;
    }>({ type: 'idle' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus({ type: 'loading' });

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formState),
            });

            const data = await response.json();

            if (response.ok) {
                setStatus({ 
                    type: 'success', 
                    message: 'Message sent successfully! I\'ll get back to you soon.' 
                });
                // Reset form
                setFormState({ name: "", email: "", message: "" });
            } else {
                setStatus({ 
                    type: 'error', 
                    message: data.error || 'Failed to send message. Please try again.' 
                });
            }
        } catch (error) {
            setStatus({ 
                type: 'error', 
                message: 'Network error. Please check your connection and try again.' 
            });
        }
    };

    return (
        <section className="py-16 sm:py-20 md:py-24 pb-32 sm:pb-40 md:pb-48" id="contact">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">Get In Touch</h2>
                    <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
                        Have a project in mind or just want to chat? I'd love to hear from you.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12">
                    {/* Left Side: Contact Info */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="group">
                            <h3 className="text-xl font-semibold mb-4 text-white">Let's Connect</h3>
                            <p className="text-gray-300 leading-relaxed">
                                Whether you have a question, a project idea, or just want to say hello, 
                                feel free to reach out. I typically respond within 24 hours.
                            </p>
                        </div>

                        {/* Email Card */}
                        {email && (
                            <div className="relative border border-white/10 rounded-lg p-6 bg-white/5 hover:border-indigo-500/50 hover:bg-white/10 transition-all duration-300 group">
                                <div className="absolute inset-0 bg-linear-to-br from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/10 group-hover:to-purple-500/10 rounded-lg transition-all duration-300 pointer-events-none" />
                                
                                <div className="relative z-10">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center text-indigo-400">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-400 font-medium">Email</p>
                                            <a 
                                                href={`mailto:${email}`} 
                                                className="text-lg font-semibold text-white group-hover:text-indigo-400 transition-colors"
                                            >
                                                {email}
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Response Time Badge */}
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            <span>Usually responds within a few hours</span>
                        </div>
                    </div>

                    {/* Right Side: Contact Form */}
                    <div className="lg:col-span-3">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Name */}
                                <div className="group">
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={formState.name}
                                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-indigo-500 focus:bg-white/10 transition-all duration-300"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>

                                {/* Email */}
                                <div className="group">
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
                                        Your Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={formState.email}
                                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-indigo-500 focus:bg-white/10 transition-all duration-300"
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Message */}
                            <div className="group">
                                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">
                                    Your Message
                                </label>
                                <textarea
                                    id="message"
                                    rows={6}
                                    value={formState.message}
                                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-indigo-500 focus:bg-white/10 transition-all duration-300 resize-none"
                                    placeholder="Tell me about your project, ideas, or just say hello..."
                                    required
                                />
                            </div>

                            {/* Status Messages */}
                            {status.type === 'success' && (
                                <div className="p-4 bg-green-500/10 border border-green-500/50 rounded-lg text-green-400 flex items-center gap-2">
                                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>{status.message}</span>
                                </div>
                            )}

                            {status.type === 'error' && (
                                <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 flex items-center gap-2">
                                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                    <span>{status.message}</span>
                                </div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={status.type === 'loading'}
                                className="group relative w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    {status.type === 'loading' ? (
                                        <>
                                            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                            </svg>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            Send Message
                                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </>
                                    )}
                                </span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}


