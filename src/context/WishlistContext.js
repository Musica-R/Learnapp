import { createContext, useContext, useState } from 'react';
const Ctx = createContext(null);
export const useWishlist = () => useContext(Ctx);
export function WishlistProvider({ children }) {
  const [ids, setIds] = useState([]);
  const toggle = (id) => setIds((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  return <Ctx.Provider value={{ ids, toggle }}>{children}</Ctx.Provider>;
}
