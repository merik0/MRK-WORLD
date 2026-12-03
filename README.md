# MRK WORLD

Mobil tarayıcıda çalışan, tek oyunculu açık dünya oyunu prototipi.

## Çalıştırma
- Depodaki `index.html` dosyasını internet bağlantısı olan modern bir mobil tarayıcıda açın.
- Three.js CDN üzerinden yüklenir; ilk açılışta internet gerekir.
- Masaüstünde WASD, telefonda ekrandaki joystick ile hareket edin.

## Prototip özellikleri
- Ana menü, garaj ve ayarlar arayüzü
- Three.js ile oluşturulan basit 3D şehir
- Oyuncu karakteri ve prototip araç
- Araç etkileşimi ve kamera modu
- Dokunmatik joystick
- Görev hedefi ve örnek ödül sistemi
- Oyuncu, araç ve hedefi gösteren harita penceresi

## Kullanılan teknoloji ve kaynaklar
- HTML5: ekran yapısı
- CSS3: responsive arayüz ve görsel tasarım
- JavaScript: oyun akışı, kontroller ve görev mantığı
- Three.js 0.160.0: 3D sahne ve kamera
- Three.js CDN: `https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js`

Şu aşamada Kenney veya Poly Pizza'dan indirilmiş model/arayüz dosyası projeye eklenmiş değildir. 3D binalar ve araç şu an kod içinde oluşturulan basit prototip geometrileridir. Harici varlıklar eklenirken her dosyanın lisansı ve atıf şartı ayrıca kontrol edilmelidir.

## Test durumu
- [x] HTML belge başlangıcı ve mobil viewport kontrolü
- [x] JavaScript sözdizimi kontrolü
- [x] JavaScript'in referans verdiği HTML ID'lerinin kontrolü
- [x] Harita paneli, canvas, stil ve çizim fonksiyonu varlık kontrolü
- [ ] Gerçek Android cihazda oynanış testi
- [ ] Farklı ekran boyutlarında görsel test
- [ ] CDN erişimi ve çevrimdışı davranış testi
- [ ] Performans ve uzun süreli oynanış testi

Bu proje henüz tam oyun veya APK değildir. Gerçek cihaz testleri yapılmadan kararlı sürüm olarak değerlendirilmemelidir.
