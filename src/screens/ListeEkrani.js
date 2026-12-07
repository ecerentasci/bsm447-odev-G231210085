// ListeEkrani.js — GBP tabanlı kurların listesi.
// Veri açılışta useEffect + fetch ile canlı çekilir, FlatList ile gösterilir.

import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { kurlariGetir } from '../api/kurApi';

export default function ListeEkrani({ navigation }) {
  const [kurlar, setKurlar] = useState([]); // [{ kod, kur }]
  const [tarih, setTarih] = useState(''); // kurun tarihi (API'deki date)
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  // Veriyi çeken fonksiyon; "Tekrar dene" düğmesi de bunu çağırır
  async function veriyiYukle() {
    setYukleniyor(true);
    setHata(null);
    try {
      const sonuc = await kurlariGetir();
      setKurlar(sonuc.kurlar);
      setTarih(sonuc.tarih);
    } catch (e) {
      // İnternet yoksa ya da sunucu hata verirse uygulama çökmesin, mesaj gösterelim
      setHata('Kurlar alınamadı. İnternet bağlantınızı kontrol edin.');
    } finally {
      setYukleniyor(false);
    }
  }

  // Boş bağımlılık dizisi: ekran ilk açıldığında bir kez çalışır
  useEffect(() => {
    veriyiYukle();
  }, []);

  // Tek bir satırın görünümü (ayrı fonksiyon: kolayca değiştirilebilsin)
  function satirCiz({ item }) {
    return (
      <Pressable
        style={stiller.satir}
        onPress={() => navigation.navigate('Detay', { kod: item.kod, kur: item.kur, tarih })}
      >
        <Text style={stiller.kod}>{item.kod}</Text>
        <Text style={stiller.kur}>{item.kur}</Text>
      </Pressable>
    );
  }

  // Yüklenirken dönen gösterge
  if (yukleniyor) {
    return (
      <View style={stiller.orta}>
        <ActivityIndicator size="large" />
        <Text>Kurlar yükleniyor...</Text>
      </View>
    );
  }

  // Hata durumunda mesaj + tekrar dene
  if (hata) {
    return (
      <View style={stiller.orta}>
        <Text style={stiller.hataYazi}>{hata}</Text>
        <Pressable style={stiller.dugme} onPress={veriyiYukle}>
          <Text style={stiller.dugmeYazi}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={stiller.kap}>
      <Text style={stiller.bilgi}>1 GBP · kur tarihi: {tarih}</Text>
      <FlatList
        data={kurlar}
        keyExtractor={(item) => item.kod} // anahtar: para birimi kodu
        renderItem={satirCiz}
      />
    </View>
  );
}

const stiller = StyleSheet.create({
  kap: { flex: 1 },
  orta: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  bilgi: { padding: 12, fontSize: 14, color: '#555' },
  satir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  kod: { fontSize: 16, fontWeight: 'bold' },
  kur: { fontSize: 16 },
  hataYazi: { color: '#b00020', textAlign: 'center' },
  dugme: { backgroundColor: '#333', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  dugmeYazi: { color: '#fff', fontWeight: 'bold' },
});
