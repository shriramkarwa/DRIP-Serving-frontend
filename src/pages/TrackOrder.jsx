import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Clock, Coffee, Search, Sparkles } from 'lucide-react';
import { fetchOrderByTokenFromDatabase, fetchOrdersFromDatabase, getOrders, subscribeCafeData } from '../data/cafeData';

const statuses = ['Pending', 'Preparing', 'Ready', 'Served'];
const activeQueueStatuses = ['Pending', 'Preparing'];

const getQueueAhead = (trackedOrder, orders) => {
  if (!trackedOrder || !activeQueueStatuses.includes(trackedOrder.status)) return 0;
  if (Number.isFinite(trackedOrder.queueAhead) && trackedOrder.queueAhead > 0) {
    return trackedOrder.queueAhead;
  }

  const trackedTime = new Date(trackedOrder.timestamp).getTime();
  if (!Number.isFinite(trackedTime)) return 0;

  return orders.filter((item) => {
    if (item.id === trackedOrder.id || !activeQueueStatuses.includes(item.status)) return false;
    const itemTime = new Date(item.timestamp).getTime();
    return Number.isFinite(itemTime) && itemTime < trackedTime;
  }).length;
};

const TrackOrder = () => {
  const { token } = useParams();
  const [orders, setOrders] = useState(() => getOrders());
  const [inputToken, setInputToken] = useState(token || '');
  const [activeToken, setActiveToken] = useState(token || '');

  useEffect(() => subscribeCafeData(() => setOrders(getOrders())), []);

  useEffect(() => {
    if (token) {
      setInputToken(token);
      setActiveToken(token);
    }
  }, [token]);

  useEffect(() => {
    if (!activeToken) return;

    let cancelled = false;
    const syncOrder = async () => {
      try {
        const [dbOrder, dbOrders] = await Promise.all([
          fetchOrderByTokenFromDatabase(activeToken),
          fetchOrdersFromDatabase().catch(() => null),
        ]);
        if (!cancelled) {
          setOrders((current) => {
            const sourceOrders = dbOrders || current;
            return [dbOrder, ...sourceOrders.filter((item) => item.id !== dbOrder.id)];
          });
        }
      } catch {
        if (!cancelled) setOrders(getOrders());
      }
    };

    syncOrder();
    const intervalId = window.setInterval(syncOrder, 5000);
    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, [activeToken]);

  const order = useMemo(() => {
    return orders.find((candidate) => candidate.token?.toLowerCase() === activeToken.toLowerCase());
  }, [activeToken, orders]);

  const activeIndex = order ? statuses.indexOf(order.status) : -1;
  const queueAhead = getQueueAhead(order, orders);

  return (
    <div className="track-page">
      <div className="container track-container">
        <h1>Track My Order</h1>
        <p>Enter your token number to see live order progress from the counter.</p>

        <div className="track-search glass-card">
          <Search size={18} />
          <input
            type="text"
            placeholder="Enter token, e.g. D-101"
            value={inputToken}
            onChange={(event) => setInputToken(event.target.value)}
          />
          <button className="btn btn-primary" onClick={() => setActiveToken(inputToken.trim())}>
            Track
          </button>
        </div>

        {activeToken && !order && (
          <div className="card track-card">
            <h2>No order found</h2>
            <p>Check the token number or place a new order from the menu.</p>
            <Link to="/menu" className="btn btn-primary">Order Now</Link>
          </div>
        )}

        {order && (
          <div className="card track-card">
            <div className="token-banner">
              <span>Token</span>
              <strong>{order.token}</strong>
            </div>

            <div className="status-timeline">
              {statuses.map((status, index) => {
                const complete = index <= activeIndex;
                const Icon = status === 'Pending' ? Clock : status === 'Preparing' ? Coffee : status === 'Ready' ? Sparkles : CheckCircle2;
                return (
                  <div key={status} className={`timeline-step ${complete ? 'complete' : ''}`}>
                    <span><Icon size={18} /></span>
                    <strong>{status}</strong>
                  </div>
                );
              })}
            </div>

            <div className="track-summary">
              <div><span>Name</span><strong>{order.customerName}</strong></div>
              <div><span>Table</span><strong>{order.table}</strong></div>
              <div><span>Total</span><strong>Rs. {Number(order.total).toFixed(2)}</strong></div>
              <div><span>Queue</span><strong>{queueAhead} ahead</strong></div>
            </div>

            <div className={`ready-notice ${order.status === 'Ready' ? 'show' : ''}`}>
              Your order is ready at the counter.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackOrder;
