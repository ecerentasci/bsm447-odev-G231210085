// DetayEkrani.js — Seçilen kurun ayrıntısı.
// Kaydı global değişkenden değil, yalnızca route.params'tan alır.

import { useLayoutEffect } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useKayitlar } from '../context/KayitContext';
import { renkler, bosluk, kose } from '../theme';

// Tabloda gösterilecek GBP miktarları
const MIKTARLAR = [1, 10, 100, 1000];

export default function DetayEkrani({ route, navigation }) {
  // Liste (ya da Kaydedilenler) ekranından gönderilen parametreler
  const { kod, kur, tarih, ad } = route.params;
  // Kaydetme işlemleri Context'ten gelir (kaydın kendisi yine route.params'tan)
  const { kaydet, cikar, kayitliMi } = useKayitlar();
  const kayitli = kayitliMi(kod);
  // Alt güvenli alan: iPhone'un alt çizgisi düğmenin üstüne binmesin
  const kenarlar = useSafeAreaInsets();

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
    <ScrollView
      contentContainerStyle={[stiller.kap, { paddingBottom: bosluk.buyuk + kenarlar.bottom }]}
    >
      <Text style={stiller.kod}>{kod}</Text>
      {/* Ad gelmediyse (adlar isteği başarısızsa) bu satır hiç görünmez */}
      {ad ? <Text style={stiller.ad}>{ad}</Text> : null}

      {/* Kur tarihi ve ters kur küçük bir bilgi kartında */}
      <View style={stiller.bilgiKarti}>
        <Text style={stiller.bilgi}>Kur tarihi: {tarih}</Text>
        <Text style={stiller.bilgi}>1 {kod} = {tersKur} GBP</Text>
      </View>

      {/* İki sütunlu tablo: solda GBP, sağda karşılığı */}
      <View style={stiller.tablo}>
        <View style={[stiller.tabloSatiri, stiller.tabloBaslik]}>
          <Text style={[stiller.hucre, stiller.kalin]}>GBP</Text>
          <Text style={[stiller.hucre, stiller.kalin, stiller.sagaYasli]}>{kod}</Text>
        </View>
        {MIKTARLAR.map((miktar) => (
          <View key={miktar} style={stiller.tabloSatiri}>
            <Text style={stiller.hucre}>{miktar} GBP</Text>
            <Text style={[stiller.hucre, stiller.sagaYasli, stiller.tutar]}>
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
        <Text style={[stiller.dugmeYazi, kayitli && stiller.dugmeYaziCikar]}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const stiller = StyleSheet.create({
  kap: { padding: bosluk.buyuk, gap: bosluk.kucuk },
  kod: { fontSize: 36, fontWeight: 'bold', color: renkler.metin },
  ad: { fontSize: 18, color: renkler.ikincilMetin },
  bilgiKarti: {
    marginTop: bosluk.kucuk,
    padding: bosluk.orta,
    gap: 4,
    backgroundColor: renkler.kart,
    borderRadius: kose,
    borderWidth: 1,
    borderColor: renkler.kenar,
  },
  bilgi: { fontSize: 14, color: renkler.ikincilMetin },
  tablo: {
    marginTop: bosluk.orta,
    backgroundColor: renkler.kart,
    borderWidth: 1,
    borderColor: renkler.kenar,
    borderRadius: kose,
    overflow: 'hidden', // köşeler başlık satırında da yuvarlak kalsın
  },
  tabloSatiri: {
    flexDirection: 'row',
    paddingVertical: 14,
    paddingHorizontal: bosluk.orta,
    borderBottomWidth: 1,
    borderBottomColor: renkler.kenar,
  },
  tabloBaslik: { backgroundColor: renkler.kartAcik },
  hucre: { flex: 1, fontSize: 16, color: renkler.metin },
  sagaYasli: { textAlign: 'right' },
  kalin: { fontWeight: 'bold' },
  tutar: { color: renkler.altin, fontWeight: 'bold' },
  dugme: {
    marginTop: bosluk.buyuk,
    backgroundColor: renkler.ana,
    paddingVertical: bosluk.orta,
    borderRadius: kose,
    borderWidth: 1,
    borderColor: renkler.ana,
    alignItems: 'center',
  },
  // Kayıtlıyken düğme içi boş, kırmızı çerçeveli olur
  dugmeCikar: { backgroundColor: 'transparent', borderColor: renkler.tehlike },
  dugmeYazi: { color: renkler.beyaz, fontSize: 16, fontWeight: 'bold' },
  dugmeYaziCikar: { color: renkler.tehlike },
});
