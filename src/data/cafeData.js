const DATA_EVENT = 'drip:data-change';
const MENU_KEY = 'drip-menu-inventory';
const ORDERS_KEY = 'drip-orders';
const COUPONS_KEY = 'drip-coupons';
const TOKEN_KEY = 'drip-token-counter';
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
export const FALLBACK_IMAGE_URL = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80';

export const menuItems = [
  {
    id: 'coffee-espresso',
    name: 'Signature Espresso',
    category: 'Coffee',
    price: 100,
    stock: 34,
    description: 'A concentrated, glossy shot with a caramel crema.',
    ingredients: 'Arabica espresso blend, filtered water',
    notes: 'Dark chocolate, toasted almond, citrus snap',
    preparation: 'Pulled fresh on a 9-bar espresso machine',
    audience: 'Strong coffee drinkers',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'coffee-latte',
    name: 'Blue Velvet Latte',
    category: 'Coffee',
    price: 150,
    stock: 28,
    description: 'Smooth espresso folded into steamed milk with a soft finish.',
    ingredients: 'Espresso, milk, vanilla foam',
    notes: 'Creamy, mellow, lightly sweet',
    preparation: 'Steamed milk latte with microfoam art',
    audience: 'Students',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'coffee-mocha',
    name: 'Midnight Mocha',
    category: 'Signature Drinks',
    price: 190,
    stock: 20,
    description: 'Chocolate, espresso, and milk with a deep cafe-style body.',
    ingredients: 'Espresso, cocoa, milk, whipped cream',
    notes: 'Cocoa, roasted nuts, velvet cream',
    preparation: 'Hot or iced, finished with cocoa dust',
    audience: 'Sweet lovers',
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'iced-cold-brew',
    name: 'Slow Drip Cold Brew',
    category: 'Iced Tea',
    price: 160,
    stock: 24,
    description: 'Low-acid cold coffee brewed slowly for a clean finish.',
    ingredients: 'Cold brew concentrate, ice, filtered water',
    notes: 'Brown sugar, cocoa, clean citrus',
    preparation: '18-hour steep, served over ice',
    audience: 'Night workers',
    image: 'https://images.unsplash.com/photo-1460931674309-0b2c70d2a9cb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'iced-peach',
    name: 'Peach Iced Tea',
    category: 'Iced Tea',
    price: 130,
    stock: 18,
    description: 'Bright tea with peach syrup, lemon, and crushed ice.',
    ingredients: 'Black tea, peach, lemon, mint',
    notes: 'Fruity, crisp, refreshing',
    preparation: 'Shaken cold and garnished with mint',
    audience: 'Students',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'dessert-tiramisu',
    name: 'Classic Tiramisu',
    category: 'Desserts',
    price: 240,
    stock: 9,
    description: 'Coffee-soaked layers with mascarpone and cocoa.',
    ingredients: 'Mascarpone, espresso, cocoa, sponge',
    notes: 'Cream, cocoa, espresso',
    preparation: 'Chilled layered dessert',
    audience: 'Coffee lovers',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'snack-croissant',
    name: 'Butter Croissant',
    category: 'Snacks',
    price: 120,
    stock: 22,
    description: 'Flaky laminated pastry served warm.',
    ingredients: 'Butter, flour, yeast, sea salt',
    notes: 'Buttery, airy, golden',
    preparation: 'Oven-warmed before serving',
    audience: 'Students',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'dessert-brownie',
    name: 'Fudge Brownie',
    category: 'Desserts',
    price: 140,
    stock: 14,
    description: 'Dense chocolate brownie with a glossy top.',
    ingredients: 'Dark chocolate, butter, cocoa, flour',
    notes: 'Rich cocoa, warm butter, soft crumb',
    preparation: 'Served warm on request',
    audience: 'Sweet lovers',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
  },
];

const readJson = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const writeJson = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent(DATA_EVENT));
};

