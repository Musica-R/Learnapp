import { useState } from 'react';
import { Image, ImageBackground, Pressable, ScrollView, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Grid, Icon, ProductCard, Screen } from '../../components/ui';
import { C, shadow } from '../../constants/theme';
import { categories, products } from '../../data/products';
import { useCart } from '../../context/CartContext';

export default function Home() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');
  const { count } = useCart();
  const top = useSafeAreaInsets().top;
  const w = Math.min(useWindowDimensions().width, 520) - 32;
  const k = w / 506; // mockup pixels to screen
  const list = products.filter((p) => (cat === 'all' || p.category === cat) && p.name.toLowerCase().includes(query.trim().toLowerCase()));
  const square = (label, ios, name, to, badge) => (
    <Pressable accessibilityLabel={label} onPress={() => router.push(to)} style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: C.card, alignItems: 'center', justifyContent: 'center', ...shadow }}>
      <Icon ios={ios} name={name} />
      {!!badge && <Text style={{ position: 'absolute', top: 2, right: 2, minWidth: 16, textAlign: 'center', borderRadius: 8, overflow: 'hidden', backgroundColor: C.brand, color: '#fff', fontSize: 10, fontWeight: '800' }}>{badge}</Text>}
    </Pressable>
  );
  const pill = (to, light) => (
    <Pressable onPress={() => router.push(to)} style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8 * k, paddingHorizontal: 14 * k, borderRadius: 30, backgroundColor: light ? '#fff' : C.brand }}>
      <Text style={{ color: light ? C.dark : '#fff', fontWeight: '700', fontSize: 14 * k }}>Order Now</Text>
      <Icon ios="arrow.right" name="arrow_forward" size={16 * k} color={light ? C.brand : '#fff'} />
    </Pressable>
  );
  return (
    <View style={{ flex: 1, paddingTop: top, backgroundColor: C.bg }}>
      <Screen>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          {square('Menu', 'line.3.horizontal', 'menu', '/menu')}
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 12, color: C.ink }}>Hi, Chicken Lover! 👋</Text>
            <Text style={{ fontSize: 18 * Math.min(1, w / 350), fontWeight: '800', color: C.ink }}>{'Crispy. Juicy.\nAlways Delicious.'}</Text>
          </View>
          {square('Wishlist', 'heart', 'favorite', '/wishlist')}
          {square('Cart', 'bag', 'shopping_bag', '/cart', count)}
        </View>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, height: 44, borderRadius: 22, backgroundColor: C.card, ...shadow }}>
            <Icon ios="magnifyingglass" name="search" />
            <TextInput value={query} onChangeText={setQuery} placeholder="Search for your favorite chicken..." placeholderTextColor={C.muted} style={{ flex: 1, fontSize: 12, color: C.ink }} />
          </View>
          {square('Filters', 'slider.horizontal.3', 'tune', '/menu')}
        </View>
        <ImageBackground source={require('../../../assets/food/hero.jpg')} style={{ width: w, height: 294 * k, padding: 22 * k, gap: 10 * k }} imageStyle={{ borderRadius: 20 }}>
          <Text style={{ alignSelf: 'flex-start', backgroundColor: C.dark, color: '#fff', fontSize: 11 * k, fontWeight: '800', padding: 5 * k, borderRadius: 10, overflow: 'hidden' }}>HOT & CRISPY</Text>
          <Text allowFontScaling={false} style={{ color: '#fff', fontSize: 31 * k, lineHeight: 34 * k, fontWeight: '800' }}>{'Crave the\nCrispy\nPerfection!'}</Text>
          <Text allowFontScaling={false} style={{ color: '#fff', fontSize: 13 * k }}>{'Hand-breaded. Freshly\ncooked. Every time.'}</Text>
          {pill('/menu')}
        </ImageBackground>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 15 * k }}>
          {categories.map(([id, name, image]) => (
            <Pressable key={id} onPress={() => setCat(id)} style={{ alignItems: 'center', gap: 6 }}>
              <Image source={image} style={{ width: 74 * k, height: 74 * k, borderRadius: 37 * k, borderWidth: 2, borderColor: cat === id ? C.brand : 'transparent' }} />
              <Text style={{ fontSize: 10, fontWeight: '600', color: C.ink }}>{name}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 16, fontWeight: '800', color: C.ink }}>Popular Combos</Text>
          <Pressable onPress={() => router.push('/menu')}><Text style={{ fontSize: 12, color: C.ink }}>View All <Text style={{ color: C.brand }}>→</Text></Text></Pressable>
        </View>
        {query || cat !== 'all' ? <Grid list={list} /> : (
          <View style={{ flexDirection: 'row', gap: 13 * k }}>{products.slice(0, 3).map((p) => <ProductCard key={p.id} product={p} width={(w - 26 * k) / 3} />)}</View>
        )}
        <ImageBackground source={require('../../../assets/food/deal.jpg')} style={{ width: w, height: 160 * k, padding: 18 * k, gap: 3 * k }} imageStyle={{ borderRadius: 18 }}>
          <Text allowFontScaling={false} style={{ color: C.dark, fontSize: 14 * k, fontWeight: '600' }}>Spicy Deals 🔥</Text>
          <Text allowFontScaling={false} style={{ color: '#4A0D06', fontSize: 23 * k, fontWeight: '800' }}>Up to 30% OFF</Text>
          <Text allowFontScaling={false} style={{ color: C.ink, fontSize: 13 * k }}>On selected combos</Text>
          {pill('/offers', true)}
        </ImageBackground>
      </Screen>
    </View>
  );
}
