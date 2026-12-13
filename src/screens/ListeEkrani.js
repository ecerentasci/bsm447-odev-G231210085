// ListeEkrani.js — GBP tabanlı kurların listesi.
// Veri açılışta useEffect + fetch ile canlı çekilir, FlatList ile gösterilir.

import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  TextInput,
  Keyboard,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { kurlariGetir, birimAdlariniGetir } from '../api/kurApi';
import { renkler, bosluk, kose } from '../theme';

export default function ListeEkrani({ navigation }) {
  const [kurlar, setKurlar] = useState([]); // [{ kod, kur }]
  const [adlar, setAdlar] = useState({}); // { USD: 'United States Dollar', ... }
  const [tarih, setTarih] = useState(''); // kurun tarihi (API'deki date)
  const [arama, setArama] = useState(''); // arama kutusundaki metin
  const [miktarYazi, setMiktarYazi] = useState('1'); // miktar kutusundaki metin (varsayılan 1)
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

  // Miktar: Türkçe klavyedeki virgülü noktaya çeviriyoruz ("2,5" -> 2.5)
  const miktarMetni = miktarYazi.trim().replace(',', '.');
  const miktar = Number(miktarMetni);
  // Boş, sayı değil ya da negatifse geçersiz sayılır; satırlarda "—" görünür
  const miktarGecerli = miktarMetni !== '' && !isNaN(miktar) && miktar >= 0;

  // Boş bağımlılık dizisi: ekran ilk açıldığında bir kez çalışır
  useEffect(() => {
    veriyiYukle();
  }, []);

  // Tek bir satırın görünümü (ayrı fonksiyon: kolayca değiştirilebilsin)
  function satirCiz({ item }) {
    const ad = adlar[item.kod] || ''; // ad gelmediyse boş kalır
    // Miktar × kur, iki ondalık basamak; miktar geçersizse "—"
    const karsilik = miktarGecerli ? (miktar * item.kur).toFixed(2) : '—';
    return (
      <Pressable
        // pressed: dokunurken kart hafifçe soluklaşır
        style={({ pressed }) => [stiller.satir, pressed && stiller.basili]}
        onPress={() => {
          Keyboard.dismiss(); // iPhone'da decimal-pad klavyesinin "Bitti" tuşu yok; elle kapatıyoruz
          navigation.navigate('Detay', { kod: item.kod, kur: item.kur, tarih, ad });
        }}
      >
        <View style={stiller.sol}>
          <Text style={stiller.kod}>{item.kod}</Text>
          {/* Ad yoksa bu satır hiç görünmez */}
          {ad ? (
            <Text style={stiller.ad} numberOfLines={1}>{ad}</Text>
          ) : null}
        </View>
        <View style={stiller.sag}>
          <Text style={stiller.karsilik}>{karsilik}</Text>
          <Text style={stiller.kur}>kur: {item.kur}</Text>
        </View>
      </Pressable>
    );
  }

  // Yüklenirken dönen gösterge
  if (yukleniyor) {
    return (
      <View style={stiller.orta}>
        <ActivityIndicator size="large" color={renkler.ana} />
        <Text style={stiller.ikincil}>Kurlar yükleniyor...</Text>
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
        style={stiller.kutu}
        placeholder="Kod ya da ad ara (ör. usd, euro)"
        placeholderTextColor={renkler.soluk}
        value={arama}
        onChangeText={setArama}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {/* Miktar kutusu: yazılan değer tüm satırlarda anında çevrilir */}
      <View style={stiller.miktarSatiri}>
        <Text style={stiller.sterlin}>£</Text>
        <TextInput
          style={[stiller.kutu, stiller.miktar]}
          value={miktarYazi}
          onChangeText={setMiktarYazi}
          keyboardType="decimal-pad"
          placeholder="Miktar"
          placeholderTextColor={renkler.soluk}
        />
        <Text style={stiller.miktarBirim}>GBP</Text>
      </View>
      <Text style={stiller.bilgi}>Kur tarihi: {tarih}</Text>
      <FlatList
        data={suzulmusKurlar}
        keyExtractor={(item) => item.kod} // anahtar: para birimi kodu
        renderItem={satirCiz}
        contentContainerStyle={stiller.liste}
        keyboardShouldPersistTaps="handled" // klavye açıkken de satıra dokunulabilsin
        keyboardDismissMode="on-drag" // liste kaydırılınca klavye kapansın
        // Arama sonucu boşsa liste boş kalmasın, mesaj göstersin
        ListEmptyComponent={<Text style={stiller.bos}>Sonuç bulunamadı</Text>}
      />
    </View>
  );
}

const stiller = StyleSheet.create({
  kap: { flex: 1, backgroundColor: renkler.arkaPlan },
  orta: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: bosluk.orta,
    padding: bosluk.buyuk,
    backgroundColor: renkler.arkaPlan,
  },
  ikincil: { color: renkler.ikincilMetin },
  // Arama ve miktar kutularının ortak görünümü
  kutu: {
    marginHorizontal: bosluk.orta,
    marginTop: bosluk.orta,
    paddingHorizontal: bosluk.orta,
    paddingVertical: 12,
    backgroundColor: renkler.kart,
    borderWidth: 1,
    borderColor: renkler.kenar,
    borderRadius: kose,
    color: renkler.metin,
    fontSize: 16,
  },
  miktarSatiri: { flexDirection: 'row', alignItems: 'center', marginTop: bosluk.orta },
  sterlin: { marginLeft: bosluk.orta, fontSize: 24, fontWeight: 'bold', color: renkler.altin },
  miktar: { flex: 1, marginTop: 0, marginHorizontal: bosluk.kucuk },
  miktarBirim: { marginRight: bosluk.orta, fontSize: 16, fontWeight: 'bold', color: renkler.ikincilMetin },
  bilgi: {
    marginHorizontal: bosluk.orta,
    marginVertical: 12,
    fontSize: 13,
    color: renkler.ikincilMetin,
  },
  liste: { paddingHorizontal: bosluk.orta, paddingBottom: bosluk.orta },
  bos: { textAlign: 'center', marginTop: 32, color: renkler.ikincilMetin, fontSize: 16 },
  // Her satır yuvarlak köşeli bir kart
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  kod: { fontSize: 17, fontWeight: 'bold', color: renkler.metin },
  ad: { marginTop: 2, fontSize: 13, color: renkler.ikincilMetin },
  sag: { alignItems: 'flex-end' },
  karsilik: { fontSize: 17, fontWeight: 'bold', color: renkler.altin },
  kur: { marginTop: 2, fontSize: 12, color: renkler.soluk },
  hataYazi: { color: renkler.tehlike, textAlign: 'center', fontSize: 16 },
  dugme: {
    backgroundColor: renkler.ana,
    paddingVertical: 12,
    paddingHorizontal: bosluk.buyuk,
    borderRadius: kose,
  },
  dugmeYazi: { color: renkler.beyaz, fontWeight: 'bold', fontSize: 16 },
});
