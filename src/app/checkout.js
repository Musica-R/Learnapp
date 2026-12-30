import { router } from 'expo-router';
import { useState } from 'react';
import { Linking, Text, TextInput } from 'react-native';
import { Button, Empty, Screen, box } from '../components/ui';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

const WHATSAPP = '918610766168'; // 91 = India

export default function Checkout() {
  const { items, subtotal, delivery, total, clear } = useCart();
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [pay, setPay] = useState('Cash on delivery');
  const [error, setError] = useState('');
  const [opened, setOpened] = useState(false);

  if (!items.length) return <Screen><Empty text="Your cart is empty." /><Button title="See the menu" onPress={() => router.dismissTo('/menu')} /></Screen>;

  const order = async () => {
    if (!name.trim() || !address.trim()) return setError('Enter your name and delivery address.');
    setError('');
    const lines = items.map((i, n) => `${n + 1}. ${i.product.name} x ${i.qty} = ${formatPrice(i.product.price * i.qty)}`);
    const message = [
      '*New Order*', ...lines, '',
      `Subtotal: ${formatPrice(subtotal)}`,
      `Delivery: ${delivery ? formatPrice(delivery) : 'Free'}`,
      `*Total: ${formatPrice(total)}*`, '',
      `Name: ${name.trim()}`, `Address: ${address.trim()}`, `Payment: ${pay}`,
    ].join('\n');
    try {
      await Linking.openURL(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`);
      setOpened(true);
    } catch {
      setError('Could not open WhatsApp. Check that it is installed and try again.');
    }
  };

  return (
    <Screen>
      <TextInput value={name} onChangeText={setName} placeholder="Your name" style={box} />
      <TextInput value={address} onChangeText={setAddress} placeholder="Delivery address" multiline style={box} />
      <Text>Payment</Text>
      {['Cash on delivery', 'UPI'].map((o) => <Text key={o} onPress={() => setPay(o)} style={box}>{pay === o ? '● ' : '○ '}{o}</Text>)}
      <Text style={box}>Total: {formatPrice(total)}</Text>
      {!!error && <Text style={{ color: '#B00020' }}>{error}</Text>}
      <Button title="Order on WhatsApp" onPress={order} />
      {opened && <Button title="I've sent the message, clear cart" onPress={() => { clear(); router.dismissTo('/'); }} />}
    </Screen>
  );
}