export const subscribeCafeData = (callback) => {
  const handler = () => callback();
  window.addEventListener(DATA_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(DATA_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
};

export const getInventory = () => {
  const saved = readJson(MENU_KEY, null);
  if (saved) return saved;
  writeJson(MENU_KEY, menuItems);
  return menuItems;
};

export const saveInventory = (items) => writeJson(MENU_KEY, items);

export const getOrders = () => readJson(ORDERS_KEY, []);

export const saveOrders = (orders) => writeJson(ORDERS_KEY, orders);

export const getCoupons = () => readJson(COUPONS_KEY, []);

export const saveCoupons = (coupons) => writeJson(COUPONS_KEY, coupons);

const normalizeImage = (image) => {
  if (!image || image.includes('...')) return FALLBACK_IMAGE_URL;
  if (image.length > 500 || image.includes('imgrefurl=')) return FALLBACK_IMAGE_URL;
  if (!image.startsWith('http://') && !image.startsWith('https://') && !image.startsWith('/')) {
    return FALLBACK_IMAGE_URL;
  }
  return image;
};

export const useFallbackImage = (event) => {
  event.currentTarget.onerror = null;
  event.currentTarget.src = FALLBACK_IMAGE_URL;
};

const normalizeMenuItem = (item) => ({
  ...item,
  id: item.product_id || item.id || item._id,
  _id: item.product_id || item.id || item._id,
  image: normalizeImage(item.image || item.image_url),
  image_url: normalizeImage(item.image || item.image_url),
  stock: Number(item.stock || 0),
  price: Number(item.price || 0),
});

const normalizeCoupon = (coupon) => ({
  id: coupon.id || coupon._id,
  code: String(coupon.code || '').toUpperCase(),
  discountPercent: Number(coupon.discountPercent ?? coupon.discount_percent ?? 0),
  description: coupon.description || '',
  active: Boolean(coupon.active ?? true),
});

export const normalizeOrder = (order) => ({
  id: order.id || order._id,
  token: order.token || order.token_number,
  customerName: order.customerName || order.customer_name,
  phone: order.phone || order.phone_number,
  table: order.table || order.table_number,
  items: (order.items || []).map((item) => ({
    id: item.id || item.product_id || item.menu_id,
    product_id: item.product_id || item.id || item.menu_id,
    name: item.name || 'Menu item',
    quantity: Number(item.quantity || 1),
    price: Number(item.price || 0),
    line_total: Number(item.line_total || Number(item.price || 0) * Number(item.quantity || 1)),
    category: item.category,
    image: normalizeImage(item.image || item.image_url),
  })),
  subtotal: Number(order.subtotal || 0),
  tax: Number(order.tax || 0),
  discount: Number(order.discount || 0),
  couponCode: order.couponCode || order.coupon_code || '',
  total: Number(order.total || order.total_amount || 0),
  status: order.status || 'Pending',
  timestamp: order.timestamp || new Date().toISOString(),
  queueAhead: Number(order.queueAhead ?? order.queue_ahead ?? 0),
});

const apiRequest = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.detail || data?.message || 'API request failed');
  }
  return data;
};

export const fetchInventoryFromDatabase = async () => {
  const items = await apiRequest('/api/menu');
  const normalized = items.map(normalizeMenuItem);
  saveInventory(normalized);
  return normalized;
};

export const createInventoryItemInDatabase = async (item) => {
  const created = await apiRequest('/api/admin/menu', {
    method: 'POST',
    body: JSON.stringify({
      name: item.name,
      description: item.description,
      price: Number(item.price),
      category: item.category,
      stock: Number(item.stock),
      image: normalizeImage(item.image),
    }),
  });
  const normalized = normalizeMenuItem(created);
  saveInventory([normalized, ...getInventory().filter((existing) => existing.id !== normalized.id)]);
  return normalized;
};

