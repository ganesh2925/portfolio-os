'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, User, MessageSquare, Send, CheckCircle, Sparkles, MapPin } from 'lucide-react';
import { RESUME_DATA } from '@/data/resume';

export default function ContactApp() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="h-full w-full flex flex-col bg-white text-gray-800 font-sans overflow-hidden">
      {/* OS Standard Header */}
      <div className="h-12 bg-gray-100 border-b border-gray-200 flex items-center px-4 shrink-0 shadow-sm z-10">
        <Mail className="w-5 h-5 mr-3 text-gold" />
        <h2 className="text-sm font-semibold text-gray-700 tracking-wide">Contact Ganesh</h2>
      </div>

      <div className="flex-1 overflow-y-auto relative bg-[#f8f9fa] pb-28">
        {/* pb-28 gives room for the bottom taskbar */}

        <div className="max-w-5xl mx-auto mt-6 md:mt-10 mb-10 h-auto min-h-[600px] flex flex-col md:flex-row shadow-2xl rounded-2xl overflow-hidden bg-white border border-gray-200">

          {/* LEFT SIDE - Animated Visuals */}
          <div className="relative w-full md:w-5/12 bg-gray-900 p-10 flex flex-col justify-between overflow-hidden text-white shrink-0 min-h-[400px]">
            {/* Animated Background Gradients */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
                x: [0, 50, 0],
                y: [0, -50, 0]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-20 -left-20 w-80 h-80 bg-gold/30 rounded-full blur-[80px]"
            />
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.4, 0.2],
                x: [0, -40, 0],
                y: [0, 40, 0]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-20 -right-20 w-80 h-80 bg-blue-500/30 rounded-full blur-[80px]"
            />

            <div className="relative z-10">
              <Mail className="w-10 h-10 text-gold mb-6" />
              <h3 className="text-4xl font-bold font-serif leading-tight mb-4">
                Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-200">extraordinary.</span>
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                I am always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
              </p>
            </div>

            <div className="relative z-10 space-y-6 mt-12">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Mail className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Email</div>
                  <div className="text-sm font-medium text-gray-200">{RESUME_DATA.personal.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <MapPin className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Location</div>
                  <div className="text-sm font-medium text-gray-200">{RESUME_DATA.personal.location}</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Form */}
          <div className="w-full md:w-7/12 p-8 md:p-12 relative flex items-center justify-center bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ scale: 0.8, rotateX: 90, opacity: 0, y: 50 }}
                  animate={{ scale: 1, rotateX: 0, opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="flex flex-col items-center justify-center text-center w-full max-w-sm"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <div className="relative">
                      <CheckCircle className="w-20 h-20 text-green-500 mb-6 drop-shadow-md" />
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="absolute -inset-2 border-2 border-dashed border-green-500/30 rounded-full"
                      />
                    </div>
                  </motion.div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">Message Sent!</h3>
                  <p className="text-gray-500 max-w-sm mb-8 leading-relaxed">
                    Thank you for reaching out. Ganesh will receive this email and reach out to you as soon as possible.
                  </p>

                  <button
                    onClick={() => {
                      setStatus('idle');
                      setFormData({ name: '', email: '', message: '' });
                    }}
                    className="group relative px-6 py-2.5 bg-gray-900 text-white font-medium rounded-full shadow-lg hover:bg-black transition-all active:scale-95 flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-gold group-hover:animate-pulse" />
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, filter: "blur(10px)" }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-md"
                >
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">Send a Message</h3>
                    <p className="text-sm text-gray-500">Fill out the form below to drop me a direct message.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider ml-1">Your Name</label>
                      <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-gold transition-colors" />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 pl-11 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gold/50 focus:ring-4 focus:ring-gold/10 transition-all hover:bg-white shadow-sm"
                          placeholder="John Doe"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider ml-1">Email Address</label>
                      <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-gold transition-colors" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 pl-11 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gold/50 focus:ring-4 focus:ring-gold/10 transition-all hover:bg-white shadow-sm"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider ml-1">Reason for contacting</label>
                      <div className="relative group">
                        <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-gray-400 group-focus-within:text-gold transition-colors" />
                        <textarea
                          required
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 pl-11 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gold/50 focus:ring-4 focus:ring-gold/10 transition-all hover:bg-white shadow-sm resize-none"
                          placeholder="I'd like to discuss a job opportunity..."
                        />
                      </div>
                    </div>

                    {status === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-600 text-sm font-medium text-center bg-red-50 py-2.5 rounded-xl border border-red-100"
                      >
                        Failed to send message. Please check your network and try again.
                      </motion.div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full relative group overflow-hidden bg-gray-900 hover:bg-black text-white font-semibold rounded-2xl py-4 px-4 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-[0_8px_20px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_25px_rgb(0,0,0,0.2)] active:scale-[0.98]"
                    >
                      {status === 'loading' ? (
                        <span className="flex items-center gap-2">
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Send Message
                          <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-gold" />
                        </span>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
