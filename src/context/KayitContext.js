// KayitContext.js — Kaydedilen kurların ortak state'i.
// Detay ekranı, Kaydedilenler ekranı ve sekme rozeti aynı veriyi buradan okur.
// Veri AsyncStorage'a yazıldığı için uygulama kapatılıp açılınca kayıtlar yerinde durur.

import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// AsyncStorage'da kullandığımız anahtar
const DEPO_ANAHTARI = 'kaydedilenler';

const KayitContext = createContext(null);

export function KayitSaglayici({ children }) {
  const [kaydedilenler, setKaydedilenler] = useState([]); // [{ kod, ad, kur, tarih }]
  // Eski kayıtlar okunmadan boş dizi depoya yazılıp kayıtları silmesin diye
  const [yuklendi, setYuklendi] = useState(false);

  // Açılışta: kayıtlı veriyi AsyncStorage'dan geri yükle
  useEffect(() => {
    async function yukle() {
      try {
        const metin = await AsyncStorage.getItem(DEPO_ANAHTARI);
        if (metin) {
          setKaydedilenler(JSON.parse(metin));
        }
      } catch (e) {
        // Okuma başarısız olursa boş listeyle devam edilir, uygulama çökmez
      } finally {
        setYuklendi(true);
      }
    }
    yukle();
  }, []);

  // Her değişiklikte: listeyi metne çevirip AsyncStorage'a yaz
  useEffect(() => {
    if (!yuklendi) return;
    AsyncStorage.setItem(DEPO_ANAHTARI, JSON.stringify(kaydedilenler)).catch(() => {});
  }, [kaydedilenler, yuklendi]);

  // Bu kod kayıtlı mı?
  function kayitliMi(kod) {
    return kaydedilenler.some((kayit) => kayit.kod === kod);
  }

  // Yeni kayıt ekle (aynı kod iki kez eklenmez)
  function kaydet(kayit) {
    if (kayitliMi(kayit.kod)) return;
    setKaydedilenler((onceki) => [...onceki, kayit]);
  }

  // Kodu verilen kaydı çıkar
  function cikar(kod) {
    setKaydedilenler((onceki) => onceki.filter((kayit) => kayit.kod !== kod));
  }

  return (
    <KayitContext.Provider value={{ kaydedilenler, kaydet, cikar, kayitliMi }}>
      {children}
    </KayitContext.Provider>
  );
}

// Ekranlarda kısaca: const { kaydet, cikar } = useKayitlar();
export function useKayitlar() {
  return useContext(KayitContext);
}
