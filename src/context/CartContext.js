import { createContext, useContext, useState } from 'react';
import { salePrice } from '../utils/formatPrice';
const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const add = (product, size = product.sizes[0], color = product.colors[0]) => {
    const key = [product.id, size, color].join('-');
    setItems((list) => list.some((i) => i.key === key)
      ? list.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
      : [...list, { key, product, size, color, qty: 1 }]);
  };
  const change = (key, by) => setItems((l) => l.map((i) => (i.key === key ? { ...i, qty: Math.max(1, i.qty + by) } : i)));
  const remove = (key) => setItems((l) => l.filter((i) => i.key !== key));
  const clear = () => setItems([]);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((n, i) => n + i.qty * salePrice(i.product), 0);
  const delivery = subtotal === 0 || subtotal >= 999 ? 0 : 49;
  return <Ctx.Provider value={{ items, add, change, remove, clear, count, subtotal, delivery, total: subtotal + delivery }}>{children}</Ctx.Provider>;
}
