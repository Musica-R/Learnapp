import { Pressable, ScrollView, Text, View, Image, useWindowDimensions } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { router } from 'expo-router';
import { C, page, shadow } from '../constants/theme';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/formatPrice';

export const Icon = ({ ios, name, size = 22, color = C.ink }) => <SymbolView name={{ ios, android: name, web: name }} size={size} tintColor={color} />;
export const Screen = ({ children }) => <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={page} keyboardShouldPersistTaps="handled">{children}</ScrollView>;
export const Button = ({ title, onPress }) => (
  <Pressable accessibilityRole="button" onPress={onPress} style={{ backgroundColor: C.brand, padding: 14, borderRadius: 30, alignItems: 'center' }}>
    <Text style={{ color: '#fff', fontWeight: '700' }}>{title}</Text>
  </Pressable>
);
export const box = { backgroundColor: C.card, borderRadius: 16, padding: 14, gap: 6, ...shadow };
export const Empty = ({ text }) => <View style={[box, { alignItems: 'center' }]}><Text style={{ color: C.muted }}>{text}</Text></View>;

export function ProductCard({ product: p, width }) {
  const { add } = useCart();
  const { ids, toggle } = useWishlist();
  const saved = ids.includes(p.id);
  return (
    <View style={[box, { width, padding: 0, gap: 0 }]}>
      <Pressable onPress={() => router.push(`/product/${p.id}`)}>
        <Image source={p.image} style={{ width: '100%', height: width * 0.9, borderTopLeftRadius: 16, borderTopRightRadius: 16 }} resizeMode="cover" />
        <View style={{ padding: 8, paddingBottom: 0, gap: 3 }}>
          <Text numberOfLines={1} adjustsFontSizeToFit style={{ fontWeight: '700', fontSize: 12, color: C.ink }}>{p.name}</Text>
          <Text numberOfLines={1} style={{ fontSize: 9, color: C.muted }}>{p.info}</Text>
          <Text numberOfLines={1} style={{ fontSize: 9, color: C.muted }}><Text style={{ color: C.gold }}>★★★★★ </Text>{p.rating} ({p.reviews})</Text>
        </View>
      </Pressable>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 8 }}>
        <Text style={{ fontSize: 15, fontWeight: '800', color: C.ink }}>{formatPrice(p.price)}</Text>
        <Pressable accessibilityLabel={`Add ${p.name}`} onPress={() => add(p)} style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: C.brand, alignItems: 'center', justifyContent: 'center' }}>
          <Icon ios="plus" name="add" size={18} color="#fff" />
        </Pressable>
      </View>
      {p.badge && <Text style={{ position: 'absolute', top: 7, left: 7, fontSize: 8, fontWeight: '800', paddingHorizontal: 6, paddingVertical: 3, borderRadius: 8, overflow: 'hidden', backgroundColor: p.badge === 'POPULAR' ? C.gold : C.dark, color: p.badge === 'POPULAR' ? C.ink : '#fff' }}>{p.badge}</Text>}
      <Pressable accessibilityLabel="Toggle wishlist" hitSlop={8} onPress={() => toggle(p.id)} style={{ position: 'absolute', top: 6, right: 7 }}>
        <Text style={{ fontSize: 20, color: saved ? C.brand : C.muted }}>{saved ? '♥' : '♡'}</Text>
      </Pressable>
    </View>
  );
}
export function Grid({ list }) {
  const w = Math.min(useWindowDimensions().width, 520);
  if (!list.length) return <Empty text="Nothing found. Try another search or category." />;
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>{list.map((p) => <ProductCard key={p.id} product={p} width={(w - 42) / 2} />)}</View>;
}
