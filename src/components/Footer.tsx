import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Dumbbell, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-shadow-card border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-shadow-accent p-1.5 rounded-lg">
              <Dumbbell className="w-6 h-6 text-shadow-dark" />
            </div>
            <span className="font-display text-2xl font-bold tracking-tighter">
              SHADOW <span className="text-shadow-accent">FITNESS</span>
            </span>
          </Link>
          <p className="text-white/50 leading-relaxed">
            Feel the change. Redefining strength and pushing boundaries. Join the elite community at Shadow Fitness PK and transform your shadow into your greatest strength.
          </p>
          <div className="flex gap-4">
            {[
              { Icon: Instagram, href: 'https://www.instagram.com/shadowfitnesspk/' },
              { Icon: Facebook, href: 'https://www.facebook.com/shadowfitnesspk' },
              { Icon: Youtube, href: 'https://www.youtube.com/@shadowfitnessgym1775' }
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-shadow-accent hover:text-shadow-dark transition-all"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg mb-6 tracking-wider">Quick Links</h4>
          <ul className="space-y-4 text-white/50">
            {['Home', 'Services', 'Trainers', 'Schedule', 'Contact'].map((item) => (
              <li key={item}>
                <Link to={`/${item === 'Home' ? '' : item.toLowerCase()}`} className="hover:text-shadow-accent transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-6 tracking-wider">Contact Us</h4>
          <ul className="space-y-4 text-white/50">
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-shadow-accent" />
              <span>+92 300 1234567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-shadow-accent" />
              <span>info@shadowfitness.pk</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-shadow-accent" />
              <span>FL-3 Allama Shabbir Ahmed Usmani Rd, Block 4 Gulshan-e-Iqbal, Karachi, 75300</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-6 tracking-wider">Newsletter</h4>
          <p className="text-white/50 mb-4 text-sm">Get the latest workout tips and gym updates.</p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Email Address"
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 flex-1 focus:outline-none focus:border-shadow-accent transition-colors text-sm"
            />
            <button className="bg-shadow-accent text-shadow-dark px-4 py-2 rounded-lg font-display font-bold text-sm uppercase">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4 text-white/30 text-xs">
        <p>© 2026 SHADOW FITNESS PK. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
          <a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a>
        </div>
      </div>
    </footer>
  );
}
