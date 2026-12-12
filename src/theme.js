// theme.js — Uygulamanın renkleri ve boşlukları tek yerde.
// Koyu mor tema: bir rengi değiştirmek için sadece bu dosyayı düzenlemek yeterli.

export const renkler = {
  arkaPlan: '#14101F', // ekranların zemini (siyaha yakın mor)
  kart: '#1E1830', // satır kartları, tablo, kutular
  kartAcik: '#2A2140', // tablo başlığı gibi biraz daha açık alanlar
  kenar: '#2E2645', // çerçeve ve ayraç çizgileri
  ana: '#9D7BFF', // ana vurgu: düğmeler, aktif sekme
  altin: '#E3B95F', // çevrilmiş tutarlar ve £ işareti
  metin: '#EDE9F6', // ana yazı rengi
  ikincilMetin: '#A39DB8', // ad, tarih gibi alt bilgiler
  soluk: '#6E6787', // placeholder ve pasif sekme
  tehlike: '#F2777A', // "çıkar" düğmesi, hata mesajı
  beyaz: '#FFFFFF',
};

// Boşluklar 8'in katları: düzen tutarlı görünsün
export const bosluk = {
  kucuk: 8,
  orta: 16,
  buyuk: 24,
};

// Köşe yuvarlaklığı
export const kose = 12;
