import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { Icon } from '../../components/ui';
import { C } from '../../constants/theme';

const tabs = [['index', 'Home', 'house.fill', 'home'], ['menu', 'Menu', 'square.grid.2x2', 'grid_view'], ['orders', 'Orders', 'doc.text', 'receipt_long'], ['offers', 'Offers', 'tag', 'sell'], ['profile', 'Profile', 'person', 'person']];
export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: C.brand, tabBarInactiveTintColor: C.muted, headerStyle: { backgroundColor: C.bg }, tabBarStyle: { backgroundColor: C.card, borderTopLeftRadius: 28, borderTopRightRadius: 28, overflow: 'visible' } }}>
      {tabs.map(([name, title, ios, other]) => (
        <Tabs.Screen key={name} name={name} options={{
          title, headerShown: false,
          tabBarIcon: ({ color }) => name === 'orders'
            ? <View style={{ width: 54, height: 54, borderRadius: 27, marginTop: -26, backgroundColor: C.brand, alignItems: 'center', justifyContent: 'center' }}><Icon ios={ios} name={other} color="#fff" size={26} /></View>
            : <Icon ios={ios} name={other} color={color} size={24} />,
        }} />
      ))}
    </Tabs>
  );
}
