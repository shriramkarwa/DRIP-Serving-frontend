import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      couponCode: '',
      appliedCoupon: null,
      setCoupon: (couponCode, appliedCoupon = null) => set({ couponCode, appliedCoupon }),
      clearCoupon: () => set({ couponCode: '', appliedCoupon: null }),
      addItem: (product) => {
        const { items } = get();
        const productId = product.id || product._id;
        const quantity = Number(product.quantity || 1);
        const existingItem = items.find((item) => (item.id || item._id) === productId);
        if (existingItem) {
          set({
            items: items.map((item) =>
              (item.id || item._id) === productId
                ? { ...item, quantity: Number(item.quantity || 1) + quantity }
                : item
            ),
          });
        } else {
          set({ items: [...items, { ...product, id: productId, _id: productId, quantity }] });
        }
      },
      removeItem: (productId) => {
        set({ items: get().items.filter((item) => (item.id || item._id) !== productId) });
      },
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) return get().removeItem(productId);
        set({
          items: get().items.map((item) =>
            (item.id || item._id) === productId ? { ...item, quantity } : item
          ),
        });
      },
      clearCart: () => set({ items: [], couponCode: '', appliedCoupon: null }),
      getSubtotal: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
      },
      getTax: () => {
        return get().getSubtotal() * 0.05; // 5% tax
      },
      getTotal: () => {
        return get().getSubtotal() + get().getTax();
      }
    }),
    {
      name: 'drip-cart-storage',
    }
  )
);

export default useCartStore;
