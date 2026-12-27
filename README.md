# Middle-earth Info — Orta Dünya Ansiklopedisi

Tolkien evreni için etkileşimli bir ansiklopedi: karakterler, ırklar, savaşlar, yerler, kültürler, eserler ve sözler. Bunlara ek olarak Valar, Maiar, Elf, İnsan ve Cüce hanedanlarını gösteren bir soy ağacı, Arda, Beleriand ve Orta Dünya haritalarıyla bir zaman çizgisi ve hükümdar listeleri var.

## Çalıştırma

Statik bir site; derleme adımı yok.

```bash
python3 -m http.server
# http://localhost:8000
```

`index.html` dosyasına çift tıklamak işe yaramaz, çünkü tarayıcılar `file://` üzerinden `data/*.json` dosyalarını yüklemez. Bunun yerine `python3 build.py` çalıştırın; bu komut her şeyi içine gömen tek dosyalık `dist/orta-dunya.html` sürümünü üretir.

## Vercel

Framework Preset: **Other**. Build Command ve Output Directory alanlarını boş bırakın.

## Dosyalar

- `index.html`, `style.css`, `app.js`: ansiklopedi
- `data/*.json`: [mudroljub/TolkienApi](https://github.com/mudroljub/TolkienApi) verisi
- `arda.js`, `arda.css`: soy ağacı, harita, zaman çizgisi ve hükümdar listeleri
- `arda-links.js`: soy ağacındaki kişileri ansiklopedi maddeleriyle eşler (`merge.py` üretir)
- `vendor-dagre.min.js`: ağaç yerleşimi için [dagre](https://github.com/dagrejs/dagre) (MIT)

## Kaynak ve lisans

Madde metinleri The One Wiki to Rule Them All (lotr.fandom.com) sitesinden alınmıştır ve CC BY-SA lisanslıdır. Sözler J.R.R. Tolkien'in *Yüzüklerin Efendisi* eserindendir. Soy ağacı ve zaman çizgisi verileri Silmarillion, Yüzüklerin Efendisi ekleri, Bitmemiş Öyküler ve Orta Dünya Tarihi esas alınarak derlenmiştir.
