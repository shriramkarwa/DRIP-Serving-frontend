import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Minus, Plus, Search } from 'lucide-react';
import useCartStore from '../store/useCartStore';
import { RevealOnScroll } from '../hooks/useRevealOnScroll';
import { fetchInventoryFromDatabase, getInventory, subscribeCafeData, useFallbackImage } from '../data/cafeData';

const Menu = () => {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [quantities, setQuantities] = useState({});
  const [menu, setMenu] = useState(() => getInventory());
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    fetchInventoryFromDatabase()
      .then(setMenu)
      .catch(() => setMenu(getInventory()));

    return subscribeCafeData(() => setMenu(getInventory()));
  }, []);

  const categories = ['All', ...new Set(menu.map((item) => item.category))];
  const filteredMenu = useMemo(() => {
    return menu.filter((item) => {
      const matchesCategory = filter === 'All' || item.category === filter;
      const haystack = `${item.name} ${item.description} ${item.ingredients} ${item.notes}`.toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase());
    });
  }, [filter, menu, query]);

  const handleAddToCart = (item) => {
    const qty = quantities[item.id] || 1;
    if (qty > item.stock) {
      alert(`Only ${item.stock} ${item.name} left in stock.`);
      return;
    }

    addItem({ ...item, _id: item.id, quantity: qty });
    setQuantities({ ...quantities, [item.id]: 1 });
    alert(`Added ${qty}x ${item.name} to cart.`);
  };

  return (
    <div>
      <section className="menu-hero">
        <RevealOnScroll className="reveal-up">
          <div className="container" style={{ maxWidth: '820px', textAlign: 'center' }}>
            <p className="eyebrow">Freshly brewed. Stock-aware. Token-ready.</p>
            <h1>DRIP Menu</h1>
            <p>
              Cafe classics, iced refreshers, signature drinks, snacks, and desserts inspired by the DRIP menu.
            </p>
            {/* <a className="btn btn-outline menu-pdf-link" href="/DRIP-MENU.pdf" target="_blank" rel="noreferrer">
              View Original Menu PDF
            </a> */}
          </div>
        </RevealOnScroll>
      </section>

      <div className="container menu-shell">
        <RevealOnScroll className="reveal-up">
          <div className="menu-search">
            <Search size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search coffee, iced tea, desserts..."
            />
          </div>
        </RevealOnScroll>

        <RevealOnScroll className="reveal-up">
          <div className="menu-filters">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`filter-pill ${filter === category ? 'active' : ''}`}
              >
                {category}
              </button>
            ))}
          </div>
        </RevealOnScroll>

        <motion.div
          className="menu-grid"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {filteredMenu.map((item) => {
            const qty = quantities[item.id] || 1;

            return (
              <motion.article
                key={item.id}
                className="product-card menu-card"
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -6 }}
              >
                <div className="menu-card-media">
                  <img src={item.image} alt={item.name} onError={useFallbackImage} />
                  <span className="menu-card-category">{item.category}</span>
                  {item.stock === 0 && <span className="sold-out">Out of Stock</span>}
                </div>

                <div className="menu-card-body">
                  <div className="menu-card-title-row">
                    <h3>{item.name}</h3>
                    <strong>Rs. {item.price}</strong>
                  </div>
                  <p>{item.description}</p>

                  <div className="menu-detail-list">
                    <span><b>Notes:</b> {item.notes}</span>
                    <span><b>Style:</b> {item.preparation}</span>
                    <span><b>Best for:</b> {item.audience}</span>
                  </div>

                  {item.stock === 0 && (
                    <div className="stock-row">
                      <span className="low-stock">Out of Stock</span>
                    </div>
                  )}

                  {item.stock > 0 && (
                    <div className="order-row">
                      <div className="quantity-stepper">
                        <button
                          aria-label={`Reduce ${item.name} quantity`}
                          onClick={() => setQuantities({ ...quantities, [item.id]: Math.max(1, qty - 1) })}
                        >
                          <Minus size={15} />
                        </button>
                        <span>{qty}</span>
                        <button
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => setQuantities({ ...quantities, [item.id]: Math.min(item.stock, qty + 1) })}
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                      <button className="btn btn-primary" onClick={() => handleAddToCart(item)}>
                        Add
                      </button>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        <RevealOnScroll className="reveal-up">
          <div className="menu-cta">
            <h2>Ready for your token?</h2>
            <p>Your order will create a live token that can be tracked from the cafe counter.</p>
            <Link to="/cart" className="btn btn-lg btn-primary">View Cart</Link>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
};

export default Menu;
