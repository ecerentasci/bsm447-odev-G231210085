# Sterlin Çevir — BSM447 Dönem Ödevi

Sterlin (GBP) tabanlı güncel döviz kurlarını listeleyen, istenen miktarı tüm para birimlerine anında çeviren ve seçilen kurları kaydeden bir React Native (Expo) uygulaması.

## Öğrenci Bilgileri
- **Öğrenci no:** G231210085 (2. öğretim)

## Konu ve Varyant
- **Konu:** K29 · Döviz Çevirici · Frankfurter (ECB kurları)
- **Varyant:** d · Sterlin tabanlı
- **API:** `https://api.frankfurter.dev/v1/latest?base=GBP` (uygulama çalışırken canlı çekilir)
- Para birimi adları: `https://api.frankfurter.dev/v1/currencies` (canlı çekilir; başarısız olursa liste yalnızca kodla çalışır)

## Ek Kural
- **Ek kural 10 · Sekme rozeti:** Kaydedilenler sekmesinde kayıt sayısını gösteren rozet vardır. Kayıt eklenip çıkarılınca anında güncellenir, kayıt yokken (0) rozet görünmez.

## Kalıcı Veri Yöntemi
- **AsyncStorage** (`@react-native-async-storage/async-storage`)
- Kaydedilenler `src/context/KayitContext.js` içinde tutulur; her değişiklikte `AsyncStorage.setItem` ile JSON olarak yazılır, açılışta `AsyncStorage.getItem` ile geri yüklenir. Uygulama kapatılıp açıldığında kayıtlar ve rozet yerinde durur.

## Ekranlar ve Özellikler
| Ekran | Özellikler |
|---|---|
| **Kurlar (Liste)** | `fetch` + `useEffect` ile canlı veri, `Object.entries(rates)` ile `FlatList`, büyük/küçük harf duyarsız arama (kod ve ad), miktar kutusu (tüm satırlar anında, iki ondalık; virgül desteği), yükleniyor göstergesi, hata + "Tekrar dene" |
| **Detay** | Kayıt yalnızca `route.params` ile alınır; 1 / 10 / 100 / 1000 GBP karşılığı tablosu, kur tarihi, ters kur, "Kaydet / Kaydedilenlerden çıkar" düğmesi |
| **Kaydedilenler** | Kaydedilen kurlar (kod, ad, kur, tarih); dokununca aynı Detay ekranı açılır; boşken "Henüz kayıt yok" |

Navigasyon: kök **Stack** → **Sekmeler** (Bottom Tab: Kurlar, Kaydedilenler) + **Detay** (sekmelerin üstünde açılır).

## Ekran Görüntüleri
| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](docs/liste.png) | ![Detay](docs/detay.png) | ![Kaydedilenler](docs/kaydedilenler.png) |

## APK
- **İndir:** [SterlinCevir.apk](https://github.com/ecerentasci/bsm447-odev-G231210085/releases/latest/download/SterlinCevir.apk)
- `eas build -p android --profile preview` ile üretildi (`eas.json` → `preview` → `"buildType": "apk"`).
- Android emülatöründe (Pixel 8, Android 15) kurulup denendi: liste, arama, miktar, detay, kaydet/çıkar, rozet, kapatıp açınca kalıcılık, internet yokken hata + "Tekrar dene".

## Ekran Kaydı
- **İzle (50 sn):** [ekran_kaydi.mp4](https://github.com/ecerentasci/bsm447-odev-G231210085/releases/latest/download/ekran_kaydi.mp4)
- Akış: Liste → miktar 100 → arama → Detay → Kaydet → sekme rozetinin artışı → Kaydedilenler → aynı Detay ekranı

## Çalıştırma
```bash
npm install
npx expo start
```
- Telefondaki **Expo Go** ile QR kodu okutun (iPhone'da kamera uygulamasıyla).
- Telefon ve bilgisayar aynı ağda değilse: `npx expo start --tunnel`

## Proje Yapısı
```
App.js                              // NavigationContainer + Stack + Tabs (+ rozet)
src/screens/ListeEkrani.js          // kur listesi, arama, miktar kutusu
src/screens/DetayEkrani.js          // seçilen kurun ayrıntısı, kaydet/çıkar
src/screens/KaydedilenlerEkrani.js  // kaydedilen kurlar
src/context/KayitContext.js         // kaydedilenler state'i + AsyncStorage
src/api/kurApi.js                   // API adresleri ve fetch fonksiyonları
src/theme.js                        // renkler, boşluklar
```
