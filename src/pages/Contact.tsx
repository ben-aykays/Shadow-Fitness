import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { cn } from '../utils/cn';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate EmailJS integration
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-6xl md:text-8xl font-black mb-8"
            >
              GET IN <span className="text-shadow-accent">TOUCH</span>
            </motion.h1>
            <p className="text-white/50 text-lg mb-12 max-w-md">
              Have questions about memberships, training, or our facility? Our team is ready to help you start your journey.
            </p>

            <div className="space-y-8">
              {[
                { icon: Phone, label: 'Call Us', value: '0336 4769509' },
                { icon: Mail, label: 'Email Us', value: 'info@shadowfitness.pk' },
                { icon: MapPin, label: 'Visit Us', value: 'FL-3 Allama Shabbir Ahmed Usmani Rd, Block 4 Gulshan-e-Iqbal, Karachi, 75300' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-shadow-card border border-white/5 flex items-center justify-center group-hover:border-shadow-accent/50 transition-colors">
                    <item.icon className="text-shadow-accent" size={24} />
                  </div>
                  <div>
                    <span className="text-white/30 text-xs font-bold uppercase tracking-widest block mb-1">{item.label}</span>
                    <span className="text-xl font-bold">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="mt-12 h-64 rounded-3xl overflow-hidden grayscale border border-white/5 opacity-50 hover:opacity-100 transition-opacity">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.565735624772!2d74.4379!3d31.4697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI4JzEwLjkiTiA3NMKwMjYnMTYuNCJF!5e0!3m2!1sen!2s!4v1645700000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          <div className="bg-shadow-card border border-white/5 rounded-[3rem] p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-shadow-accent/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
            
            <h2 className="text-3xl font-bold mb-8 uppercase tracking-tight">Send a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Full Name</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-shadow-accent transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Email Address</label>
                  <input
                    required
                    type="email"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-shadow-accent transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-shadow-accent transition-colors appearance-none">
                  <option className="bg-shadow-dark">Membership Inquiry</option>
                  <option className="bg-shadow-dark">Personal Training</option>
                  <option className="bg-shadow-dark">Guest Pass</option>
                  <option className="bg-shadow-dark">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Message</label>
                <textarea
                  required
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-shadow-accent transition-colors resize-none"
                  placeholder="How can we help you?"
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className={cn(
                  "w-full py-5 rounded-2xl font-display font-bold text-lg uppercase tracking-widest transition-all flex items-center justify-center gap-3",
                  submitted ? "bg-green-500 text-white" : "bg-shadow-accent text-shadow-dark glow-button"
                )}
              >
                {submitted ? (
                  <>
                    <CheckCircle size={20} /> Message Sent
                  </>
                ) : (
                  <>
                    <Send size={20} /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