export const updateInventoryItemInDatabase = async (itemId, updates) => {
  const updated = await apiRequest(`/api/admin/menu/${encodeURIComponent(itemId)}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
  const normalized = normalizeMenuItem(updated);
  saveInventory(getInventory().map((item) => (item.id === normalized.id ? normalized : item)));
  return normalized;
};

export const deleteInventoryItemInDatabase = async (itemId) => {
  await apiRequest(`/api/admin/menu/${encodeURIComponent(itemId)}`, {
    method: 'DELETE',
  });
  saveInventory(getInventory().filter((item) => item.id !== itemId));
};

export const fetchCouponsFromDatabase = async () => {
  const coupons = await apiRequest('/api/admin/coupons');
  const normalized = coupons.map(normalizeCoupon);
  saveCoupons(normalized);
  return normalized;
};

export const fetchActiveCouponsFromDatabase = async () => {
  const coupons = await apiRequest('/api/coupons');
  const normalized = coupons.map(normalizeCoupon);
  saveCoupons(normalized);
  return normalized;
};

export const validateCouponInDatabase = async (code) => {
  const coupon = await apiRequest(`/api/coupons/validate/${encodeURIComponent(code.trim().toUpperCase())}`);
  return normalizeCoupon(coupon);
};

export const createCouponInDatabase = async (coupon) => {
  const created = await apiRequest('/api/admin/coupons', {
    method: 'POST',
    body: JSON.stringify({
      code: coupon.code,
      discount_percent: Number(coupon.discountPercent),
      description: coupon.description,
      active: coupon.active,
    }),
  });
  const normalized = normalizeCoupon(created);
  saveCoupons([normalized, ...getCoupons().filter((existing) => existing.id !== normalized.id)]);
  return normalized;
};

export const updateCouponInDatabase = async (couponId, updates) => {
  const payload = {};
  if ('code' in updates) payload.code = updates.code;
  if ('discountPercent' in updates) payload.discount_percent = Number(updates.discountPercent);
  if ('description' in updates) payload.description = updates.description;
  if ('active' in updates) payload.active = updates.active;

  const updated = await apiRequest(`/api/admin/coupons/${encodeURIComponent(couponId)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
  const normalized = normalizeCoupon(updated);
  saveCoupons(getCoupons().map((coupon) => (coupon.id === normalized.id ? normalized : coupon)));
  return normalized;
};

export const deleteCouponInDatabase = async (couponId) => {
  await apiRequest(`/api/admin/coupons/${encodeURIComponent(couponId)}`, {
    method: 'DELETE',
  });
  saveCoupons(getCoupons().filter((coupon) => coupon.id !== couponId));
};

export const fetchOrdersFromDatabase = async () => {
  const orders = await apiRequest('/api/admin/orders');
  const normalized = orders.map(normalizeOrder);
  saveOrders(normalized);
  return normalized;
};

export const fetchOrderByTokenFromDatabase = async (token) => {
  const order = await apiRequest(`/api/orders/track/${encodeURIComponent(token)}`);
  const normalized = normalizeOrder(order);
  saveOrders([normalized, ...getOrders().filter((existing) => existing.id !== normalized.id)]);
  return normalized;
};

export const createOrderInDatabase = async ({ customerName, phone, table, items, subtotal, tax, discount = 0, total, couponCode = '' }) => {
  const payload = {
    customer_name: customerName,
    phone_number: phone,
    table_number: table,
    subtotal,
    tax,
    discount,
    total_amount: total,
    coupon_code: couponCode || null,
    items: items.map((item) => ({
      product_id: item.id || item._id || item.product_id,
      name: item.name,
      quantity: Number(item.quantity || 1),
      price: Number(item.price),
      category: item.category,
      image: normalizeImage(item.image),
    })),
  };

  const created = await apiRequest('/api/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  const order = normalizeOrder(created);
  saveOrders([order, ...getOrders().filter((existing) => existing.id !== order.id)]);
  await fetchInventoryFromDatabase().catch(() => null);
  return order;
};

export const updateOrderStatusInDatabase = async (orderId, status) => {
  await apiRequest(`/api/admin/orders/${orderId}/status?status=${encodeURIComponent(status)}`, {
    method: 'PATCH',
  });
  const updated = getOrders().map((order) => (order.id === orderId ? { ...order, status } : order));
  saveOrders(updated);
  return updated;
};

export const nextToken = () => {
  const current = Number(localStorage.getItem(TOKEN_KEY) || '100');
  const next = current + 1;
  localStorage.setItem(TOKEN_KEY, String(next));
  return `D-${next}`;
};

export const placeOrder = ({ customerName, phone, table, items, subtotal, tax, discount = 0, total, couponCode = '' }) => {
  const inventory = getInventory();
  const normalizedItems = items.map((item) => ({
    id: item.id || item._id,
    name: item.name,
    price: Number(item.price),
    quantity: Number(item.quantity || 1),
    image: normalizeImage(item.image),
  }));

  for (const item of normalizedItems) {
    const stockItem = inventory.find((candidate) => candidate.id === item.id);
    if (!stockItem || stockItem.stock < item.quantity) {
      throw new Error(`${item.name} has only ${stockItem?.stock || 0} left.`);
    }
  }

  const updatedInventory = inventory.map((stockItem) => {
    const ordered = normalizedItems.find((item) => item.id === stockItem.id);
    return ordered ? { ...stockItem, stock: stockItem.stock - ordered.quantity } : stockItem;
  });

  const order = {
    id: `order-${Date.now()}`,
    token: nextToken(),
    customerName,
    phone,
    table,
    items: normalizedItems,
    subtotal,
    tax,
    discount,
    couponCode,
    total,
    status: 'Pending',
    timestamp: new Date().toISOString(),
  };

  saveInventory(updatedInventory);
  saveOrders([order, ...getOrders()]);
  return order;
};
