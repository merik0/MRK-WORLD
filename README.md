# MRK WORLD

Mobil tarayıcı hedefli, tek oyunculu açık dünya oyunu prototipi. Proje henüz tamamlanmış bir oyun değildir; GitHub Actions üzerinden test amaçlı imzalanmamış Android debug APK üretilebilir.

## Çalıştırma
- `index.html` dosyasını internet bağlantısı olan modern bir tarayıcıda sunucu üzerinden açın.
- Three.js ve GLTFLoader ES modülleri jsDelivr CDN üzerinden, import map ile yüklenir; Kenney modelleri GitHub'daki bu depodan yüklenir.
- Bilgisayarda WASD / ok tuşları, telefonda ekrandaki dokunmatik joystick kullanılır.

## Şu anki prototip
- Ana menü, garaj ve ayarlar ekranları
- Three.js ile 3D şehir sahnesi
- GLB formatında Kenney şehir binaları, oyuncu karakteri ve spor otomobil
- Model yüklenemezse basit geometrik yedek modeller
- Araç etkileşimi ve kamera modu
- Dokunmatik joystick, harita ve örnek görev/ödül sistemi
- Yaya yoğunluğu, şehir detay yoğunluğu ve hareket eden basit trafik araçları için ayarlar
- Oyuncu hareketinde temel yürüme tepkisi
- Görev ödülünün tarayıcı yerel depolamasında saklanması
- Mobil cihazlarda daha düşük piksel oranı ve gölge maliyeti

## Teknoloji
- HTML5 / CSS3: ekranlar ve mobil arayüz
- JavaScript ES Modules: oyun mantığı ve kontroller
- Three.js 0.160.0: WebGL 3D sahne
- Three.js GLTFLoader: glTF/GLB modellerini yükleme
- GLB: taşınabilir 3D model formatı

## Üçüncü taraf 3D varlıklar
Kenney tarafından hazırlanan ve CC0 1.0 Universal lisansı altında yayımlanan modeller kullanılmıştır. Lisans metni ve model kaynakları:
- `assets/ATTRIBUTION.md`
- `assets/licenses/KENNEY-CC0-1.0.txt`
- Kaynak model kütüphanesi: https://github.com/Hidencod/tge-assets
- Kenney: https://kenney.nl/

## Test durumu
- [x] JavaScript modül gövdesinin sözdizimi kontrolü
- [x] HTML ID referanslarının kontrolü
- [x] GLB dosyalarının depoda bulunduğunun ve glTF başlığının kontrolü
- [x] Model yükleyici, mobil piksel oranı ve yedek modellerin kod kontrolü
- [ ] Gerçek Android cihazda oynanış ve dokunmatik kontrol testi
- [x] GitHub Actions mobil Chromium testi (4 Aralık 2026: başarılı)
- [ ] Farklı ekran boyutlarında görsel test
- [ ] CDN ve model indirme sürelerinin gerçek ağda testi
- [ ] FPS, bellek ve uzun süreli oynanış testi
- [x] GitHub Actions Android debug APK derlemesi (4 Aralık 2026: başarılı)
- [ ] Gerçek Android cihazda APK kurulumu ve oynanış testi

Kod kontrolleri, gerçek tarayıcıda veya Android cihazda oynanış testi yerine geçmez. Modellerin görünümü, ölçeği ve performansı gerçek cihaz testleriyle doğrulanmalıdır.


## Otomatik mobil tarayıcı testi
GitHub Actions, Chromium ile 390×844 mobil ekranında oyunun açılışını, WebGL canvas oluşumunu, dört GLB modelinin indirilmesini ve harita/araç düğmelerini kontrol eder; test ekran görüntüsü de üretir. Bu test gerçek Android cihaz testi değildir.


## Project structure

- `index.html`: game interface and page structure.
- `styles.css`: responsive visual design and mobile controls.
- `game.js`: Three.js scene, player, vehicles, pedestrians, traffic and gameplay logic.
- `assets/models/`: CC0 Kenney GLB models; see `assets/ATTRIBUTION.md`.

GitHub's language summary describes the source files it detects; it is not a game-quality score or a measure of the graphics engine. The project uses JavaScript and Three.js for the 3D scene, while HTML provides the page structure and CSS provides the interface styling.
