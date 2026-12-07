// DetayEkrani.js — Seçilen kurun ayrıntısı.
// Kaydı global değişkenden değil, yalnızca route.params'tan alır.

import { View, Text, StyleSheet } from 'react-native';

export default function DetayEkrani({ route }) {
  // Liste ekranından gönderilen parametreler
  const { kod, kur, tarih } = route.params;

  return (
    <View style={stiller.kap}>
      <Text>Para birimi: {kod}</Text>
      <Text>1 GBP = {kur} {kod}</Text>
      <Text>Kur tarihi: {tarih}</Text>
    </View>
  );
}

const stiller = StyleSheet.create({
  kap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
});
