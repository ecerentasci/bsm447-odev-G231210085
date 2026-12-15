// kurApi.js — API ile konuşan tüm fonksiyonlar burada.
// Adres tek bir sabitte duruyor; parametre değişirse (ör. base=TRY) sadece burası değişir.

export const KUR_ADRESI = 'https://api.frankfurter.dev/v1/latest?base=GBP';
// Para birimi adları (ör. USD -> United States Dollar) için ikinci adres
export const AD_ADRESI = 'https://api.frankfurter.dev/v1/currencies';

// GBP tabanlı güncel kurları internetten canlı çeker.
// Dönüş: { tarih: '2026-12-04', kurlar: [{ kod: 'USD', kur: 1.27 }, ...] }
export async function kurlariGetir() {
  // no-cache: telefon eski cevabı önbellekten vermesin, kurlar her seferinde canlı gelsin
  // (internet yoksa önbellekteki eski kur yerine hata ekranı görünür)
  const cevap = await fetch(KUR_ADRESI, { headers: { 'Cache-Control': 'no-cache' } });

  // Sunucu hata kodu döndürürse (404, 500 ...) bunu hata olarak fırlatıyoruz
  if (!cevap.ok) {
    throw new Error('Sunucu hatası: ' + cevap.status);
  }

  const veri = await cevap.json();

  // rates bir nesne -> Object.entries ile [kod, kur] çiftlerine, sonra nesne dizisine çeviriyoruz
  const kurlar = Object.entries(veri.rates).map(([kod, kur]) => ({ kod, kur }));

  return { tarih: veri.date, kurlar };
}

// Para birimlerinin adlarını canlı çeker.
// Dönüş: { USD: 'United States Dollar', EUR: 'Euro', ... }
export async function birimAdlariniGetir() {
  const cevap = await fetch(AD_ADRESI);
  if (!cevap.ok) {
    throw new Error('Sunucu hatası: ' + cevap.status);
  }
  return await cevap.json();
}
