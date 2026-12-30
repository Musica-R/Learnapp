import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Grid, Icon, Screen } from '../../components/ui';
import { C, shadow } from '../../constants/theme';
import { useCart } from '../../context/CartContext';
import { categories, products } from '../../data/products';

export default function Menu() {
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [low, setLow] = useState(false);
  const { count } = useCart();
  const top = useSafeAreaInsets().top;
  const list = products.filter((p) => (cat === 'all' || p.category === cat) && p.name.toLowerCase().includes(query.trim().toLowerCase()));
  if (low) list.sort((a, b) => a.price - b.price);

  return (
    <View style={{ flex: 1, paddingTop: top, backgroundColor: C.bg }}>
      <Screen>
        <View style={{ backgroundColor: C.dark, borderRadius: 24, padding: 18, gap: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: '#fff', fontSize: 26, fontWeight: '800' }}>Our Menu</Text>
              <Text style={{ color: C.peach }}>Fried, curry, Japanese and more</Text>
            </View>
            <Pressable accessibilityLabel="Cart" onPress={() => router.push('/cart')} style={{ flexDirection: 'row', gap: 6, backgroundColor: '#fff', borderRadius: 20, padding: 10 }}>
              <Icon ios="bag" name="shopping_bag" />
              <Text style={{ fontWeight: '800' }}>{count}</Text>
            </Pressable>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#fff', borderRadius: 22, paddingHorizontal: 14, height: 44 }}>
            <Icon ios="magnifyingglass" name="search" />
            <TextInput value={query} onChangeText={setQuery} placeholder="Search dishes" placeholderTextColor={C.muted} style={{ flex: 1, color: C.ink }} />
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
          {categories.map(([id, name, image]) => (
            <Pressable key={id} onPress={() => setCat(id)} style={{ alignItems: 'center', gap: 6, padding: 8, width: 82, borderRadius: 40, backgroundColor: cat === id ? C.brand : C.card, ...shadow }}>
              <Image source={image} style={{ width: 62, height: 62, borderRadius: 31 }} />
              <Text style={{ fontSize: 11, fontWeight: '700', color: cat === id ? '#fff' : C.ink }}>{name}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ fontWeight: '800' }}>{list.length} dishes</Text>
          <Text onPress={() => setLow(!low)} style={{ color: C.brand, fontWeight: '700' }}>{low ? 'Sorted: low price' : 'Sort by price'}</Text>
        </View>
        <Grid list={list} />
      </Screen>
    </View>
  );
}