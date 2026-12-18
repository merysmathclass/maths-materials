# Matematik Ders Materyalleri

Giriş gerektirmeyen, düz HTML bir materyal sitesi. GitHub Pages'te ücretsiz yayınlanır; linki açan herkes (öğrenci, öğretmen, akıllı tahta) hesap olmadan kullanır.

## Klasörler

- `index.html` – ana sayfa (sınıflara göre materyal kartları)
- `materyaller.js` – materyal listesi; yeni materyal = listeye yeni blok
- `materyaller/<materyal-adi>/` – her materyalin kendi `index.html` dosyası ve kapak resmi
  - `prizma-atolyesi/` – Prizma Atölyesi (3B çizim kütüphanesi `three.min.js` klasörün içinde; internette ek bir şeye ihtiyaç duymaz)

## İlk yayın (bir kez)

1. github.com'da ücretsiz hesap açın (ör. kullanıcı adı `meryemhoca`).
2. Sağ üstteki **+** → **New repository**. Ad: `matematik-materyalleri`, **Public** seçili olsun → **Create repository**.
3. Açılan sayfada **uploading an existing file** bağlantısına tıklayın. Bu klasörün içindekileri (klasörün kendisini değil, içini) sürükleyip bırakın → **Commit changes**.
4. **Settings** → soldaki **Pages** → *Branch* kısmında `main` ve `/ (root)` seçip **Save**.
5. 1–2 dakika sonra site şu adreste açılır: `https://<kullanıcı-adı>.github.io/matematik-materyalleri/`

## Yeni materyal ekleme

1. Repoda **Add file → Upload files** ile `materyaller/yeni-materyal/` klasörünü yükleyin.
2. `materyaller.js` dosyasını açıp kalem simgesiyle düzenleyin, listeye yeni blok ekleyin, **Commit changes**.

## Bilgisayara / telefona uygulama olarak kurma

Site kurulabilir bir uygulamadır. Chrome veya Edge'de ana sayfayı açın; **Bilgisayara yükle** düğmesine (ya da adres çubuğundaki yükle simgesine) basın. Masaüstünde ve Başlat menüsünde "Matematik" simgesi oluşur, internet olmadan da açılır.

Yeni materyal eklerken `sw.js` içindeki `SURUM` değerini bir artırın (ör. `materyaller-v2`) ve yeni dosyaları `DOSYALAR` listesine ekleyin; kurulu uygulamalar böylece güncellenir.
