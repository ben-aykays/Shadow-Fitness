import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Clock, Users, Zap } from 'lucide-react';
import { cn } from '../utils/cn';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const scheduleData = {
  Monday: [
    { time: '06:00 AM', class: 'Power Hour', trainer: 'Alex Rivera', type: 'Strength' },
    { time: '09:00 AM', class: 'HIIT Blitz', trainer: 'Sarah Chen', type: 'HIIT' },
    { time: '05:00 PM', class: 'Shadow Strength', trainer: 'Marcus Thorne', type: 'Strength' },
    { time: '07:00 PM', class: 'Mobility Flow', trainer: 'Elena Rodriguez', type: 'Recovery' },
  ],
  Tuesday: [
    { time: '07:00 AM', class: 'Metabolic Burn', trainer: 'Sarah Chen', type: 'HIIT' },
    { time: '10:00 AM', class: 'Hypertrophy 101', trainer: 'Marcus Thorne', type: 'Strength' },
    { time: '06:00 PM', class: 'Combat HIIT', trainer: 'Sarah Chen', type: 'HIIT' },
  ],
  Wednesday: [
    { time: '07:00 AM', class: 'Metabolic Burn', trainer: 'Sarah Chen', type: 'HIIT' },
    { time: '10:00 AM', class: 'Hypertrophy 101', trainer: 'Marcus Thorne', type: 'Strength' },
    { time: '06:00 PM', class: 'Combat HIIT', trainer: 'Sarah Chen', type: 'HIIT' },
  ],
  Thursday: [
    { time: '07:00 AM', class: 'Metabolic Burn', trainer: 'Sarah Chen', type: 'HIIT' },
    { time: '10:00 AM', class: 'Hypertrophy 101', trainer: 'Marcus Thorne', type: 'Strength' },
    { time: '06:00 PM', class: 'Combat HIIT', trainer: 'Sarah Chen', type: 'HIIT' },
  ],
  Friday: [
    { time: '07:00 AM', class: 'Metabolic Burn', trainer: 'Sarah Chen', type: 'HIIT' },
    { time: '10:00 AM', class: 'Hypertrophy 101', trainer: 'Marcus Thorne', type: 'Strength' },
    { time: '06:00 PM', class: 'Combat HIIT', trainer: 'Sarah Chen', type: 'HIIT' },
  ],
  Saturday: [
    { time: '07:00 AM', class: 'Metabolic Burn', trainer: 'Sarah Chen', type: 'HIIT' },
    { time: '10:00 AM', class: 'Hypertrophy 101', trainer: 'Marcus Thorne', type: 'Strength' },
    { time: '06:00 PM', class: 'Combat HIIT', trainer: 'Sarah Chen', type: 'HIIT' },
  ],
  Sunday: [
    // { time: '07:00 AM', class: 'Off', trainer: 'Sarah Chen', type: 'HIIT' },
    // { time: '10:00 AM', class: 'Off', trainer: 'Marcus Thorne', type: 'Strength' },
    // { time: '06:00 PM', class: 'Off', trainer: 'Sarah Chen', type: 'HIIT' },
  ],
  // ... simplified for demo
};

export default function Schedule() {
  const [activeDay, setActiveDay] = useState('Monday');

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-6xl md:text-8xl font-black mb-6"
          >
            CLASS <span className="text-shadow-accent">SCHEDULE</span>
          </motion.h1>
          <p className="text-white/50 max-w-2xl text-lg">
            Find your rhythm. Our classes are designed to fit into your high-performance lifestyle.
          </p>
        </div>

        {/* Day Selector */}
        <div className="flex overflow-x-auto gap-4 mb-12 pb-4 no-scrollbar">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={cn(
                'px-8 py-4 rounded-2xl font-display font-bold uppercase tracking-widest transition-all whitespace-nowrap',
                activeDay === day
                  ? 'bg-shadow-accent text-shadow-dark shadow-[0_0_20px_rgba(204,255,0,0.2)]'
                  : 'bg-white/5 text-white/40 hover:bg-white/10 hover:text-white'
              )}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Schedule Grid */}
        <div className="grid grid-cols-1 gap-4">
          {scheduleData[activeDay as keyof typeof scheduleData]?.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group bg-shadow-card border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-shadow-accent/30 transition-colors"
            >
              <div className="flex items-center gap-8 w-full md:w-auto">
                <div className="flex flex-col items-center justify-center bg-white/5 rounded-xl p-4 min-w-[100px]">
                  <Clock size={18} className="text-shadow-accent mb-1" />
                  <span className="font-display font-bold text-sm">{item.time}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold group-hover:text-shadow-accent transition-colors">{item.class}</h3>
                  <div className="flex items-center gap-4 text-white/40 text-sm mt-1">
                    <span className="flex items-center gap-1"><Users size={14} /> {item.trainer}</span>
                    <span className="flex items-center gap-1"><Zap size={14} /> {item.type}</span>
                  </div>
                </div>
              </div>
              
              <button className="w-full md:w-auto bg-white/5 hover:bg-shadow-accent hover:text-shadow-dark px-8 py-3 rounded-xl font-display font-bold uppercase tracking-widest transition-all">
                Book Spot
              </button>
            </motion.div>
          )) || (
            <div className="py-20 text-center bg-shadow-card rounded-3xl border border-white/5">
              <p className="text-white/30 font-display text-xl uppercase tracking-widest">No classes scheduled for this day.</p>
            </div>
          )}
        </div>

        {/* Bento Box Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          <div className="md:col-span-2 bg-shadow-accent rounded-3xl p-10 text-shadow-dark">
            <h3 className="text-3xl font-black mb-4 uppercase">Private Training</h3>
            <p className="text-shadow-dark/70 font-medium mb-8 max-w-md">
              Can't find a class that fits? Our trainers are available for private sessions 24/7. Get a personalized plan that works for you.
            </p>
            <Link to="/contact" className="inline-block bg-shadow-dark text-white px-8 py-4 rounded-full font-display font-bold uppercase tracking-widest hover:scale-105 transition-transform">
              Book Private Session
            </Link>
          </div>
          <div className="bg-shadow-card border border-white/5 rounded-3xl p-10 flex flex-col justify-center items-center text-center">
            <div className="w-16 h-16 rounded-full bg-shadow-accent/10 flex items-center justify-center mb-6">
              <Zap className="text-shadow-accent" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2 uppercase">Open Gym</h3>
            <p className="text-white/40 text-sm">
              Members have 24/7 access to all facilities outside of class hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
