import { router } from 'expo-router';
import { useState } from 'react';
import { Linking, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, Empty, Screen, box } from '../../components/ui';
import { C } from '../../constants/theme';
import { orders } from '../../data/orders';
import { formatPrice } from '../../utils/formatPrice';

export default function Orders() {
  const [tab, setTab] = useState('Active');
  const top = useSafeAreaInsets().top;
  const list = orders.filter((o) => (o.status === 'Delivered') === (tab === 'Past'));

  return (
    <View style={{ flex: 1, paddingTop: top, backgroundColor: C.bg }}>
      <Screen>
        <Text style={{ fontSize: 26, fontWeight: '800' }}>My Orders</Text>
        <View style={{ flexDirection: 'row', backgroundColor: C.card, borderRadius: 24, padding: 4 }}>
          {['Active', 'Past'].map((t) => (
            <Text key={t} onPress={() => setTab(t)} style={{ flex: 1, textAlign: 'center', padding: 10, borderRadius: 20, overflow: 'hidden', fontWeight: '700', backgroundColor: tab === t ? C.brand : 'transparent', color: tab === t ? '#fff' : C.ink }}>{t}</Text>
          ))}
        </View>
        {!list.length && <Empty text="No orders here yet." />}
        {list.map((o) => (
          <View key={o.id} style={[box, { gap: 10 }]}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontWeight: '800' }}>{o.id}</Text>
              <Text style={{ color: C.brand, fontWeight: '700' }}>{o.status}</Text>
            </View>
            <Text>{o.items}</Text>
            <Text style={{ color: C.muted }}>{o.date} | {formatPrice(o.total)}</Text>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {['Placed', 'Cooking', 'On the way', 'Delivered'].map((s, i) => (
                <View key={s} style={{ flex: 1, gap: 4 }}>
                  <View style={{ height: 6, borderRadius: 3, backgroundColor: i <= (o.status === 'Delivered' ? 3 : 2) ? C.brand : C.peach }} />
                  <Text style={{ fontSize: 9, color: C.muted }}>{s}</Text>
                </View>
              ))}
            </View>
            <Button
              title={tab === 'Past' ? 'Order again' : 'Ask about this order'}
              onPress={() => (tab === 'Past' ? router.push('/menu') : Linking.openURL(`https://wa.me/918610766168?text=${encodeURIComponent(`Status of order ${o.id}?`)}`))}
            />
          </View>
        ))}
      </Screen>
    </View>
  );
}