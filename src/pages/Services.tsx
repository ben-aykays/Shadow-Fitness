import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Dumbbell, Zap, Heart, Flame, Shield, Target, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Personal Training',
    description: 'One-on-one sessions tailored to your specific goals, biomechanics, and lifestyle.',
    icon: Target,
    image: 'assets/images/asif.jpg',
    color: 'shadow-accent'
  },
  {
    title: 'HIIT & Cardio',
    description: 'High-intensity interval training designed to torch fat and build explosive endurance.',
    icon: Flame,
    image: 'assets/images/cardio.jpg',
    color: 'shadow-crimson'
  },
  {
    title: 'Strength & Conditioning',
    description: 'Elite-level programming for building raw power and functional strength.',
    icon: Dumbbell,
    image: 'assets/images/endurance.jpg',
    color: 'shadow-accent'
  },
  {
    title: 'Recovery & Mobility',
    description: 'Dedicated space and experts for sports massage, stretching, and injury prevention.',
    icon: Heart,
    image: 'assets/images/shape.jpg',
    color: 'white'
  }
];

export default function Services() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-6xl md:text-8xl font-black mb-6"
          >
            OUR <span className="text-shadow-accent">SERVICES</span>
          </motion.h1>
          <p className="text-white/50 max-w-2xl text-lg">
            From raw strength to metabolic conditioning, we offer a comprehensive suite of services designed to push you beyond your limits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover="hover"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-[400px] rounded-3xl overflow-hidden border border-white/5"
            >
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-shadow-dark via-shadow-dark/40 to-transparent" />
              
              <div className="absolute inset-0 p-10 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <motion.div 
                    className={`bg-${service.color} p-3 rounded-2xl text-shadow-dark`}
                    variants={{
                      hover: { rotate: 12, scale: 1.1 }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  >
                    <service.icon size={24} />
                  </motion.div>
                  <span className="text-white/30 font-display text-4xl font-bold">0{i + 1}</span>
                </div>
                
                <div>
                  <h3 className="text-3xl font-bold mb-3 group-hover:text-shadow-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/60 max-w-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {service.description}
                  </p>
                  <button className="flex items-center gap-2 text-shadow-accent font-bold uppercase tracking-widest text-sm">
                    Learn More <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Membership Plans */}
        <div className="mt-32">
          <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">MEMBERSHIP <span className="text-shadow-accent">PLANS</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Basic', price: '5,000', features: ['Gym Access', 'Locker Room', 'Free Weights'] },
              { name: 'Elite', price: '12,000', features: ['All Basic Features', '2 PT Sessions/mo', 'Nutrition Plan', 'Sauna Access'], popular: true },
              { name: 'Pro', price: '25,000', features: ['Unlimited PT', 'Supplement Stack', 'Private Locker', 'Guest Passes'] }
            ].map((plan, i) => (
              <motion.div
                key={i}
                whileHover="hover"
                className={`p-10 rounded-3xl border ${plan.popular ? 'border-shadow-accent bg-shadow-accent/5' : 'border-white/5 bg-shadow-card'} relative group transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)]`}
              >
                <motion.div
                  variants={{
                    hover: { y: -10 }
                  }}
                  className="h-full flex flex-col"
                >
                  {plan.popular && (
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-shadow-accent text-shadow-dark px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-4xl font-black">PKR {plan.price}</span>
                    <span className="text-white/40 text-sm">/mo</span>
                  </div>
                  <ul className="space-y-4 mb-10">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-3 text-white/60">
                        <motion.div
                          variants={{
                            hover: { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }
                          }}
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="flex items-center justify-center"
                        >
                          <Zap size={16} className="text-shadow-accent" />
                        </motion.div>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className={`block text-center w-full py-4 rounded-xl font-display font-bold uppercase tracking-widest transition-all ${plan.popular ? 'bg-shadow-accent text-shadow-dark glow-button' : 'bg-white/5 hover:bg-white/10'}`}>
                    Get Started
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
