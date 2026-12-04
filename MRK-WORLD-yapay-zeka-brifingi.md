# MRK WORLD — Başka Bir Yapay Zekaya Devir Brifingi

> Bu metni olduğu gibi yapay zekaya yapıştır, ardından `MRK-WORLD-main-fixed.zip` dosyasını (veya GitHub deposunu) ver.

---

## 0) Yapıştırılacak giriş komutu

Sen deneyimli bir oyun geliştiricisi ve kod inceleyicisisin. Aşağıda **MRK WORLD** adlı, mobil tarayıcıyı hedefleyen tek oyunculu 3D açık dünya oyunu prototipini anlatıyorum. Önce projeyi baştan sona oku, sonra "Öncelikli görevler" bölümündeki işleri **küçük, ayrı adımlarla** yap. Projeyi sıfırdan yazma; mevcut yapıyı koru, düzeltmeleri ve eklemeleri üstüne inşa et. Arayüz metinleri **Türkçe** kalacak. Her adımın sonunda neyi değiştirdiğini, hangi testi çalıştırdığını ve neyi **test edemediğini** dürüstçe yaz.

---

## 1) Proje özeti

- **Ad:** MRK WORLD (MERIK0 STUDIOS), sürüm 0.1.0, erken prototip
- **Tür:** Tek oyunculu, üçüncü şahıs, açık dünya (yürüyüş + araç sürme)
- **Hedef platform:** Android telefon tarayıcısı, ileride Capacitor ile APK
- **Teknoloji:** HTML + CSS + JavaScript ES modülleri, Three.js 0.160.0 (CDN'den), GLB modeller (Kenney, CC0)
- **Depo:** https://github.com/merik0/MRK-WORLD
- **Dosyalar:** `index.html` (arayüz), `styles.css`, `game.js` (tüm oyun mantığı), `assets/models/` (4 GLB), `tests/mobile-smoke.mjs` (Playwright duman testi), `.github/workflows/` (smoke test + Android debug APK), `AI_WORKFLOW.md` (çoklu yapay zeka kuralları)

### Şu an oyunda olanlar
- Ana menü, garaj, karakter, ayarlar panelleri (garaj/karakter/kalite ayarları henüz yer tutucu)
- 190×190 birimlik şehir: 11×11 yol ızgarası, 25 bina yeri, ağaç ve lambalar
- Yürüme (dokunmatik joystick / WASD / ok tuşları), araca binme-inme, araç sürme
- Yayalar (binaların etrafında daireler çizer), basit trafik, yoğunluk kaydırıcıları
- Tek görev: turuncu halkaya ulaş, ₺250 kazan (localStorage'a kaydedilir)
- Şehir haritası (canvas)

---

## 2) Bu oturumda yapılan düzeltmeler (zip'te mevcut)

Aşağıdakiler kodu okuyarak bulundu, düzeltildi ve sahte (stub) Three.js ile Chromium'da otomatik test edildi (22/22 kontrol geçti):

1. **Araç ileri gidince kameraya doğru gidiyordu.** Kamera artık aracın yönünün arkasında takip ediyor; W ileri, joystick sağ = sağa dönüş.
2. **Geri viteste direksiyon ters değildi** (hız mutlak değerle kullanılıyordu); artık işaretli hızla çalışıyor.
3. **Yürümede çapraz hareket hatası:** `dx` bölündükten sonra `dz` için değiştirilmiş `dx` kullanılıyordu; çapraz yön yanlış ve hızlıydı.
4. **Yayalar yan yan yürüyordu** (yön açısı 90° kaymıştı).
5. **X ekseninde giden trafik arabaları geri geri gidiyordu**, ayrıca tüm arabalar yolun tam ortasını kullanıyordu. Artık araç baktığı yöne gidiyor ve sağ şerit kuralı uygulanıyor.
6. **Haritadaki yollar gerçek dünyayla uyuşmuyordu** (haritada 105 px aralık, dünyada 17 birim). Harita artık gerçek yol ve bina yerleşimini çiziyor.
7. **Ev modeli (`house-a.glb`) sadece yüksekliğe göre ölçekleniyordu** → 14–30 birim genişliğe çıkıp yolları kaplıyordu. Ölçek artık 10 birimlik zemin alanıyla sınırlı. *(GLB sınır kutularından hesaplandı, ekranda görülmedi.)*
8. **Yoğunluk kaydırıcıları her hareketlerinde tüm yaya/araç mesh ve materyallerini yeniden üretiyordu** (GPU belleği sızıntısı, telefonda takılma). Artık bir kez üretilip `visible` ile açılıp kapanıyor.
9. **Oyuncu ve araç şehrin dışına çıkıp boşluğa düşebiliyordu.** Sınır ±90.
10. **Modeller GitHub raw adresinden yükleniyordu** (çevrimdışı, fork veya APK'de çalışmaz). Artık `./assets/models/` göreli yolu.
11. **localStorage hata verirse (gizli mod vb.) oyun çöküyordu**, artık güvenli sarmalayıcı var. WebGL başlatılamazsa kullanıcıya mesaj gösteriliyor.
12. Ana menüye dönünce menünün karartma arka planı bozuluyordu; pencere odağı kaybedilince tuşlar takılı kalıyordu; kamera yumuşatması kare hızına bağlıydı. Hepsi düzeltildi.
13. Mobil dokunuş iyileştirmeleri: çift dokunuşla yakınlaşma, HUD'da metin seçme ve dokunuş parlaması kapatıldı (`styles.css`).
14. Test için `window.__MRK_DEBUG` altına durum okuyucuları eklendi (`avatarState`, `carState`, `cameraState`, `sceneChildren`, `pedestrianStates`, `trafficStates`).

### Test edilemeyenler (dürüst not)
Ortamda internet yoktu, gerçek Three.js yüklenemedi. Mantık, arayüz, harita çizimi, dosya yolları ve kontroller test edildi; **gerçek WebGL görüntüsü, model ölçeklerinin ekranda görünüşü, FPS ve Android cihaz davranışı test edilmedi.**

---

## 3) Bilinen eksikler ve hâlâ açık sorunlar

- **Çarpışma yok:** Oyuncu ve araç binaların içinden geçiyor. Araç spawn noktası (4, 8) bina kenarına (x=4.5) çok yakın.
- Trafik arabaları kavşaklarda birbirinin ve oyuncunun içinden geçiyor, trafik ışığı yok.
- Karakter GLB'sinde **32 animasyon var ama hiçbiri kullanılmıyor**; yürüme sadece zıplama efektiyle taklit ediliyor.
- Three.js CDN'den geliyor: internet yoksa oyun açılmaz, APK çevrimdışı çalışmaz.
- `index.html` import map'i ile `game.js` içindeki tam URL'ler tekrar ediyor; tek yöntem seçilmeli.
- `game.js` birkaç satırda binlerce karakterlik sıkıştırılmış kod; PR'da incelemesi ve birden fazla yapay zekayla çalışmak çok zor.
- Ağaç/lamba/yaya parçaları için her seferinde yeni materyal oluşturuluyor; ağaçlar `InstancedMesh` olmalı.
- Direksiyon duyarlılığı yüksek (tam hızda 1,2 sn'de ~170° dönebiliyor), ayar gerekir.
- Yürürken kamerayı çevirme yok.
- `confirm()` ile menüye dönüş: Android WebView'da güvenilmez, oyun içi diyalog olmalı.
- Ayarlar, garaj, karakter panelleri yer tutucu; ayarlar (kalite dahil) kaydedilmiyor.
- Smoke test hareketi, çarpışmayı ve görevi doğrulamıyor.

---

## 4) Öncelikli görevler (sırayla yap)

1. **`game.js`'i okunabilir modüllere böl** (davranışı değiştirmeden): `player.js`, `vehicle.js`, `traffic.js`, `pedestrians.js`, `map.js`, `ui.js`, `world.js`. Girinti ve satır sonlarıyla biçimle. Smoke test geçmeli.
2. **Çarpışma:** Binalar için daire/AABB çarpışması (oyuncu ve araç), araç spawn noktasını güvenli yere al. İleride ağaç/lamba için küçük çarpışmalar.
3. **Three.js'i yerel paketle** (`assets/vendor/`), import map'i buna çevir; APK çevrimdışı açılsın.
4. **Karakter animasyonları:** `AnimationMixer` ile GLB'deki idle/walk/sprint klipleri; araca binince gizle.
5. **Mobil performans:** ağaç/lambalar için `InstancedMesh`, ortak materyaller, FPS göstergesi (debug), telefonda 30–60 FPS hedefi, otomatik kalite.
6. **Görev sistemi:** Birden fazla görev, görev listesi, ödül, kayıt/yükleme (JSON, `localStorage` hatalarına dayanıklı).
7. **Ayarlar paneli gerçek olsun:** kalite, ses, kontrol hassasiyeti, kaydedilsin.
8. **Trafik zekâsı:** Kavşakta yavaşlama/ışık, oyuncuya çarpınca durma.
9. **Garaj ve karakter ekranı:** Birden fazla araç/renk; araç hız ve yön ayarları.
10. **Android APK:** Capacitor ile gerçek cihazda test, dokunmatik kontrol ve ekran döndürme kontrolü.

---

## 5) Kurallar (AI_WORKFLOW.md'den özet)

- `main` kararlı dal; doğrudan `main`'e yazma. Çalışma dalı: `work/<yapay-zeka>-<kısa-görev>`, iş bitince Pull Request aç.
- Aynı dalda iki yapay zeka aynı anda çalışmasın.
- PR'dan önce: `tests/mobile-smoke.mjs` geçmeli; gereksiz silme, kırık dosya yolu ve gizli anahtar olmamalı.
- **Asla** token, API anahtarı veya parola yazma/isteme.
- Birleştirme kararı depo sahibinindir (Merik).

### Her görev için şablon
1. Hedef ve kabul ölçütleri
2. Değiştirilebilecek dosyalar
3. Dokunulmayacak dosyalar
4. Çalıştırılacak testler
5. Dal adı ve PR bağlantısı

---

## 6) Testi nasıl çalıştırırsın

```bash
python3 -m http.server 4173 --bind 127.0.0.1 &
npm install --no-save playwright && npx playwright install --with-deps chromium
node tests/mobile-smoke.mjs
```

Gerçek Android cihaz testi yerine geçmez; telefonda elle de dene.

---

## 7) Beklediğim çıktı biçimi

- Her adım için: değişen dosyalar, neden, nasıl test edildi, **test edilemeyenler**
- Emin olmadığın bir şeyi "çalışıyor" diye yazma; görmediğini gördüm deme
- Büyük değişiklikten önce kısa bir plan ver, küçük adımlarla ilerle
