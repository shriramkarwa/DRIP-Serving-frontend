import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Download, LogOut, Minus, Plus, Trash2 } from 'lucide-react';
import {
  createCouponInDatabase,
  createInventoryItemInDatabase,
  deleteCouponInDatabase,
  deleteInventoryItemInDatabase,
  fetchCouponsFromDatabase,
  fetchInventoryFromDatabase,
  fetchOrdersFromDatabase,
  getCoupons,
  getInventory,
  getOrders,
  saveCoupons,
  saveInventory,
  saveOrders,
  subscribeCafeData,
  updateCouponInDatabase,
  updateInventoryItemInDatabase,
  updateOrderStatusInDatabase,
  useFallbackImage,
} from '../data/cafeData';

const statusOptions = ['Pending', 'Preparing', 'Ready', 'Served'];

const getCouponDescription = (coupon) => {
  const description = coupon.description?.trim();
  const discountLabel = `${coupon.discountPercent}% off`;
  return description && description.toLowerCase() !== discountLabel.toLowerCase() ? description : '';
};

const AdminDashboard = () => {
  const [tab, setTab] = useState('orders');
  const [orders, setOrders] = useState(() => getOrders());
  const [inventory, setInventory] = useState(() => getInventory());
  const [coupons, setCoupons] = useState(() => getCoupons());
  const [syncMessage, setSyncMessage] = useState('');
  const [newItem, setNewItem] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Coffee',
    stock: '',
    image: '',
  });
  const [newCoupon, setNewCoupon] = useState({
    code: '',
    discountPercent: '',
    description: '',
    active: true,
  });

  useEffect(() => {
    const syncFromDatabase = async () => {
      try {
        const [dbOrders, dbInventory, dbCoupons] = await Promise.all([
          fetchOrdersFromDatabase(),
          fetchInventoryFromDatabase(),
          fetchCouponsFromDatabase(),
        ]);
        setOrders(dbOrders);
        setInventory(dbInventory);
        setCoupons(dbCoupons);
        setSyncMessage('');
      } catch (error) {
        setSyncMessage(`MongoDB backend not reachable. Showing local demo data. ${error.message}`);
      }
    };

    syncFromDatabase();
    const intervalId = window.setInterval(syncFromDatabase, 5000);
    const unsubscribe = subscribeCafeData(() => {
      setOrders(getOrders());
      setInventory(getInventory());
      setCoupons(getCoupons());
    });

    return () => {
      window.clearInterval(intervalId);
      unsubscribe();
    };
  }, []);

  const stats = useMemo(() => {
    const pending = orders.filter((order) => order.status !== 'Served').length;
    const revenue = orders.filter((order) => order.status === 'Served').reduce((sum, order) => sum + Number(order.total), 0);
    const lowStock = inventory.filter((item) => item.stock <= 5).length;
    return { pending, revenue, lowStock };
  }, [inventory, orders]);

  const updateOrderStatus = async (orderId, status) => {
    try {
      const updated = await updateOrderStatusInDatabase(orderId, status);
      setOrders(updated);
      setSyncMessage('');
    } catch (error) {
      const updated = orders.map((order) => (order.id === orderId ? { ...order, status } : order));
      saveOrders(updated);
      setOrders(updated);
      setSyncMessage(`Status updated locally only. MongoDB backend error: ${error.message}`);
    }
  };

  const settleOrder = (orderId) => {
    updateOrderStatus(orderId, 'Served');
  };

  const updateStock = async (id, change) => {
    const target = inventory.find((item) => item.id === id);
    if (!target) return;

    const stock = Math.max(0, Number(target.stock) + change);
    try {
      const updated = await updateInventoryItemInDatabase(id, { stock });
      setInventory(inventory.map((item) => (item.id === id ? updated : item)));
      setSyncMessage('');
    } catch (error) {
      const updated = inventory.map((item) => (
        item.id === id ? { ...item, stock } : item
      ));
      saveInventory(updated);
      setInventory(updated);
      setSyncMessage(`Inventory stock updated locally only. MongoDB backend error: ${error.message}`);
    }
  };

  const deleteItem = async (id) => {
    if (window.confirm('Delete this item from inventory?')) {
      try {
        await deleteInventoryItemInDatabase(id);
        setInventory(inventory.filter((item) => item.id !== id));
        setSyncMessage('');
      } catch (error) {
        const updated = inventory.filter((item) => item.id !== id);
        saveInventory(updated);
        setInventory(updated);
        setSyncMessage(`Inventory item deleted locally only. MongoDB backend error: ${error.message}`);
      }
    }
  };

  const addItem = async () => {
    if (!newItem.name || !newItem.price || !newItem.stock) {
      alert('Please add name, price, and stock.');
      return;
    }

    const item = {
      ...newItem,
      price: Number(newItem.price),
      stock: Number(newItem.stock),
      image: newItem.image || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    };

    try {
      const created = await createInventoryItemInDatabase(item);
      setInventory([created, ...inventory.filter((existing) => existing.id !== created.id)]);
      setSyncMessage('');
    } catch (error) {
      const localItem = {
        id: `custom-${Date.now()}`,
        ...item,
        notes: 'House special',
        ingredients: 'Updated by admin',
        preparation: 'Prepared fresh',
        audience: 'Cafe guests',
      };
      const updated = [localItem, ...inventory];
      saveInventory(updated);
      setInventory(updated);
      setSyncMessage(`Inventory item added locally only. MongoDB backend error: ${error.message}`);
    }
    setNewItem({ name: '', description: '', price: '', category: 'Coffee', stock: '', image: '' });
  };

  const addCoupon = async () => {
    if (!newCoupon.code || !newCoupon.discountPercent) {
      alert('Please add coupon code and discount.');
      return;
    }

    const coupon = {
      ...newCoupon,
      code: newCoupon.code.trim().toUpperCase(),
      discountPercent: Number(newCoupon.discountPercent),
    };

    try {
      const created = await createCouponInDatabase(coupon);
      setCoupons([created, ...coupons.filter((item) => item.id !== created.id)]);
      setSyncMessage('');
    } catch (error) {
      const localCoupon = { id: `coupon-${Date.now()}`, ...coupon };
      const updated = [localCoupon, ...coupons];
      saveCoupons(updated);
      setCoupons(updated);
      setSyncMessage(`Coupon added locally only. MongoDB backend error: ${error.message}`);
    }
    setNewCoupon({ code: '', discountPercent: '', description: '', active: true });
  };

  const toggleCoupon = async (coupon) => {
    try {
      const updatedCoupon = await updateCouponInDatabase(coupon.id, { active: !coupon.active });
      setCoupons(coupons.map((item) => (item.id === coupon.id ? updatedCoupon : item)));
      setSyncMessage('');
    } catch (error) {
      const updated = coupons.map((item) => (item.id === coupon.id ? { ...item, active: !item.active } : item));
      saveCoupons(updated);
      setCoupons(updated);
      setSyncMessage(`Coupon updated locally only. MongoDB backend error: ${error.message}`);
    }
  };

  const deleteCoupon = async (couponId) => {
    if (!window.confirm('Delete this coupon?')) return;

    try {
      await deleteCouponInDatabase(couponId);
      setCoupons(coupons.filter((coupon) => coupon.id !== couponId));
      setSyncMessage('');
    } catch (error) {
      const updated = coupons.filter((coupon) => coupon.id !== couponId);
      saveCoupons(updated);
      setCoupons(updated);
      setSyncMessage(`Coupon deleted locally only. MongoDB backend error: ${error.message}`);
    }
  };

  const exportCsv = () => {
    const rows = [
      ['Token', 'Customer', 'Phone', 'Table', 'Items', 'Total', 'Status', 'Timestamp'],
      ...orders.map((order) => [
        order.token,
        order.customerName,
        order.phone,
        order.table,
        order.items.map((item) => `${item.name} x${item.quantity}`).join('; '),
        order.total,
        order.status,
        order.timestamp,
      ]),
    ];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'drip-orders.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <span className="eyebrow">DRIP operations</span>
          <h1>Admin Dashboard</h1>
        </div>
        <button className="btn btn-outline admin-logout" onClick={() => { window.location.href = '/'; }}>
          <LogOut size={16} /> Customer UI
        </button>
      </header>

      <section className="admin-stats">
        <div><span>Pending Orders</span><strong>{stats.pending}</strong></div>
        <div><span>Settled Revenue</span><strong>Rs. {stats.revenue.toFixed(2)}</strong></div>
        <div><span>Low Stock Items</span><strong>{stats.lowStock}</strong></div>
      </section>

      <nav className="admin-tabs">
        {['orders', 'inventory', 'coupons'].map((item) => (
          <button key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </nav>

      <main className="admin-main">
        {tab === 'orders' && (
          <>
            <div className="admin-section-heading">
              <h2>Live Orders</h2>
              <button className="btn btn-secondary" onClick={exportCsv}><Download size={16} /> Export CSV</button>
            </div>
            {syncMessage && <div className="card admin-sync-message">{syncMessage}</div>}
            <motion.div className="admin-order-grid" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
              {orders.length === 0 && <div className="card">No orders yet. Customer checkouts will appear here instantly.</div>}
              {orders.map((order) => (
                <motion.article key={order.id} className="card admin-order-card" variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
                  <div className="order-card-head">
                    <div><span>Token</span><strong>{order.token}</strong></div>
                    <em className={`status ${order.status.toLowerCase()}`}>{order.status}</em>
                  </div>
                  <div className="order-meta">
                    <span>{order.customerName}</span>
                    <span>{order.phone}</span>
                    <span>Table {order.table}</span>
                    <span>{new Date(order.timestamp).toLocaleTimeString()}</span>
                  </div>
                  <div className="order-items">
                    {order.items.map((item) => (
                      <div key={item.id}><span>{item.name} x{item.quantity}</span><strong>Rs. {item.price * item.quantity}</strong></div>
                    ))}
                  </div>
                  <div className="order-total">Rs. {Number(order.total).toFixed(2)}</div>
                  <div className="order-actions">
                    <select value={order.status} onChange={(event) => updateOrderStatus(order.id, event.target.value)}>
                      {statusOptions.map((status) => <option key={status} value={status}>{status}</option>)}
                    </select>
                    <button className="btn btn-primary" onClick={() => settleOrder(order.id)}>
                      <CheckCircle2 size={16} /> Settle
                    </button>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </>
        )}

        {tab === 'inventory' && (
          <>
            <h2>Real-Time Inventory</h2>
            <div className="card add-inventory">
              <input placeholder="Item name" value={newItem.name} onChange={(event) => setNewItem({ ...newItem, name: event.target.value })} />
              <input type="number" placeholder="Price" value={newItem.price} onChange={(event) => setNewItem({ ...newItem, price: event.target.value })} />
              <input type="number" placeholder="Stock" value={newItem.stock} onChange={(event) => setNewItem({ ...newItem, stock: event.target.value })} />
              <select value={newItem.category} onChange={(event) => setNewItem({ ...newItem, category: event.target.value })}>
                <option>Coffee</option>
                <option>Iced Tea</option>
                <option>Desserts</option>
                <option>Snacks</option>
                <option>Signature Drinks</option>
              </select>
              <input placeholder="Image URL" value={newItem.image} onChange={(event) => setNewItem({ ...newItem, image: event.target.value })} />
              <textarea placeholder="Description" value={newItem.description} onChange={(event) => setNewItem({ ...newItem, description: event.target.value })} />
              <button className="btn btn-primary" onClick={addItem}><Plus size={16} /> Add Item</button>
            </div>

            <div className="inventory-grid">
              {inventory.map((item) => (
                <article key={item.id} className="card inventory-card">
                  <img src={item.image} alt={item.name} onError={useFallbackImage} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.category} - Rs. {item.price}</p>
                    <strong className={item.stock <= 5 ? 'low-stock' : ''}>{item.stock} units</strong>
                    <div className="inventory-actions">
                      <button onClick={() => updateStock(item.id, -1)}><Minus size={15} /></button>
                      <button onClick={() => updateStock(item.id, 10)}><Plus size={15} />10</button>
                      <button onClick={() => deleteItem(item.id)}><Trash2 size={15} /></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {tab === 'coupons' && (
          <>
            <h2>Coupon Management</h2>
            {syncMessage && <div className="card admin-sync-message">{syncMessage}</div>}
            <div className="card coupon-panel">
              <div className="coupon-form">
                <input
                  placeholder="Coupon code"
                  value={newCoupon.code}
                  onChange={(event) => setNewCoupon({ ...newCoupon, code: event.target.value.toUpperCase() })}
                />
                <input
                  type="number"
                  min="1"
                  max="100"
                  placeholder="Discount %"
                  value={newCoupon.discountPercent}
                  onChange={(event) => setNewCoupon({ ...newCoupon, discountPercent: event.target.value })}
                />
                <input
                  placeholder="Description"
                  value={newCoupon.description}
                  onChange={(event) => setNewCoupon({ ...newCoupon, description: event.target.value })}
                />
                <label className="coupon-active-toggle">
                  <input
                    type="checkbox"
                    checked={newCoupon.active}
                    onChange={(event) => setNewCoupon({ ...newCoupon, active: event.target.checked })}
                  />
                  Active
                </label>
                <button className="btn btn-primary" onClick={addCoupon}><Plus size={16} /> Add Coupon</button>
              </div>
            </div>

            <div className="coupon-grid">
              {coupons.length === 0 && <div className="card">No coupons yet.</div>}
              {coupons.map((coupon) => (
                <article key={coupon.id} className="card coupon-card">
                  <div>
                    <strong>{coupon.code}</strong>
                    <span>{coupon.discountPercent}% off</span>
                    {getCouponDescription(coupon) && <p>{getCouponDescription(coupon)}</p>}
                  </div>
                  <em className={coupon.active ? 'status ready' : 'status served'}>
                    {coupon.active ? 'Active' : 'Inactive'}
                  </em>
                  <div className="inventory-actions">
                    <button onClick={() => toggleCoupon(coupon)}>{coupon.active ? 'Disable' : 'Enable'}</button>
                    <button onClick={() => deleteCoupon(coupon.id)}><Trash2 size={15} /></button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
