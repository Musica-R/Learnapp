import { Grid, Screen } from '../components/ui';
import { products } from '../data/products';
import { useWishlist } from '../context/WishlistContext';
export default function Wishlist() {
  const { ids } = useWishlist();
  return <Screen><Grid list={products.filter((p) => ids.includes(p.id))} /></Screen>;
}
