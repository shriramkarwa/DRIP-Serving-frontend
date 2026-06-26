import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, HandHeart, Sprout } from 'lucide-react';

const storyBlocks = [
  {
    icon: Coffee,
    title: 'The DRIP Philosophy',
    text: 'At DRIP Cafe, coffee is more than a beverage. It is a handcrafted pause, a table-side ritual, and a small luxury built into the everyday.',
  },
  {
    icon: Sprout,
    title: 'Sourcing the Best Beans',
    text: 'We source Arabica and Robusta beans from thoughtful farms, then brew each cup for balanced flavor, aroma, body, and energy.',
  },
  {
    icon: HandHeart,
    title: 'Community & Culture',
    text: 'Students, professionals, and friends share the same warm space here: polished, modern, calm, and made for conversations that linger.',
  },
];

const OurStory = () => {
  return (
    <div className="editorial-page">
      <div className="container">
        <motion.header
          className="editorial-hero"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">Our origin</span>
          <h1>Our <em>Story</em></h1>
          <p>Premium coffee culture with a calmer table-ordering experience.</p>
        </motion.header>

        <motion.div
          className="editorial-grid"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
        >
          {storyBlocks.map((block) => {
            const Icon = block.icon;
            return (
              <motion.article
                key={block.title}
                className="editorial-card"
                variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ y: -8 }}
              >
                <span className="editorial-icon"><Icon size={22} /></span>
                <h2>{block.title}</h2>
                <p>{block.text}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default OurStory;
