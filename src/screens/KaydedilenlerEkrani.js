// KaydedilenlerEkrani.js — Kaydedilen kurların listesi.
// Şimdilik yer tutucu (8. parçada doldurulacak).

import { View, Text, StyleSheet } from 'react-native';

export default function KaydedilenlerEkrani() {
  return (
    <View style={stiller.kap}>
      <Text>Kaydedilenler burada olacak</Text>
    </View>
  );
}

const stiller = StyleSheet.create({
  kap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
