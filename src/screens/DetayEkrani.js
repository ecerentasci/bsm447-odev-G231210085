// DetayEkrani.js — Seçilen kurun ayrıntısı.
// Kaydı global değişkenden değil, yalnızca route.params'tan alır.

import { useLayoutEffect } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useKayitlar } from '../context/KayitContext';

// Tabloda gösterilecek GBP miktarları
const MIKTARLAR = [1, 10, 100, 1000];

export default function DetayEkrani({ route, navigation }) {
  // Liste (ya da Kaydedilenler) ekranından gönderilen parametreler
  const { kod, kur, tarih, ad } = route.params;
  // Kaydetme işlemleri Context'ten gelir (kaydın kendisi yine route.params'tan)
  const { kaydet, cikar, kayitliMi } = useKayitlar();
  const kayitli = kayitliMi(kod);

  // Düğmeye basınca: kayıtlıysa çıkar, değilse kaydet
  function dugmeyeBasildi() {
    if (kayitli) {
      cikar(kod);
    } else {
      kaydet({ kod, ad, kur, tarih });
    }
  }

  // Üst başlıkta para biriminin kodunu gösteriyoruz.
  // useLayoutEffect: başlık ekran çizilmeden önce ayarlansın, "Detay" yazısı bir an görünmesin
  useLayoutEffect(() => {
    navigation.setOptions({ title: kod });
  }, [navigation, kod]);

  // Ters kur: 1 {kod} kaç GBP eder? (ör. 1 JPY = 0.0048 GBP)
  // Değer çok küçük olabildiği için burada 4 ondalık kullanıyoruz
  const tersKur = (1 / kur).toFixed(4);

  return (
    <ScrollView contentContainerStyle={stiller.kap}>
      <Text style={stiller.kod}>{kod}</Text>
      {/* Ad gelmediyse (adlar isteği başarısızsa) bu satır hiç görünmez */}
      {ad ? <Text style={stiller.ad}>{ad}</Text> : null}

      <Text style={stiller.bilgi}>Kur tarihi: {tarih}</Text>
      <Text style={stiller.bilgi}>1 {kod} = {tersKur} GBP</Text>

      {/* İki sütunlu tablo: solda GBP, sağda karşılığı */}
      <View style={stiller.tablo}>
        <View style={[stiller.tabloSatiri, stiller.tabloBaslik]}>
          <Text style={[stiller.hucre, stiller.kalin]}>GBP</Text>
          <Text style={[stiller.hucre, stiller.kalin, stiller.sagaYasli]}>{kod}</Text>
        </View>
        {MIKTARLAR.map((miktar) => (
          <View key={miktar} style={stiller.tabloSatiri}>
            <Text style={stiller.hucre}>{miktar} GBP</Text>
            <Text style={[stiller.hucre, stiller.sagaYasli]}>
              {(miktar * kur).toFixed(2)} {kod}
            </Text>
          </View>
        ))}
      </View>

      {/* Düğmenin yazısı ve rengi kaydın durumuna göre değişir */}
      <Pressable
        style={[stiller.dugme, kayitli && stiller.dugmeCikar]}
        onPress={dugmeyeBasildi}
      >
        <Text style={stiller.dugmeYazi}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const stiller = StyleSheet.create({
  kap: { padding: 20, gap: 8 },
  kod: { fontSize: 32, fontWeight: 'bold' },
  ad: { fontSize: 18, color: '#555' },
  bilgi: { fontSize: 14, color: '#555' },
  tablo: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
  },
  tabloSatiri: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tabloBaslik: { backgroundColor: '#f2f2f2' },
  hucre: { flex: 1, fontSize: 16 },
  sagaYasli: { textAlign: 'right' },
  kalin: { fontWeight: 'bold' },
  dugme: {
    marginTop: 20,
    backgroundColor: '#333',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  dugmeCikar: { backgroundColor: '#b00020' },
  dugmeYazi: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
