// ListeEkrani.js — Kurların listeleneceği ekran.
// Şimdilik yer tutucu: Detay'a örnek parametreyle geçişi deniyoruz.
// (Veri çekme 3. parçada eklenecek.)

import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListeEkrani({ navigation }) {
  return (
    <View style={stiller.kap}>
      <Text>Kur listesi burada olacak</Text>
      {/* Detay'a veriyi yalnızca route.params ile gönderiyoruz */}
      <Button
        title="Örnek: USD detayına git"
        onPress={() => navigation.navigate('Detay', { kod: 'USD', kur: 1.27 })}
      />
    </View>
  );
}

const stiller = StyleSheet.create({
  kap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});
