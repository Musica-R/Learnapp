import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import { Button, Empty, ProductCard, Screen, box } from '../../components/ui';
import { C } from '../../constants/theme';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';
import { formatPrice } from '../../utils/formatPrice';

function Details({ p }) {
  const [qty, setQty] = useState(1);
  const { add } = useCart();
  const others = products.filter((x) => x.id !== p.id);
  const related = [...others.filter((x) => x.category === p.category), ...others.filter((x) => x.category !== p.category)].slice(0, 8);
  const step = { fontSize: 24, fontWeight: '800', color: C.brand, paddingHorizontal: 16 };

  return (
    <Screen>
      <Image source={p.image} style={{ width: '100%', height: 300, borderRadius: 28 }} />
      <View style={[box, { marginTop: -50, marginHorizontal: 12, gap: 10 }]}>
        <Text style={{ fontSize: 23, fontWeight: '800', color: C.ink }}>{p.name}</Text>
        <Text style={{ color: C.muted }}>{p.info}</Text>
        <Text><Text style={{ color: C.gold }}>★ </Text>{p.rating} ({p.reviews} reviews)</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontSize: 24, fontWeight: '800', color: C.dark }}>{formatPrice(p.price * qty)}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.bg, borderRadius: 24 }}>
            <Text onPress={() => setQty(Math.max(1, qty - 1))} style={step}>−</Text>
            <Text style={{ fontWeight: '800' }}>{qty}</Text>
            <Text onPress={() => setQty(qty + 1)} style={step}>+</Text>
          </View>
        </View>
      </View>
      <Button title="Add to cart" onPress={() => { for (let i = 0; i < qty; i++) add(p); router.push('/cart'); }} />
      <Text style={{ fontSize: 18, fontWeight: '800' }}>Related food</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingBottom: 8 }}>
        {related.map((x) => <ProductCard key={x.id} product={x} width={150} />)}
      </ScrollView>
    </Screen>
  );
}

export default function Product() {
  const { id } = useLocalSearchParams();
  const p = products.find((x) => x.id === id);
  return p ? <Details key={id} p={p} /> : <Screen><Empty text="Item not found." /></Screen>;
}