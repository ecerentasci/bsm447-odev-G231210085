// KaydedilenlerEkrani.js — Kaydedilen kurların listesi.
// Veri KayitContext'ten gelir (AsyncStorage ile kalıcı).
// Bir kayda dokununca AYNI Detay ekranı, o kayıt route.params ile gönderilerek açılır.

import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useKayitlar } from '../context/KayitContext';
import { renkler, bosluk, kose } from '../theme';

export default function KaydedilenlerEkrani({ navigation }) {
  const { kaydedilenler } = useKayitlar();

  // Tek bir kayıt satırı (ayrı fonksiyon: kolayca değiştirilebilsin)
  function satirCiz({ item }) {
    return (
      <Pressable
        style={({ pressed }) => [stiller.satir, pressed && stiller.basili]}
        // Kaydın tamamını parametre olarak Detay'a gönderiyoruz
        onPress={() => navigation.navigate('Detay', item)}
      >
        <View style={stiller.sol}>
          <Text style={stiller.kod}>{item.kod}</Text>
          {/* Ad yoksa (adlar isteği başarısız olduysa) bu satır görünmez */}
          {item.ad ? (
            <Text style={stiller.ad} numberOfLines={1}>{item.ad}</Text>
          ) : null}
        </View>
        <View style={stiller.sag}>
          <Text style={stiller.kur}>1 GBP = {item.kur}</Text>
          <Text style={stiller.tarih}>{item.tarih}</Text>
        </View>
      </Pressable>
    );
  }

  // Hiç kayıt yoksa ortada ikon + mesaj
  if (kaydedilenler.length === 0) {
    return (
      <View style={stiller.bos}>
        <Ionicons name="bookmark-outline" size={56} color={renkler.soluk} />
        <Text style={stiller.bosYazi}>Henüz kayıt yok</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={kaydedilenler}
      keyExtractor={(item) => item.kod} // anahtar: para birimi kodu
      renderItem={satirCiz}
      style={stiller.kap}
      contentContainerStyle={stiller.liste}
    />
  );
}

const stiller = StyleSheet.create({
  kap: { flex: 1, backgroundColor: renkler.arkaPlan },
  liste: { padding: bosluk.orta },
  // Her kayıt yuvarlak köşeli bir kart
  satir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: bosluk.orta,
    marginBottom: bosluk.kucuk,
    backgroundColor: renkler.kart,
    borderWidth: 1,
    borderColor: renkler.kenar,
    borderRadius: kose,
  },
  basili: { opacity: 0.7 },
  sol: { flex: 1, marginRight: bosluk.kucuk },
  sag: { alignItems: 'flex-end' },
  kod: { fontSize: 17, fontWeight: 'bold', color: renkler.metin },
  ad: { marginTop: 2, fontSize: 13, color: renkler.ikincilMetin },
  kur: { fontSize: 15, fontWeight: 'bold', color: renkler.altin },
  tarih: { marginTop: 2, fontSize: 12, color: renkler.soluk },
  bos: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: renkler.arkaPlan,
  },
  bosYazi: { fontSize: 16, color: renkler.ikincilMetin },
});
