import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Linkedin, ArrowRight } from 'lucide-react';

const trainers = [
  {
    name: 'Jalil',
    role: 'Head Strength Coach',
    bio: 'Former Olympic weightlifter with 15+ years of experience in elite performance.',
    image: 'assets/images/personal trainer.jpg',
    specialty: 'Powerlifting'
  },
  {
    name: 'Rakshi',
    role: 'HIIT Specialist',
    bio: 'Certified metabolic conditioning expert focused on high-intensity fat loss.',
    image: 'assets/images/rakshi.jpg',
    specialty: 'Metabolic Conditioning'
  },
  {
    name: 'Shahzaib',
    role: 'Bodybuilding Pro',
    bio: 'IFBB Pro specializing in hypertrophy and contest preparation.',
    image: 'assets/images/assit.jpg',
    specialty: 'Hypertrophy'
  },
  {
    name: 'Hina',
    role: 'Mobility Coach',
    bio: 'Doctor of Physical Therapy focused on injury prevention and longevity.',
    image: 'assets/images/hina.jpg',
    specialty: 'Mobility & Rehab'
  }
];

export default function Trainers() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black mb-6"
          >
            ELITE <span className="text-shadow-accent">COACHES</span>
          </motion.h1>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            Our trainers aren't just experts; they're practitioners of the shadow philosophy. Dedicated to your evolution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-[500px] rounded-3xl overflow-hidden bg-shadow-card border border-white/5"
            >
              <img
                src={trainer.image}
                alt={trainer.name}
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-shadow-dark via-shadow-dark/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              
              <div className="absolute inset-x-0 bottom-0 p-8 transform translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
                <div className="mb-4">
                  <span className="text-shadow-accent text-xs font-bold uppercase tracking-[0.2em] mb-2 block">
                    {trainer.specialty}
                  </span>
                  <h3 className="text-2xl font-bold leading-tight mb-1">{trainer.name}</h3>
                  <p className="text-white/60 text-sm font-medium">{trainer.role}</p>
                </div>
                
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <p className="text-white/40 text-sm mb-6 line-clamp-2">
                    {trainer.bio}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4">
                      <Instagram size={18} className="text-white/40 hover:text-shadow-accent cursor-pointer" />
                      <Twitter size={18} className="text-white/40 hover:text-shadow-accent cursor-pointer" />
                      <Linkedin size={18} className="text-white/40 hover:text-shadow-accent cursor-pointer" />
                    </div>
                    <button className="w-10 h-10 rounded-full bg-shadow-accent text-shadow-dark flex items-center justify-center">
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recruitment CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-32 p-12 rounded-[3rem] bg-shadow-accent text-shadow-dark flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black mb-4">WANT TO JOIN THE TEAM?</h2>
            <p className="text-shadow-dark/70 font-medium">
              We're always looking for elite coaches who share our passion for high-performance fitness.
            </p>
          </div>
          <Link to="/contact" className="bg-shadow-dark text-white px-10 py-5 rounded-full font-display font-bold text-lg uppercase tracking-widest hover:scale-105 transition-transform">
            Apply Now
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
