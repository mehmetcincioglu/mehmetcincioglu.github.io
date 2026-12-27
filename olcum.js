// Ziyaretçi ölçümü: GoatCounter özel etkinlikleri. Sayfanın görünümünü değiştirmez.
(() => {
  // Etkinliği gönderir. Sayaç yüklenmediyse (reklam engelleyici vb.) sessizce geçer.
  const say = ad => window.goatcounter?.count?.({ path: ad, title: ad, event: true });

  // Tıklamalar: [CSS seçici, etkinlik adı]
  const tiklamalar = [
    ['#ilkBolum', 'onizleme-onsoz'],
    ['[data-rehber]', 'rehber-ac'],            // sonuna kart numarası eklenir
    ['.oku-yazdir', 'rehber-pdf'],
    ['.istem-kopya', 'istem-kopyala'],         // sonuna istem kimliği eklenir
    ['#medyaKiti', 'medya-kiti-ac'],
    ['#youtubeKanal', 'youtube-kanal'],
    ['[data-video]', 'video-oynat'],         // sonuna video kimliği eklenir
    ['#medyaPencere a[href$="yazar-fotografi.jpeg"][download]', 'yazar-foto-indir'],
    ['#medyaPencere a[download]', 'kapak-indir'],
    ['a[href="#iletisim"]', 'menu-iletisim']
  ];
  // Tek dinleyici: sonradan oluşturulan düğmeleri de yakalar.
  document.addEventListener('click', e => {
    for (const [secici, ad] of tiklamalar) {
      const el = e.target.closest(secici);
      if (!el) continue;
      const ek = el.dataset.rehber ?? el.dataset.istem ?? el.dataset.video;
      say(ek === undefined ? ad : `${ad}-${ek}`);
      break;
    }
  }, true);

  // Formlar: yalnızca başarılı gönderimi sayar. Form içeriği gönderilmez.
  [['listeDurum', 'Listeye eklendiniz.', 'bekleme-listesi-kayit'],
   ['formDurum', 'Mesajınız iletildi.', 'iletisim-mesaji']].forEach(([id, metin, ad]) => {
    const el = document.getElementById(id);
    if (el) new MutationObserver(() => el.textContent === metin && say(ad))
      .observe(el, { childList: true });
  });

  // Bölümler: ekranın ortasında 2 saniye kalırsa bir kez sayılır.
  const sayac = new Map();
  const izle = new IntersectionObserver(girisler => girisler.forEach(g => {
    clearTimeout(sayac.get(g.target));
    if (g.isIntersecting) sayac.set(g.target, setTimeout(() => {
      say(`bolum-${g.target.id}`);
      izle.unobserve(g.target);
    }, 2000));
  }), { rootMargin: '-50% 0px -50% 0px' });
  ['kitap', 'dokumanlar', 'videolar', 'hakkimda'].forEach(id => {
    const el = document.getElementById(id);
    if (el) izle.observe(el);
  });
})();
