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

## Dil desteği (TR / EN)

Üst bardaki **TR / EN** düğmesi bütün arayüzü değiştirir; seçim tarayıcıda hatırlanır. Türkçe veriler `data/tr/` klasöründedir ve özgün İngilizce veriye dokunmaz:

- `data/tr/fields.json`: bilgi kutularındaki alanların Türkçesi (tarih, ırk, tür, sonuç, köken gibi yaklaşık 2.000 değer). `tools/build_tr_fields.py` ile `tools/tr_fields_*.json` sözlüklerinden üretilir.
- `data/tr/names.json`: savaş, kültür ve eser adlarının Türkçesi.
- `data/tr/quotes.json`: 50 sözün Türkçesi (özgün sırayla).
- `data/tr/text/<tür>.json`: madde metinlerinin Türkçesi, `lotr_page_id` anahtarıyla. Çevirisi olmayan maddede İngilizce asıl ve bir not gösterilir.

Çeviri durumu: arayüz, bilgi kutuları, adlar, sözler, 50 eserin tamamı ve 20 ırktan 11'i (Valar, Maiar, Yarı-Elfler, Büyücüler, Büyük Kartallar, Büyük Örümcekler, Ölümsüzler, Devler, Huornlar, Kurtadamlar, Yarı-orklar) çevrildi. Kalan 9 ırk ile karakter, savaş, yer ve kültür metinleri aşama aşama çevriliyor.

Soy ağacı, harita ve hükümdar listeleri bölümü şimdilik yalnızca Türkçedir.

## Kaynak ve lisans

Madde metinleri The One Wiki to Rule Them All (lotr.fandom.com) sitesinden alınmıştır ve CC BY-SA lisanslıdır. Sözler J.R.R. Tolkien'in *Yüzüklerin Efendisi* eserindendir. Soy ağacı ve zaman çizgisi verileri Silmarillion, Yüzüklerin Efendisi ekleri, Bitmemiş Öyküler ve Orta Dünya Tarihi esas alınarak derlenmiştir.

## Ana sayfadaki yüzük

Halkanın üstünde dönen yazı, Kara Lisan sözcükleriyle kurulmuş özgün bir cümledir (*ash nazg búbhosh burzum-ishi agh lugbúrz ghâsh-ishi*: “karanlıkta tek büyük yüzük, ateşte Kara Kule”). Tengwar harfleriyle yazılmıştır. Harfler Tengwar Annatar fontundan (Johan Winge, ticari olmayan kullanım için ücretsiz) `tools/ring_tengwar.py` ile SVG çizgilerine çevrilir; font sayfaya gömülmez. Çeviri kriskowal/tengwar ile genel kullanım kipinde yapıldı.

### Yüzükteki yazıyı değiştirmek

```bash
mkdir -p /tmp/tw && (cd /tmp/tw && npm pack tengwar && tar xzf tengwar-*.tgz)
pip install fonttools
# metni bir dosyaya yazın (tırnak sorunlarını önler), sonra:
python3 tools/ring_tengwar.py /tmp/tw/package/tengwar-annatar/tengwar-annatar.ttf --latin-file metin.txt
```

Hazır bir Tengwar Annatar tuş diziniz varsa `--keys-file dizi.txt` kullanın. Kısa metinler halkayı dolduracak kadar kendiliğinden tekrarlanır; harf boyu `--max-height` ile ayarlanır.
