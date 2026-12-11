// App.js — Uygulamanın giriş noktası ve navigasyon yapısı.
// Düzen: kök Stack -> "Sekmeler" (alt sekmeler: Kurlar, Kaydedilenler) + "Detay".
// Detay, Stack içinde olduğu için sekmelerin ÜSTÜNDE açılır.

import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ListeEkrani from './src/screens/ListeEkrani';
import DetayEkrani from './src/screens/DetayEkrani';
import KaydedilenlerEkrani from './src/screens/KaydedilenlerEkrani';
import { KayitSaglayici } from './src/context/KayitContext';

const Yigin = createNativeStackNavigator(); // Stack: ekranları üst üste açar
const Sekme = createBottomTabNavigator(); // Alt sekme çubuğu

// Alt sekmeleri tanımlayan bileşen (Stack'in ilk ekranı olarak kullanılır)
function Sekmeler() {
  return (
    <Sekme.Navigator
      screenOptions={({ route }) => ({
        // Her sekmeye kendi ikonunu veriyoruz
        tabBarIcon: ({ color, size }) => {
          const ikonAdi = route.name === 'Kurlar' ? 'cash-outline' : 'bookmark-outline';
          return <Ionicons name={ikonAdi} size={size} color={color} />;
        },
      })}
    >
      <Sekme.Screen name="Kurlar" component={ListeEkrani} />
      <Sekme.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} />
    </Sekme.Navigator>
  );
}

export default function App() {
  return (
    // KayitSaglayici en dışta: tüm ekranlar kaydedilenlere erişebilsin
    <KayitSaglayici>
      <NavigationContainer>
        <Yigin.Navigator>
          {/* Sekmelerin kendi başlığı olduğu için Stack başlığını gizliyoruz */}
          <Yigin.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
          <Yigin.Screen name="Detay" component={DetayEkrani} />
        </Yigin.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </KayitSaglayici>
  );
}
