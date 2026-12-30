import { Linking, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, Grid, Screen, box } from '../../components/ui';
import { C } from '../../constants/theme';
import { products } from '../../data/products';

const offers = [
  ['30% OFF', 'CRISPY30', 'On selected combos above ₹499', C.dark],
  ['Free delivery', 'FREESHIP', 'On orders of ₹999 and above', C.brand],
  ['₹75 OFF', 'CURRY75', 'On curry orders above ₹399', '#6B3A0C'],
];

export default function Offers() {
  const top = useSafeAreaInsets().top;
  const claim = (code) => Linking.openURL(`https://wa.me/918610766168?text=${encodeURIComponent(`I want to use offer ${code}`)}`);

  return (
    <View style={{ flex: 1, paddingTop: top, backgroundColor: C.bg }}>
      <Screen>
        <Text style={{ fontSize: 26, fontWeight: '800' }}>Offers for you</Text>
        {offers.map(([title, code, text, color]) => (
          <View key={code} style={{ backgroundColor: color, borderRadius: 22, padding: 18, gap: 8 }}>
            <Text style={{ color: '#fff', fontSize: 28, fontWeight: '800' }}>{title}</Text>
            <Text style={{ color: '#fff' }}>{text}</Text>
            <Text selectable style={{ alignSelf: 'flex-start', color: C.gold, fontWeight: '800', borderWidth: 1, borderColor: C.gold, borderStyle: 'dashed', borderRadius: 8, padding: 8 }}>{code}</Text>
            <Button title="Claim on WhatsApp" onPress={() => claim(code)} />
          </View>
        ))}
        <View style={box}>
          <Text style={{ fontWeight: '800' }}>How to use</Text>
          <Text>Tap an offer, send the message, and we will confirm it with your order.</Text>
        </View>
        <Text style={{ fontSize: 18, fontWeight: '800' }}>Combo deals</Text>
        <Grid list={products.filter((p) => p.category === 'combos')} />
      </Screen>
    </View>
  );
}