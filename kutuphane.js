/* Okunabilir rehberler: kartlar, okuma penceresi, PDF/yazdırma. Metinleri aşağıdan düzenleyin. */
(() => {
const REHBERLER = [
{ ad:'Kod Bilmeden İlk Web Sitesi Nasıl Hazırlanır?', ozet:'Amaç belirleme, tek dosya index.html kuralı, tasarım ve test.', metin:`
<p>Bu yol haritası, hiç kod yazmamış biri içindir. Her adımı bitirmeden sonrakine geçmeyin.</p>
<h3>1. Sitenin tek amacını yazın</h3><p>Ziyaretçi sayfadan ayrılırken ne yapmış olsun? Tek cümleyle yazın. Örnek: "Kitabımı tanısın ve haber listesine katılsın."</p>
<h3>2. İçeriği toplayın</h3><p>Başlık, kısa tanıtım, hakkımda yazısı, iletişim yolu ve kullanacağınız görseller. Yalnızca paylaşmaya hakkınız olan görselleri kullanın.</p>
<h3>Tek dosya kuralı</h3><p>Başlangıçta sayfanın yapısı, görünümü ve davranışı tek bir index.html dosyasında dursun. Dosyanın adı küçük harflerle tam olarak index.html olmalı. Görselleri assets adlı bir klasöre koyun.</p>
<h3>3. Claude'a net bir istem yazın</h3><p>Amacı, okuyacak kişiyi, bölümleri ve renk tercihinizi söyleyin. Tek bir index.html dosyası isteyin ve uydurma bilgi eklememesini belirtin.</p>
<h3>Tasarımı sade tutun</h3><p>İki yazı tipi ve üç ana renk yeterlidir. Metin zeminden net ayrılsın; düğmeler parmakla rahat basılacak büyüklükte olsun.</p>
<h3>4. Bilgisayarda açıp deneyin</h3><p>Dosyayı index.html adıyla kaydedip tarayıcıda açın. Her bağlantıyı ve düğmeyi tek tek deneyin.</p>
<h3>5. Düzeltmeleri teker teker isteyin</h3><p>Her seferinde tek bir değişiklik isteyin ve çalışan son sürümün bir kopyasını saklayın.</p>
<h3>6. Yayınlayın ve telefonda kontrol edin</h3><p>Dosyayı GitHub deposuna yükleyip Pages özelliğini açın. Yayın adresini telefonunuzda deneyin.</p>` },
{ ad:'GitHub Pages İle Ücretsiz Yayınlama Rehberi', ozet:'Depo açma, dosya yükleme, Pages ayarları ve canlıya alma.', metin:`
<h3>Depoyu açın</h3><p>GitHub'da sağ üstteki + işaretinden New repository seçin. Ad alanına kullaniciadim.github.io yazın (kendi kullanıcı adınızla), Public seçin ve Create repository düğmesine basın.</p>
<h3>Dosyayı yükleyin</h3><p>Deponun sayfasında uploading an existing file bağlantısını veya Add file &gt; Upload files yolunu kullanın. index.html dosyasını seçin ve Commit changes düğmesine basın.</p>
<h3>Kontrol listesi: depo</h3><ul class="kutu"><li>GitHub hesabım var ve giriş yaptım.</li><li>Depo adı kullaniciadim.github.io biçiminde.</li><li>Depo herkese açık (ücretsiz planda Pages için gerekir).</li></ul>
<h3>Dosyalar</h3><ul class="kutu"><li>index.html deponun ana dizininde.</li><li>Dosya ve görsel adlarında büyük-küçük harf bağlantılarla aynı.</li><li>Depoda şifre, erişim anahtarı veya kişisel belge yok.</li></ul>
<h3>Pages ayarı</h3><ul class="kutu"><li>Settings &gt; Pages bölümünü açtım.</li><li>Kaynak: Deploy from a branch.</li><li>Dal: main, klasör: / (root). Save düğmesine bastım.</li></ul>
<h3>Yayından sonra</h3><ul class="kutu"><li>Birkaç dakika bekleyip adresi açtım.</li><li>Telefonda menü, görseller ve düğmeler çalışıyor.</li><li>Formlardan deneme iletisi geldi.</li></ul>
<p>Sayfa açılmıyorsa dosya adının tam olarak index.html olduğunu ve Actions sekmesinde hata olup olmadığını kontrol edin.</p>` },
{ ad:'Claude İle Hata Ayıklama ve Düzenleme Teknikleri', ozet:'Hata mesajını okuma, en küçük düzeltme istemi, mobil kontrol.', metin:`
<h3>Önce hatayı yakalayın</h3><p>Sorunu yeniden oluşturun. Ne yaptığınızı, ne beklediğinizi ve ne olduğunu ayrı ayrı yazın. Ekranda hata iletisi varsa aynen kopyalayın.</p>
<h3>Hata mesajını okuyun</h3><p>Mesajdaki dosya adını ve satır numarasını not edin. Bilgisayarda tarayıcının geliştirici araçlarındaki Console sekmesi bu mesajları gösterir. İlk hatadan başlayın; sonrakiler çoğu zaman ona bağlıdır.</p>
<h3>Claude'a şu bilgileri verin</h3><ul><li>Beklenen davranış ve gerçekleşen davranış</li><li>Hata iletisinin tamamı</li><li>İlgili kod</li><li>Cihaz ve tarayıcı</li><li>En son neyi değiştirdiğiniz</li></ul>
<p>Göndermeden önce şifre, anahtar ve kişisel verileri silin.</p>
<h3>En küçük düzeltme istemi</h3><p>“Yalnızca bu hatayı gideren en küçük değişikliği yap. Tasarıma ve çalışan bölümlere dokunma. Hangi satırları neden değiştirdiğini göster.”</p>
<h3>Mobil kontrol</h3><ul class="kutu"><li>Sayfa yana kaymıyor.</li><li>Menü açılıp kapanıyor.</li><li>Yazılar yakınlaştırmadan okunuyor.</li><li>Düğmeler ve formlar parmakla çalışıyor.</li></ul>
<h3>Düzeltmeyi denetleyin</h3><p>Olası nedeni ve nasıl doğrulanacağını isteyin. En küçük değişikliği uygulayın, aynı adımları yeniden deneyin ve daha önce çalışan yerleri de kontrol edin.</p>
<h3>Alıştırma</h3><p>Bir görselin dosya adını kodda bilerek yanlış yazın. Belirtiyi not edin, yukarıdaki bilgilerle Claude'a sorun ve önerdiği kontrolü uygulayın.</p>` },
{ ad:'Sıfırdan İlk Web Sitesi Yol Haritası', ozet:'Fikirden yayındaki sayfaya altı durak.', metin:`
<p>Bu yol haritası, hiç kod yazmamış biri içindir. Her adımı bitirmeden sonrakine geçmeyin.</p>
<h3>1. Sitenin tek amacını yazın</h3><p>Ziyaretçi sayfadan ayrılırken ne yapmış olsun? Tek cümleyle yazın. Örnek: "Kitabımı tanısın ve haber listesine katılsın."</p>
<h3>2. İçeriği toplayın</h3><p>Başlık, kısa tanıtım, hakkımda yazısı, iletişim yolu ve kullanacağınız görseller. Yalnızca paylaşmaya hakkınız olan görselleri kullanın.</p>
<h3>3. Claude'a net bir istem yazın</h3><p>Amacı, okuyacak kişiyi, bölümleri ve renk tercihinizi söyleyin. Tek bir index.html dosyası isteyin ve uydurma bilgi eklememesini belirtin.</p>
<h3>4. Bilgisayarda açıp deneyin</h3><p>Dosyayı index.html adıyla kaydedip tarayıcıda açın. Her bağlantıyı ve düğmeyi tek tek deneyin.</p>
<h3>5. Düzeltmeleri teker teker isteyin</h3><p>Her seferinde tek bir değişiklik isteyin ve çalışan son sürümün bir kopyasını saklayın.</p>
<h3>6. Yayınlayın ve telefonda kontrol edin</h3><p>Dosyayı GitHub deposuna yükleyip Pages özelliğini açın. Yayın adresini telefonunuzda deneyin.</p>` },
{ ad:'GitHub Pages Yayın Kontrol Listesi', ozet:'Yayından önce ve sonra işaretleyin.', metin:`
<h3>Depo</h3><ul class="kutu"><li>GitHub hesabım var ve giriş yaptım.</li><li>Depo adı kullaniciadim.github.io biçiminde.</li><li>Depo herkese açık (ücretsiz planda Pages için gerekir).</li></ul>
<h3>Dosyalar</h3><ul class="kutu"><li>index.html deponun ana dizininde.</li><li>Dosya ve görsel adlarında büyük-küçük harf bağlantılarla aynı.</li><li>Depoda şifre, erişim anahtarı veya kişisel belge yok.</li></ul>
<h3>Pages ayarı</h3><ul class="kutu"><li>Settings &gt; Pages bölümünü açtım.</li><li>Kaynak: Deploy from a branch.</li><li>Dal: main, klasör: / (root). Save düğmesine bastım.</li></ul>
<h3>Yayından sonra</h3><ul class="kutu"><li>Birkaç dakika bekleyip adresi açtım.</li><li>Telefonda menü, görseller ve düğmeler çalışıyor.</li><li>Formlardan deneme iletisi geldi.</li></ul>
<p>Sayfa açılmıyorsa dosya adının tam olarak index.html olduğunu ve Actions sekmesinde hata olup olmadığını kontrol edin.</p>` },
{ ad:'Yapay Zekâ İle Hata Çözme Pratiği', ozet:'Sorunu doğru anlatın, düzeltmeyi doğrulayın.', metin:`
<h3>Önce hatayı yakalayın</h3><p>Sorunu yeniden oluşturun. Ne yaptığınızı, ne beklediğinizi ve ne olduğunu ayrı ayrı yazın. Ekranda hata iletisi varsa aynen kopyalayın.</p>
<h3>Claude'a şu bilgileri verin</h3><ul><li>Beklenen davranış ve gerçekleşen davranış</li><li>Hata iletisinin tamamı</li><li>İlgili kod</li><li>Cihaz ve tarayıcı</li><li>En son neyi değiştirdiğiniz</li></ul>
<p>Göndermeden önce şifre, anahtar ve kişisel verileri silin.</p>
<h3>Düzeltmeyi denetleyin</h3><p>Olası nedeni ve nasıl doğrulanacağını isteyin. En küçük değişikliği uygulayın, aynı adımları yeniden deneyin ve daha önce çalışan yerleri de kontrol edin.</p>
<h3>Alıştırma</h3><p>Bir görselin dosya adını kodda bilerek yanlış yazın. Belirtiyi not edin, yukarıdaki bilgilerle Claude'a sorun ve önerdiği kontrolü uygulayın.</p>` }];

document.head.insertAdjacentHTML('beforeend', `<style>
.rehberler{margin-top:2rem}
.rehber-izgara{display:grid;gap:1.25rem;margin-top:1.25rem}
@media (min-width:768px){.rehber-izgara{grid-template-columns:repeat(3,minmax(0,1fr))}}
.rehber{display:flex;flex-direction:column;padding:1.5rem;background:#fff;border:1px solid #E7E2D8;border-top:4px solid #D97706;border-radius:8px}
.rehber h4,#okuPencere h2,#okuPencere h3,#yazdirAlani h2,#yazdirAlani h3{font-family:Merriweather,Georgia,serif;font-weight:700}
.rehber h4{font-size:1.125rem;line-height:1.45}
.rehber p{flex:1;margin:.5rem 0 1.25rem;color:#475569}
.rehber button,.oku-yazdir{padding:.625rem 1rem;border-radius:6px;background:#D97706;color:#1E293B;font-size:.875rem;font-weight:600}
html:has(#okuPencere[open]){overflow:hidden}
#okuPencere{width:min(92vw,640px);max-height:88vh;max-height:88dvh;padding:0;border:0;border-radius:14px;background:#FDFBF6;color:#1E293B;overflow:auto;overscroll-behavior:contain;box-shadow:0 30px 70px -20px rgba(15,23,42,.6)}
#okuPencere::backdrop{background:rgba(15,23,42,.6)}
.oku-ust{position:sticky;top:0;display:flex;justify-content:space-between;gap:.5rem;padding:.6rem;background:#FDFBF6;border-bottom:1px solid #E2DCCF}
.oku-govde{padding:1.25rem 1.5rem 1.75rem;font-family:Merriweather,Georgia,serif}
@media (min-width:640px){.oku-govde{padding:1.5rem 3rem 2.25rem}}
.oku-govde h2,#yazdirAlani h2{font-size:1.5rem;line-height:1.35;margin-bottom:1rem}
.oku-govde h3,#yazdirAlani h3{font-size:1.0625rem;margin:1.25rem 0 .4rem;break-after:avoid}
.oku-govde p,.oku-govde li,#yazdirAlani p,#yazdirAlani li{line-height:1.85}
.oku-govde ul,#yazdirAlani ul{padding-left:1.25rem;list-style:disc}
.oku-govde ul.kutu,#yazdirAlani ul.kutu{list-style:"☐  "}
#yazdirAlani{display:none}
@media print{
  body.yazdir{background:#fff}
  body.yazdir>*:not(#yazdirAlani){display:none!important}
  body.yazdir #yazdirAlani{display:block;color:#1E293B;font-family:Merriweather,Georgia,serif;font-size:11.5pt}
  body.yazdir li{break-inside:avoid}
  @page{margin:18mm}
}
</style>`);

document.getElementById('rehberler').innerHTML = `<div class="rehberler"><h3 class="text-2xl font-bold">Uygulamalı rehber dokümanları</h3><ul class="rehber-izgara">${REHBERLER.map((r,i) =>
  `<li class="rehber"><h4>${r.ad}</h4><p>${r.ozet}</p><button type="button" data-rehber="${i}" aria-haspopup="dialog" aria-label="${r.ad}: oku ve PDF kaydet">Oku &amp; PDF Kaydet</button></li>`).join('')}</ul></div>`;

document.body.insertAdjacentHTML('beforeend', `<dialog id="okuPencere" aria-labelledby="okuBaslik">
<div class="oku-ust"><button type="button" class="oku-yazdir">PDF Kaydet / Yazdır</button><button type="button" class="onsoz-kapat">Kapat ✕</button></div>
<article class="oku-govde"></article></dialog><div id="yazdirAlani"></div>`);

const pencere = document.getElementById('okuPencere'), alan = document.getElementById('yazdirAlani');
const govde = pencere.querySelector('.oku-govde'), sayfaAdi = document.title;
const hazirla = () => { if (!pencere.open) return; document.body.classList.add('yazdir'); document.title = document.getElementById('okuBaslik').textContent; };
const birak = () => { document.body.classList.remove('yazdir'); document.title = sayfaAdi; };

document.getElementById('rehberler').addEventListener('click', e => {
  const b = e.target.closest('[data-rehber]'); if (!b) return;
  const r = REHBERLER[b.dataset.rehber];
  govde.innerHTML = `<h2 id="okuBaslik" tabindex="-1" autofocus>${r.ad}</h2>${r.metin}`;
  alan.innerHTML = `<h2>${r.ad}</h2>${r.metin}<p><br>Mehmet Cincioğlu · mehmetcincioglu.github.io</p>`;
  pencere.showModal(); pencere.scrollTop = 0;
});
pencere.querySelector('.oku-yazdir').onclick = () => { hazirla(); window.print(); };
pencere.querySelector('.onsoz-kapat').onclick = () => pencere.close();
pencere.addEventListener('click', e => { if (e.target === pencere) pencere.close(); });
pencere.addEventListener('close', birak);
addEventListener('beforeprint', hazirla);
addEventListener('afterprint', birak);
})();
