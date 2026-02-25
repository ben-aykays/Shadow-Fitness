import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Shield, Zap, Target, Users, X } from 'lucide-react';
import { cn } from '../utils/cn';

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString() + suffix);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView) {
      animate(count, value, { duration: 2, ease: [0.16, 1, 0.3, 1] });
    }
  }, [inView, value, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export default function Home() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20">
        {/* Video Placeholder Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-shadow-dark/60 via-shadow-dark/40 to-shadow-dark z-10" />
          <img
            src="assets/images/banner.jpg"
            alt="Gym Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 text-center px-6 max-w-5xl">
          <h1 className="text-6xl md:text-9xl font-black mb-6 leading-[1.1] tracking-tighter">
            <span className="block overflow-hidden py-2">
              <motion.span
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-4"
              >
                FORGE
              </motion.span>
              <motion.span
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                YOUR
              </motion.span>
            </span>
            <span className="block overflow-hidden py-2">
              <motion.span
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="text-shadow-accent block"
              >
                SHADOW
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto font-medium"
          >
            Lahore's most exclusive high-performance facility. Where elite athletes and dedicated beginners become legends.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/schedule" className="bg-shadow-accent text-shadow-dark px-10 py-4 rounded-full font-display font-bold text-lg uppercase tracking-widest glow-button flex items-center gap-2 hover:scale-105 transition-transform">
              Start Training <ArrowRight size={20} />
            </Link>
            <button 
              onClick={() => setIsVideoOpen(true)}
              className="glass px-10 py-4 rounded-full font-display font-bold text-lg uppercase tracking-widest flex items-center gap-2 hover:bg-white/10 transition-colors"
            >
              <Play size={20} fill="currentColor" /> Watch Film
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-shadow-accent to-transparent" />
        </motion.div>
      </section>

      {/* Why Choose Us - Bento Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Why <span className="text-shadow-accent">Shadow?</span>
          </motion.h2>
          <p className="text-white/50 max-w-xl mx-auto">
            We don't just provide equipment; we provide an ecosystem designed for peak human performance.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Large Bento Item */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="md:col-span-2 bg-shadow-card border border-white/5 rounded-3xl p-8 relative overflow-hidden group hover:border-shadow-accent/30 hover:shadow-[0_0_30px_rgba(255,184,0,0.1)] transition-all duration-300"
          >
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="bg-shadow-accent/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <Shield className="text-shadow-accent" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Elite Equipment</h3>
                <p className="text-white/50 max-w-md">
                  Featuring the latest from Hammer Strength, Eleiko, and Rogue. Our facility is meticulously maintained for the serious lifter.
                </p>
              </div>
              <button className="mt-8 text-shadow-accent font-bold flex items-center gap-2 group-hover:gap-4 transition-all uppercase tracking-widest text-sm">
                Explore Gear <ArrowRight size={16} />
              </button>
            </div>
            <img
              src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop"
              className="absolute top-0 right-0 w-1/2 h-full object-cover opacity-20 grayscale group-hover:opacity-40 transition-opacity"
              alt="Equipment"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Small Bento Item */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="bg-shadow-accent rounded-3xl p-8 text-shadow-dark flex flex-col justify-between group hover:shadow-[0_0_30px_rgba(255,184,0,0.3)] transition-all duration-300"
          >
            <div className="bg-shadow-dark/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
              <Zap className="text-shadow-dark" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">24/7 Access</h3>
              <p className="text-shadow-dark/70 text-sm">
                Your schedule, your rules. Train whenever the inspiration strikes.
              </p>
            </div>
          </motion.div>

          {/* Small Bento Item */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="bg-shadow-card border border-white/5 rounded-3xl p-8 flex flex-col justify-between hover:border-shadow-accent/30 hover:shadow-[0_0_30px_rgba(255,184,0,0.1)] transition-all duration-300"
          >
            <div className="bg-shadow-accent/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
              <Target className="text-shadow-accent" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Personalized</h3>
              <p className="text-white/50 text-sm">
                Biometric tracking and tailored nutrition plans for every member.
              </p>
            </div>
          </motion.div>

          {/* Large Bento Item */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="md:col-span-2 bg-shadow-card border border-white/5 rounded-3xl p-8 relative overflow-hidden group hover:border-shadow-accent/30 hover:shadow-[0_0_30px_rgba(255,184,0,0.1)] transition-all duration-300"
          >
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="bg-shadow-accent/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <Users className="text-shadow-accent" />
                </div>
                <h3 className="text-3xl font-bold mb-4">The Community</h3>
                <p className="text-white/50 max-w-md">
                  Join a brotherhood of like-minded individuals pushing for excellence. Monthly challenges and events.
                </p>
              </div>
              <button className="mt-8 text-shadow-accent font-bold flex items-center gap-2 group-hover:gap-4 transition-all uppercase tracking-widest text-sm">
                Join the Tribe <ArrowRight size={16} />
              </button>
            </div>
            <img
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop"
              className="absolute top-0 right-0 w-1/2 h-full object-cover opacity-20 grayscale group-hover:opacity-40 transition-opacity"
              alt="Community"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Classes Section */}
      <section className="py-24 px-6 bg-shadow-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-shadow-accent font-display font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Our Programs</span>
              <h2 className="text-4xl md:text-6xl font-bold uppercase leading-tight">
                Push Your <span className="text-shadow-accent">Limits</span>
              </h2>
            </div>
            <button className="text-white/50 hover:text-shadow-accent transition-colors font-display font-bold uppercase tracking-widest text-sm flex items-center gap-2">
              View All Classes <ArrowRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Shadow Strength',
                tag: 'Strength',
                image: 'assets/images/move it.jpg',
                desc: 'Master the fundamentals of powerlifting and hypertrophy.'
              },
              {
                title: 'Metabolic Burn',
                tag: 'HIIT',
                image: 'assets/images/burn.jpg',
                desc: 'High-octane conditioning to maximize your caloric output.'
              },
              {
                title: 'Combat Conditioning',
                tag: 'Endurance',
                image: 'assets/images/fight.jpg',
                desc: 'Elite endurance training inspired by professional combat sports.'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative h-[400px] rounded-3xl overflow-hidden mb-6">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-shadow-dark via-transparent to-transparent opacity-60" />
                  <div className="absolute top-6 left-6">
                    <span className="bg-shadow-accent text-shadow-dark px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      {item.tag}
                    </span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2 group-hover:text-shadow-accent transition-colors">{item.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-shadow-accent py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-shadow-dark text-center">
          {[
            { label: 'Active Members', value: 1200, suffix: '+' },
            { label: 'Expert Trainers', value: 25, suffix: '+' },
            { label: 'Weekly Classes', value: 40, suffix: '+' },
            { label: 'Success Stories', value: 500, suffix: '+' },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-4xl md:text-6xl font-black mb-2">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs md:text-sm font-bold uppercase tracking-widest opacity-60">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-shadow-accent font-display font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Testimonials</span>
            <h2 className="text-4xl md:text-6xl font-bold uppercase">Success <span className="text-shadow-accent">Stories</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                name: 'Aryan Ali',
                result: '-25kg in 6 Months',
                quote: 'Shadow Fitness completely changed my perspective on training. The community and the elite equipment made every session something I looked forward to.',
                image: 'assets/images/aryan.jpg'
              },
              {
                name: 'Sumbul',
                result: 'Strength & Confidence',
                quote: 'As a beginner, I was intimidated by the gym. But the trainers here are incredible. They guided me through every step, and now I feel stronger than ever.',
                image: 'assets/images/sumbul.jpg'
              }
            ].map((story, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-shadow-card border border-white/5 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center"
              >
                <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden flex-shrink-0 border-4 border-shadow-accent/20">
                  <img src={story.image} alt={story.name} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                </div>
                <div className="text-center md:text-left">
                  <div className="text-shadow-accent font-display font-bold uppercase tracking-widest text-sm mb-2">{story.result}</div>
                  <h3 className="text-2xl font-bold mb-4">{story.name}</h3>
                  <p className="text-white/50 italic leading-relaxed">"{story.quote}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="py-24 border-t border-white/5">
        <div className="px-6 max-w-7xl mx-auto mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold uppercase">Join the <span className="text-shadow-accent">Community</span></h2>
            <p className="text-white/40 mt-2">Follow us @shadowfitnesspk for daily motivation.</p>
          </div>
          <a 
            href="https://www.instagram.com/shadowfitnesspk/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="glass px-8 py-3 rounded-full font-display font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all inline-block"
          >
            Follow Instagram
          </a>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-shadow-accent/5 rounded-full blur-[120px] -z-10" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            READY TO <span className="text-shadow-accent">DOMINATE?</span>
          </h2>
          <p className="text-white/50 text-lg mb-12">
            The first step is always the hardest. We make the rest inevitable. Claim your free 3-day guest pass today.
          </p>
          <button className="bg-shadow-accent text-shadow-dark px-12 py-5 rounded-full font-display font-bold text-xl uppercase tracking-widest glow-button">
            Claim Your Pass
          </button>
        </motion.div>
      </section>
      {/* Video Modal */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4" onClick={() => setIsVideoOpen(false)}>
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 z-10 text-white/50 hover:text-white bg-black/50 p-2 rounded-full backdrop-blur-sm transition-colors"
            >
              <X size={24} />
            </button>
            <iframe 
              width="100%" 
              height="100%" 
              src="https://www.youtube.com/embed/41_W_lp9_OU?autoplay=1" 
              title="Quick Tour Of Shadow Fitness" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}
