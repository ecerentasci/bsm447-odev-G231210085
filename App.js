// App.js — Uygulamanın giriş noktası ve navigasyon yapısı.
// Düzen: kök Stack -> "Sekmeler" (alt sekmeler: Kurlar, Kaydedilenler) + "Detay".
// Detay, Stack içinde olduğu için sekmelerin ÜSTÜNDE açılır.

import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import ListeEkrani from './src/screens/ListeEkrani';
import DetayEkrani from './src/screens/DetayEkrani';
import KaydedilenlerEkrani from './src/screens/KaydedilenlerEkrani';
import { KayitSaglayici, useKayitlar } from './src/context/KayitContext';
import { renkler } from './src/theme';

const Yigin = createNativeStackNavigator(); // Stack: ekranları üst üste açar
const Sekme = createBottomTabNavigator(); // Alt sekme çubuğu

// React Navigation'ın hazır koyu temasını kendi renklerimizle güncelliyoruz.
// Başlık çubuğu, sekme çubuğu ve rozet bu renkleri otomatik kullanır.
const navTemasi = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: renkler.ana, // aktif sekme ve geri oku
    background: renkler.arkaPlan,
    card: renkler.kart, // başlık ve sekme çubuğu zemini
    text: renkler.metin,
    border: renkler.kenar,
    notification: renkler.altin, // sekme rozeti rengi
  },
};

// Alt sekmeleri tanımlayan bileşen (Stack'in ilk ekranı olarak kullanılır)
function Sekmeler() {
  // Rozet için kayıt sayısı; Context değişince sekme çubuğu anında güncellenir
  const { kaydedilenler } = useKayitlar();

  return (
    <Sekme.Navigator
      screenOptions={({ route }) => ({
        // Her sekmeye kendi ikonunu veriyoruz
        tabBarIcon: ({ color, size }) => {
          const ikonAdi = route.name === 'Kurlar' ? 'cash-outline' : 'bookmark-outline';
          return <Ionicons name={ikonAdi} size={size} color={color} />;
        },
        tabBarInactiveTintColor: renkler.soluk,
        // Rozet altın zeminli, yazısı koyu: okunaklı olsun
        tabBarBadgeStyle: { color: renkler.arkaPlan, fontWeight: 'bold' },
      })}
    >
      <Sekme.Screen name="Kurlar" component={ListeEkrani} />
      <Sekme.Screen
        name="Kaydedilenler"
        component={KaydedilenlerEkrani}
        // Ek kural 10: kayıt sayısı rozeti; 0 iken undefined -> rozet görünmez
        options={{ tabBarBadge: kaydedilenler.length > 0 ? kaydedilenler.length : undefined }}
      />
    </Sekme.Navigator>
  );
}

export default function App() {
  return (
    // SafeAreaProvider: çentik/Dynamic Island ve alt çizgi ölçülerini ekranlara sağlar
    // KayitSaglayici: tüm ekranlar kaydedilenlere erişebilsin
    <SafeAreaProvider>
      <KayitSaglayici>
        <NavigationContainer theme={navTemasi}>
          <Yigin.Navigator>
            {/* Sekmelerin kendi başlığı olduğu için Stack başlığını gizliyoruz */}
            <Yigin.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
            <Yigin.Screen name="Detay" component={DetayEkrani} />
          </Yigin.Navigator>
          {/* Koyu zeminde durum çubuğu yazıları açık renk */}
          <StatusBar style="light" />
        </NavigationContainer>
      </KayitSaglayici>
    </SafeAreaProvider>
  );
}
