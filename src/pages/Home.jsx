import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Coffee, HeartPulse, Leaf, Sparkles } from 'lucide-react';
import { RevealOnScroll } from '../hooks/useRevealOnScroll';
import { useFallbackImage } from '../data/cafeData';

const featuredProducts = [
  {
    id: '1',
    name: 'Blue Velvet Latte',
    description: 'Smooth espresso, steamed milk, and a soft vanilla finish.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
    category: 'Coffee',
  },
  {
    id: '2',
    name: 'Slow Drip Cold Brew',
    description: 'Low-acid cold coffee with brown sugar and cocoa notes.',
    price: 160,
    image: 'https://images.unsplash.com/photo-1460931674309-0b2c70d2a9cb?auto=format&fit=crop&w=900&q=80',
    category: 'Iced',
  },
  {
    id: '3',
    name: 'Midnight Mocha',
    description: 'A rich chocolate espresso drink with cafe-style depth.',
    price: 190,
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=900&q=80',
    category: 'Signature',
  },
  {
    id: '4',
    name: 'Classic Tiramisu',
    description: 'Coffee-soaked layers, mascarpone, and cocoa.',
    price: 240,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80',
    category: 'Dessert',
  },
];

const benefits = [
  {
    icon: Coffee,
    title: 'Premium Beans',
    description: 'Freshly roasted blends selected for balance, aroma, and a clean finish.',
  },
  {
    icon: Leaf,
    title: 'Thoughtful Ingredients',
    description: 'Cafe staples, iced teas, and desserts built around fresh, reliable ingredients.',
  },
  {
    icon: HeartPulse,
    title: 'Better Breaks',
    description: 'Coffee, tea, and herbal drinks that fit study sessions, work nights, and slow mornings.',
  },
];

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.16 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
  };

  return (
    <div className="home-page">
      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <span className="hero-kicker">DRIP Cafe Ordering</span>
          <h1>Handcrafted coffee, brewed into a smoother cafe flow.</h1>
          <p>
            Browse the menu, place a table order, get a live token, and track every pour from
            pending to ready.
          </p>
          <div className="hero-actions">
            <Link to="/menu" className="btn btn-lg btn-primary">Explore Menu</Link>
            <Link to="/track" className="btn btn-lg btn-outline hero-outline">Track Token</Link>
          </div>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8 }}
        >
          <div><strong>25+</strong><span>Cafe picks</span></div>
          <div><strong>Live</strong><span>Token status</span></div>
          <div><strong>Fresh</strong><span>Inventory sync</span></div>
        </motion.div>
      </section>

      <section className="home-featured-section">
        <div className="container">
          <RevealOnScroll className="reveal-up">
            <div className="section-heading">
              <span className="eyebrow">Best sellers</span>
              <h2>Featured Favorites</h2>
              <p>
                Drinks and desserts that feel right at a study table, quick meetup, or late work session.
              </p>
            </div>
          </RevealOnScroll>

          <motion.div
            className="featured-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {featuredProducts.map((product) => (
              <motion.article key={product.id} variants={itemVariants} className="product-card featured-card">
                <div className="featured-card-media">
                  <img src={product.image} alt={product.name} onError={useFallbackImage} />
                  <span>{product.category}</span>
                </div>
                <div className="featured-card-body">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div>
                    <strong>Rs. {product.price}</strong>
                    <Link to="/menu" className="btn btn-sm btn-primary">Order</Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="story-band">
        <div className="container story-band-grid">
          <RevealOnScroll className="reveal-left">
            <div>
              <span className="eyebrow">Our philosophy</span>
              <h2>Blue-logo polish, cream-toned calm, and a counter that keeps moving.</h2>
              <p>
                DRIP is designed around the small rituals that make a cafe feel easy: a clear menu,
                live stock, quick table checkout, and tokens that tell guests exactly what is happening.
              </p>
              <Link to="/our-story" className="btn btn-outline">Read Our Story</Link>
            </div>
          </RevealOnScroll>
          <RevealOnScroll className="reveal-right">
            <div className="story-photo">
              <img
                src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80"
                alt="Warm cafe counter"
                onError={useFallbackImage}
              />
              <div>
                <Sparkles size={18} />
                <span>Freshly prepared, table-ready</span>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="benefits-section">
        <div className="container">
          <RevealOnScroll className="reveal-up">
            <div className="section-heading">
              <span className="eyebrow">Why guests return</span>
              <h2>A better beverage break</h2>
            </div>
          </RevealOnScroll>

          <motion.div
            className="benefit-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <motion.article key={benefit.title} variants={itemVariants} className="benefit-card">
                  <span><Icon size={24} /></span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container">
          <RevealOnScroll className="reveal-up">
            <div className="home-cta-panel">
              <span className="eyebrow">Ready to order?</span>
              <h2>Start with the menu. Leave with a live token.</h2>
              <p>Choose your drinks, confirm your table, and watch the order status update as it moves through the counter.</p>
              <div>
                <Link to="/menu" className="btn btn-lg btn-primary">Order Now</Link>
                <Link to="/track" className="btn btn-lg btn-outline">Track Order</Link>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
};

export default Home;
