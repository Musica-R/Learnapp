import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Linking, Pressable, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, Icon, Screen, box } from '../../components/ui';
import { C } from '../../constants/theme';

export default function Profile() {
  const [user, setUser] = useState({ name: '', phone: '', address: '' });
  const [saved, setSaved] = useState(false);
  const top = useSafeAreaInsets().top;

  useEffect(() => {
    AsyncStorage.getItem('profile').then((v) => v && setUser(JSON.parse(v))).catch(() => {});
  }, []);

  const edit = (key) => (value) => { setUser({ ...user, [key]: value }); setSaved(false); };
  const save = async () => { await AsyncStorage.setItem('profile', JSON.stringify(user)); setSaved(true); };
  const links = [
    ['My cart', 'bag', 'shopping_bag', () => router.push('/cart')],
    ['My wishlist', 'heart', 'favorite', () => router.push('/wishlist')],
    ['My orders', 'doc.text', 'receipt_long', () => router.push('/orders')],
    ['Help on WhatsApp', 'message', 'chat', () => Linking.openURL('https://wa.me/918610766168')],
  ];

  return (
    <View style={{ flex: 1, paddingTop: top, backgroundColor: C.bg }}>
      <Screen>
        <View style={{ backgroundColor: C.dark, borderRadius: 24, padding: 22, alignItems: 'center', gap: 6 }}>
          <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 30, fontWeight: '800' }}>{user.name.trim()[0]?.toUpperCase() || '🙂'}</Text>
          </View>
          <Text style={{ color: '#fff', fontSize: 20, fontWeight: '800' }}>{user.name || 'Welcome'}</Text>
          <Text style={{ color: C.peach }}>{user.phone || 'Add your details below'}</Text>
        </View>
        <View style={box}>
          <TextInput value={user.name} onChangeText={edit('name')} placeholder="Name" style={box} />
          <TextInput value={user.phone} onChangeText={edit('phone')} placeholder="Phone" keyboardType="phone-pad" style={box} />
          <TextInput value={user.address} onChangeText={edit('address')} placeholder="Delivery address" multiline style={box} />
          <Button title={saved ? 'Saved' : 'Save details'} onPress={save} />
        </View>
        {links.map(([label, ios, name, go]) => (
          <Pressable key={label} onPress={go} style={[box, { flexDirection: 'row', alignItems: 'center', gap: 12 }]}>
            <Icon ios={ios} name={name} color={C.brand} />
            <Text style={{ flex: 1, fontWeight: '700' }}>{label}</Text>
            <Text style={{ color: C.muted }}>›</Text>
          </Pressable>
        ))}
      </Screen>
    </View>
  );
}