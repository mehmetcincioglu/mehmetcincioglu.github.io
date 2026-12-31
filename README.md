# mehmetcincioglu.github.io

Mehmet Cincioğlu: Claude AI ve GitHub kitap sitesi. GitHub Pages ile `main` dalından yayınlanır.

Yayın adresi: https://mehmetcincioglu.com/

## Dosyalar

| Yol | İçerik |
| --- | --- |
| `index.html` | Ana sayfa |
| `kutuphane.js` | Rehber dokümanları |
| `videolar.json` | Ana sayfadaki son YouTube videoları (otomatik güncellenir) |
| `.github/workflows/videolar.yml`, `.github/scripts/videolar.py` | Kanalın RSS akışını günde altı kez okuyup `videolar.json` dosyasını güncelleyen iş |
| `rehber/` | Rehberlerin ayrı sayfaları |
| `blog/` | Blog yazıları, görseller ve stil dosyası |
| `assets/`, `fonts/` | Görseller ve yazı tipleri |
| `olcum.js` | Ziyaret ölçümü |
| `sitemap.xml`, `robots.txt` | Arama motorları için |
| `404.html` | Bulunamayan sayfa |

Kitabın kodları ve örnek projeleri: https://github.com/mehmetcincioglu/claude-kitap

## Not

- Rehber metni hem `kutuphane.js` içinde hem `rehber/` altında durur; birini değiştirince diğerini de güncelleyin.
- Bekleme listesi formu şu anda kapalıdır.
- `videolar.json` dosyasını elle düzenlemeyin; YouTube'da herkese açık olan videolar birkaç saat içinde kendiliğinden eklenir. Hemen güncellemek için Actions sekmesinde "Video listesini güncelle" işini elle çalıştırabilirsiniz.
