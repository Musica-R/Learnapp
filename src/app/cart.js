import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Empty, Screen, box } from '../components/ui';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
export default function Cart() {
  const { items, change, remove, subtotal, delivery, total } = useCart();
  if (!items.length) return <Screen><Empty text="Your cart is empty." /><Button title="See the menu" onPress={() => router.dismissTo('/menu')} /></Screen>;
  const act = (label, fn) => <Pressable onPress={fn} hitSlop={8}><Text style={{ color: '#DC4312', fontSize: 18, fontWeight: '800' }}>{label}</Text></Pressable>;
  return (
    <Screen>
      {items.map(({ key, product, qty }) => (
        <View key={key} style={box}>
          <Text style={{ fontWeight: '800' }}>{product.name}</Text>
          <Text>{formatPrice(product.price * qty)}</Text>
          <View style={{ flexDirection: 'row', gap: 24 }}>{act('−', () => change(key, -1))}<Text>{qty}</Text>{act('+', () => change(key, 1))}{act('Remove', () => remove(key))}</View>
        </View>
      ))}
      <View style={box}><Text>Subtotal: {formatPrice(subtotal)}</Text><Text>Delivery: {delivery ? formatPrice(delivery) : 'Free'}</Text><Text style={{ fontWeight: '800', fontSize: 18 }}>Total: {formatPrice(total)}</Text></View>
      <Button title="Checkout" onPress={() => router.push('/checkout')} />
    </Screen>
  );
}
