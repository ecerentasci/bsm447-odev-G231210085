// kurApi.js — API ile konuşan tüm fonksiyonlar burada.
// Adres tek bir sabitte duruyor; parametre değişirse (ör. base=TRY) sadece burası değişir.

export const KUR_ADRESI = 'https://api.frankfurter.dev/v1/latest?base=GBP';

// GBP tabanlı güncel kurları internetten canlı çeker.
// Dönüş: { tarih: '2026-12-04', kurlar: [{ kod: 'USD', kur: 1.27 }, ...] }
export async function kurlariGetir() {
  const cevap = await fetch(KUR_ADRESI);

  // Sunucu hata kodu döndürürse (404, 500 ...) bunu hata olarak fırlatıyoruz
  if (!cevap.ok) {
    throw new Error('Sunucu hatası: ' + cevap.status);
  }

  const veri = await cevap.json();

  // rates bir nesne -> Object.entries ile [kod, kur] çiftlerine, sonra nesne dizisine çeviriyoruz
  const kurlar = Object.entries(veri.rates).map(([kod, kur]) => ({ kod, kur }));

  return { tarih: veri.date, kurlar };
}
