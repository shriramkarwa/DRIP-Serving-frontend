import React from 'react';
import { motion } from 'framer-motion';
import { BatteryCharging, Droplets, HeartPulse, ShieldCheck } from 'lucide-react';

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Rich in Antioxidants',
    text: 'Coffee carries natural antioxidants that help support your body and protect cells from everyday stress.',
  },
  {
    icon: BatteryCharging,
    title: 'Energy and Focus',
    text: 'Caffeine can support alertness, mood, memory, and momentum when you need a sharper work or study session.',
  },
  {
    icon: HeartPulse,
    title: 'Supports Metabolism',
    text: 'Coffee can complement an active routine and is one of the most researched natural stimulants.',
  },
  {
    icon: Droplets,
    title: 'Hydration and Wellness',
    text: 'A regular cup still contributes to fluid intake, especially alongside herbal and iced DRIP beverages.',
  },
];

const HealthBenefits = () => {
  return (
    <div className="editorial-page wellness-page">
      <div className="container">
        <motion.header
          className="editorial-hero"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">Wellness notes</span>
          <h1>Health Benefits of <em>Coffee</em></h1>
          <p>Thoughtful drinks for focus, comfort, and better daily rituals.</p>
        </motion.header>

        <motion.div
          className="editorial-grid four"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <motion.article
                key={benefit.title}
                className="editorial-card"
                variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ y: -8, rotate: 0.4 }}
              >
                <span className="editorial-icon"><Icon size={22} /></span>
                <h2>{benefit.title}</h2>
                <p>{benefit.text}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default HealthBenefits;
