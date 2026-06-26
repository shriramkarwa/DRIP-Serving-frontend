import React from 'react';
import { motion } from 'framer-motion';
import { Bean, Flame, Flower2, Mountain } from 'lucide-react';

const beans = [
  {
    icon: Flower2,
    title: 'Arabica',
    text: 'Smooth, complex, and aromatic with notes of sugar, fruit, and berries. The graceful classic of specialty coffee.',
  },
  {
    icon: Flame,
    title: 'Robusta',
    text: 'Bold, deep, and higher in caffeine. Ideal for espresso lovers who want intensity and a richer crema.',
  },
  {
    icon: Mountain,
    title: 'Liberica',
    text: 'Rare and expressive, with woody, smoky depth, a full body, and a distinct floral aroma.',
  },
  {
    icon: Bean,
    title: 'Excelsa',
    text: 'Tart, fruity, and layered. Often used to add lift, complexity, and intrigue to blends.',
  },
];

const BeanTypes = () => {
  return (
    <div className="editorial-page bean-page">
      <div className="container">
        <motion.header
          className="editorial-hero"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">Coffee knowledge</span>
          <h1>Explore Our <em>Coffee Beans</em></h1>
          <p>Every cup begins with origin, body, roast, and a little sensory poetry.</p>
        </motion.header>

        <motion.div
          className="editorial-grid four"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {beans.map((bean) => {
            const Icon = bean.icon;
            return (
              <motion.article
                key={bean.title}
                className="editorial-card"
                variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ y: -8, rotate: -0.4 }}
              >
                <span className="editorial-icon"><Icon size={22} /></span>
                <h2>{bean.title}</h2>
                <p>{bean.text}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default BeanTypes;
