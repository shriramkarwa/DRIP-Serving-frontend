import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import useCartStore from '../store/useCartStore';
import { RevealOnScroll } from '../hooks/useRevealOnScroll';
import { createOrderInDatabase, placeOrder } from '../data/cafeData';

const Checkout = () => {
  const items = useCartStore((state) => state.items);
  const appliedCoupon = useCartStore((state) => state.appliedCoupon);
  const couponCode = useCartStore((state) => state.couponCode);
  const clearCart = useCartStore((state) => state.clearCart);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    table: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity || 1), 0);
  const discount = appliedCoupon ? subtotal * (Number(appliedCoupon.discountPercent) / 100) : 0;
  const tax = (subtotal - discount) * 0.05;
  const total = subtotal - discount + tax;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.customerName.trim()) nextErrors.customerName = 'Name is required';
    if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      nextErrors.phone = 'Enter a valid 10-digit phone number';
    }
    if (!formData.table.trim()) nextErrors.table = 'Table number is required';
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateForm();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    try {
      let order;
      try {
        order = await createOrderInDatabase({ ...formData, items, subtotal, tax, discount, total, couponCode });
      } catch (apiError) {
        console.warn('MongoDB order save failed, using local fallback:', apiError);
        order = placeOrder({ ...formData, items, subtotal, tax, discount, total, couponCode });
        alert(`MongoDB backend is not reachable, so this order was saved locally only. Start the backend to save to MongoDB.\n\n${apiError.message}`);
      }
      clearCart();
      navigate(`/track/${order.token}`);
    } catch (error) {
      alert(error.message || 'Could not place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <RevealOnScroll className="reveal-up">
          <h2>Cart is Empty</h2>
          <p>Please add items before checkout.</p>
          <Link to="/menu" className="btn btn-lg btn-primary">Browse Menu</Link>
        </RevealOnScroll>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container checkout-container">
        <RevealOnScroll className="reveal-up">
          <h1>Checkout</h1>
        </RevealOnScroll>

        <div className="checkout-grid">
          <motion.form
            onSubmit={handleSubmit}
            className="card checkout-form"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2>Cafe Details</h2>

            <label>
              Full Name
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="Enter your name"
              />
              {errors.customerName && <small>{errors.customerName}</small>}
            </label>

            <label>
              Phone Number
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit phone number"
              />
              {errors.phone && <small>{errors.phone}</small>}
            </label>

            <label>
              Table Number
              <input
                type="number"
                name="table"
                value={formData.table}
                onChange={handleChange}
                placeholder="Your table number"
              />
              {errors.table && <small>{errors.table}</small>}
            </label>

            <div className="checkout-items">
              <h3>Order Items</h3>
              {items.map((item) => (
                <div key={item.id || item._id}>
                  <span>{item.name} x{item.quantity || 1}</span>
                  <strong>Rs. {Number(item.price) * Number(item.quantity || 1)}</strong>
                </div>
              ))}
            </div>

            <button type="submit" disabled={loading} className="btn btn-lg btn-primary">
              {loading ? 'Creating Token...' : 'Complete Order'}
            </button>
          </motion.form>

          <motion.aside
            className="card order-total-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3>Order Total</h3>
            <div className="summary-line"><span>Subtotal</span><strong>Rs. {subtotal.toFixed(2)}</strong></div>
            {appliedCoupon && (
              <div className="summary-line">
                <span>Coupon ({appliedCoupon.code})</span>
                <strong>- Rs. {discount.toFixed(2)}</strong>
              </div>
            )}
            <div className="summary-line"><span>Tax (5%)</span><strong>Rs. {tax.toFixed(2)}</strong></div>
            <div className="summary-line total"><span>Total</span><strong>Rs. {total.toFixed(2)}</strong></div>
            <p className="token-note">A live token will be generated after checkout. Watch the Track Order page for status updates.</p>
          </motion.aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
