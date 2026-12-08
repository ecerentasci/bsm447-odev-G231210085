// ListeEkrani.js — GBP tabanlı kurların listesi.
// Veri açılışta useEffect + fetch ile canlı çekilir, FlatList ile gösterilir.

import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  TextInput,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { kurlariGetir, birimAdlariniGetir } from '../api/kurApi';

export default function ListeEkrani({ navigation }) {
  const [kurlar, setKurlar] = useState([]); // [{ kod, kur }]
  const [adlar, setAdlar] = useState({}); // { USD: 'United States Dollar', ... }
  const [tarih, setTarih] = useState(''); // kurun tarihi (API'deki date)
  const [arama, setArama] = useState(''); // arama kutusundaki metin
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

    // Adlar ayrı istekte: başarısız olursa liste yalnızca kodla çalışmaya devam eder
    try {
      setAdlar(await birimAdlariniGetir());
    } catch (e) {
      setAdlar({});
    }
  }

  // Arama: hem aranan metin hem kod/ad küçük harfe çevrilir -> büyük/küçük harf duyarsız
  const aranan = arama.trim().toLowerCase();
  const suzulmusKurlar = kurlar.filter((item) => {
    const ad = adlar[item.kod] || '';
    return (
      item.kod.toLowerCase().includes(aranan) ||
      ad.toLowerCase().includes(aranan)
    );
  });

  // Boş bağımlılık dizisi: ekran ilk açıldığında bir kez çalışır
  useEffect(() => {
    veriyiYukle();
  }, []);

  // Tek bir satırın görünümü (ayrı fonksiyon: kolayca değiştirilebilsin)
  function satirCiz({ item }) {
    const ad = adlar[item.kod] || ''; // ad gelmediyse boş kalır
    return (
      <Pressable
        style={stiller.satir}
        onPress={() => navigation.navigate('Detay', { kod: item.kod, kur: item.kur, tarih, ad })}
      >
        <Text style={stiller.kod} numberOfLines={1}>
          {ad ? item.kod + ' · ' + ad : item.kod}
        </Text>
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
      <TextInput
        style={stiller.arama}
        placeholder="Kod ya da ad ara (ör. usd, euro)"
        value={arama}
        onChangeText={setArama}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <Text style={stiller.bilgi}>1 GBP · kur tarihi: {tarih}</Text>
      <FlatList
        data={suzulmusKurlar}
        keyExtractor={(item) => item.kod} // anahtar: para birimi kodu
        renderItem={satirCiz}
        // Arama sonucu boşsa liste boş kalmasın, mesaj göstersin
        ListEmptyComponent={<Text style={stiller.bos}>Sonuç bulunamadı</Text>}
      />
    </View>
  );
}

const stiller = StyleSheet.create({
  kap: { flex: 1 },
  orta: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  arama: {
    margin: 12,
    marginBottom: 0,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    fontSize: 16,
  },
  bilgi: { padding: 12, fontSize: 14, color: '#555' },
  bos: { textAlign: 'center', marginTop: 32, color: '#888', fontSize: 16 },
  satir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  kod: { flex: 1, fontSize: 16, fontWeight: 'bold', marginRight: 8 },
  kur: { fontSize: 16 },
  hataYazi: { color: '#b00020', textAlign: 'center' },
  dugme: { backgroundColor: '#333', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  dugmeYazi: { color: '#fff', fontWeight: 'bold' },
});
