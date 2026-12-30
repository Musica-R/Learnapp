import { Stack } from 'expo-router';
import { CartProvider } from '../context/CartContext';
import { WishlistProvider } from '../context/WishlistContext';
import { C } from '../constants/theme';
export default function RootLayout() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Stack screenOptions={{ headerTintColor: C.brand }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Home' }} />
          <Stack.Screen name="product/[id]" options={{ title: 'Details' }} />
          <Stack.Screen name="cart" options={{ title: 'My cart' }} />
          <Stack.Screen name="wishlist" options={{ title: 'Wishlist' }} />
          <Stack.Screen name="checkout" options={{ title: 'Checkout (demo)' }} />
        </Stack>
      </WishlistProvider>
    </CartProvider>
  );
}
