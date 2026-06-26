import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import useCartStore from '../store/useCartStore';
import { RevealOnScroll } from '../hooks/useRevealOnScroll';
import { fetchActiveCouponsFromDatabase, getCoupons, useFallbackImage, validateCouponInDatabase } from '../data/cafeData';

const Cart = () => {
  const items = useCartStore((state) => state.items);
  const couponCode = useCartStore((state) => state.couponCode);
  const appliedCoupon = useCartStore((state) => state.appliedCoupon);
  const setCartCoupon = useCartStore((state) => state.setCoupon);
  const clearCoupon = useCartStore((state) => state.clearCoupon);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const [coupon, setCoupon] = useState(couponCode || '');
  const [availableCoupons, setAvailableCoupons] = useState(() => getCoupons().filter((item) => item.active));
  const [couponMessage, setCouponMessage] = useState('');

  useEffect(() => {
    fetchActiveCouponsFromDatabase()
      .then(setAvailableCoupons)
      .catch(() => setAvailableCoupons(getCoupons().filter((item) => item.active)));
  }, []);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity || 1), 0);
    const discountRate = appliedCoupon ? Number(appliedCoupon.discountPercent) / 100 : 0;
    const discount = subtotal * discountRate;
    const tax = (subtotal - discount) * 0.05;
    return { subtotal, discount, tax, total: subtotal - discount + tax };
  }, [appliedCoupon, items]);

  const applyCoupon = async () => {
    const code = coupon.trim().toUpperCase();
    if (!code) {
      clearCoupon();
      setCouponMessage('');
      return;
    }

    try {
      const validCoupon = await validateCouponInDatabase(code);
      setCartCoupon(code, validCoupon);
      setCouponMessage(`${validCoupon.discountPercent}% discount applied`);
    } catch (error) {
      clearCoupon();
      setCouponMessage(error.message || 'Coupon is not valid');
    }
  };

  const removeCoupon = () => {
    setCoupon('');
    clearCoupon();
    setCouponMessage('');
  };

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <RevealOnScroll className="reveal-up">
          <h2>Your cart is empty</h2>
          <p>Start adding delicious items to your order.</p>
          <Link to="/menu" className="btn btn-lg btn-primary">Continue Shopping</Link>
        </RevealOnScroll>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container cart-container">
        <RevealOnScroll className="reveal-up">
          <h1>Your Cart</h1>
        </RevealOnScroll>

        <div className="cart-grid">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            {items.map((item) => (
              <article key={item.id || item._id} className="card cart-item">
                <img src={item.image} alt={item.name} onError={useFallbackImage} />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>Rs. {item.price} each</p>
                  <div className="quantity-stepper">
                    <button onClick={() => updateQuantity(item.id || item._id, Math.max(1, Number(item.quantity || 1) - 1))}>
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity || 1}</span>
                    <button onClick={() => updateQuantity(item.id || item._id, Number(item.quantity || 1) + 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <div className="cart-item-side">
                  <strong>Rs. {Number(item.price) * Number(item.quantity || 1)}</strong>
                  <button className="btn btn-sm danger-btn" onClick={() => removeItem(item.id || item._id)}>
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </article>
            ))}
          </motion.div>

          <motion.aside className="card order-total-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2>Order Summary</h2>
            <label className="coupon-field">
              Coupon
              <input value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="Try DRIP10" />
            </label>
            <div className="coupon-actions">
              <button type="button" className="btn btn-secondary" onClick={applyCoupon}>Apply</button>
              {appliedCoupon && <button type="button" className="btn btn-outline" onClick={removeCoupon}>Remove</button>}
            </div>
            {couponMessage && <p className="coupon-message">{couponMessage}</p>}
            {availableCoupons.length > 0 && (
              <div className="coupon-suggestions">
                {availableCoupons.map((item) => (
                  <button key={item.id || item.code} type="button" onClick={() => setCoupon(item.code)}>
                    {item.code} - {item.discountPercent}% off
                  </button>
                ))}
              </div>
            )}
            <div className="summary-line"><span>Subtotal</span><strong>Rs. {totals.subtotal.toFixed(2)}</strong></div>
            <div className="summary-line"><span>Discount</span><strong>- Rs. {totals.discount.toFixed(2)}</strong></div>
            <div className="summary-line"><span>Tax (5%)</span><strong>Rs. {totals.tax.toFixed(2)}</strong></div>
            <div className="summary-line total"><span>Total</span><strong>Rs. {totals.total.toFixed(2)}</strong></div>
            <Link to="/checkout" className="btn btn-primary btn-lg">Proceed to Checkout</Link>
            <Link to="/menu" className="btn btn-outline">Continue Shopping</Link>
          </motion.aside>
        </div>
      </div>
    </div>
  );
};

export default Cart;
