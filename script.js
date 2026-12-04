'use strict';

/* =========================================================
   BukuLawas - script.js
   Dipakai oleh semua halaman (index, produk, detail, cart).
   Bagian:
     1) Data produk
     2) Pengaturan (WhatsApp, ongkir)
     3) Fungsi bantu
     4) Keranjang (disimpan di localStorage)
     5) Tampilan umum (badge, toast, kartu, loading)
     6) Logika tiap halaman
   ========================================================= */

/* ---------- 1) DATA PRODUK ---------- */
// Gambar sampul tiap buku, dan 3 foto tambahan untuk galeri di halaman detail.
const COVERS = {
  "demonstran": "https://lh3.googleusercontent.com/aida-public/AB6AXuDthfn8ayebvkfsUvTS3mqIscVGxgnR8HSavxCnMLLW_GvjPmcGNPHoW26p73GI8FV9usVzS0GuKMPBIvYsOw9AV_9P8e78Ho6bfa6G0l1aiy5sQYjMae1KOtjqzhUWZvZ9FKoo4r3wtDNmvKwGBgFSpxHeHHvb0lhWy0M93DWj_SmteIRMQTvQGphcO-_GhUuj4M629qdF-jhIe6k9MgFO3_tHiJI5CrBd2X-bDAQ",
  "cantik": "https://lh3.googleusercontent.com/aida-public/AB6AXuAwr9k41LYbqZsTlEUrr_2tBiZc3G3HFcD1ZulCEf-nzxThMnsnetYs5vfFedwb2GHaVxx0e2jyHtJW921Tqrd_PrpKWt5Yk3eRlhNcY4ZitKcPys_m4akZgyw9H3YwwzDLxZfdvUR5b14wflCbSUc4rncXqRgF4997krRrlRGOwMnH5GC2-DU-YNOZKIxEevvJdyxd_gEvqHYFYFVdTEqmazKA0Cu9h57D-MvS5vk",
  "laskar": "https://lh3.googleusercontent.com/aida-public/AB6AXuCvClGGO0J9JcfWiyOKejn-cI7J0QXpa-IzrmdHlSJcsfiRjKUZ7f_3MT94G-Ikgu2K4gaIMTxwqUh54cHawnj_AH1ATUYHveIufiPz_mb1KhFGQf1qyZk7cPHDn0xemYJhBvFsJeqG-GBxAxUNs3N4EERjkYBrvdsnz2YHU_cKP3DJTzc7KGQUcJtj5bhcgMl6kJoQ11qo3RHBiS51r1UgGCWEYhML-nd1NNkFBOc",
  "ronggeng": "https://lh3.googleusercontent.com/aida-public/AB6AXuCNKLTeascxe0vmE5Xbuuy4qo0SJcskb5K8MqsYh5Xq654RP3OB36CSbBXPh7LJje6XEX7fkc_Fttrs67cDYtr_QQDya_cWA-0yFIsrN7QiwpyCIAQPDioJnegiP-JgGrSpjmrTqnlYKkN_iBDl7aIAPNguHk6onEBVZOQW3OyNcyqMp_J1ic7JbyPnmIyz-nryQuqx9QKvhzxU1ErRSSDaZETU9gNbr0pQyk0q4Fk",
  "maxhavelaar": "https://lh3.googleusercontent.com/aida-public/AB6AXuCABltHfNGaOSU_IbzqrOM53-8yZsrpuU83PO6LMAts974PhksdZfYBiiL4rm9rlGgPdp4ECDZVY_mHvJcC4YcEAvCIz24PLn4ryn72qWsKcJbEtmnOAbbSsxJ_T56WWy-S3UtNvvetrMpSJtQ9R5nFe2RhA-EdFjZqnvp5sXxvDuFyd40rpE5IqekGrjmwWZkHXYFKJ4Mplo2idvS64jw7-CujDKTTWgxoreBZ7dc",
  "bodoamat": "https://lh3.googleusercontent.com/aida-public/AB6AXuA5eAUWdQxnJN3XC6AgnD-wa_J_wPdmvStGhEzvQeM25JKr6pF3uexgtURk2JEAecGz0MooKeEVltK1c1_wt7tfzY78mHDakMhh5DkAl-AlYa4svwhdKVGjlfDgWt95uV7YAL1P5A5BFhIclXpwmKXr-NMeq_Xf3D2qwXI1TY2JpUZCgc7fGsbZuwM-WRBufvzK8Ijyi-5GfxbcvgJBDR95HaTrtkSlzpirmRzLQZM"
};
const EXTRA_PHOTOS = [
  {
    "src": "https://lh3.googleusercontent.com/aida-public/AB6AXuBB-DfDHaONzftxc1tYOlXmU-aGXiJxhM_Y0F-uaIR08Vm94AvJdvvJFnzofiHPhKIM_bowqB65FzTMGN3dw-nxQx1_2giZFjwXPWiKQIV2qWny2O4y2Ky_3IaS7yNs1SMO2yxRrvV8Lpj1-yBgNDNpsfHF5lGUieI_kmHOiJFOogU92HLetM8WmIjR412PXe4wXo7JrLfICqslVvuddwSdTo7uwcHsnhOIp38AzQk",
    "alt": "Punggung buku"
  },
  {
    "src": "https://lh3.googleusercontent.com/aida-public/AB6AXuD0ovfIDaafcOxdkrWEDNuZZfHaEF9OZIHxysy1CZ0DRfcUQflagrBt51k5ZqFZ73aaHY8w7_FiMSC9UpjG0zd-lK5s6qJ3AMS_EnNIUxe3R4PR2SJw01BbB--gPsaaaFsXUZ8Lgd-SxFP2w1SjaUc67Q0XWOiZn7RQuY0Uc2fVVO6iHOsRSbS91A68_ZSLAJebszzRAMcnXQ8z3IKj9PVWSAGd7yoYLH3ZxKyJ4Ds",
    "alt": "Tepi kertas"
  },
  {
    "src": "https://lh3.googleusercontent.com/aida-public/AB6AXuBQWHN8cEeMbMO_niGjXSMyiPF6xqjPJCKBZK6M7gdjo8gUU5B3pmCym8uiMA7sYd8yBNqJVVMjsGe_5H0EmFZ-NkDifU8QNYM7CM1xVPqAq70lFcahmbdifEFwdKBB0RburdfWiXFuiRZILKfk1hJhNkcGWQJ-fMSyewsnfzv3ro1fpIjS4IFDnfUJlwzvlpsVQ6wWpxgSNfdAWRF7zsZ4JI8DNCPgklkIbJVPHTQ",
    "alt": "Halaman pembuka"
  }
];

const PRODUCTS = [
  {
    id: 'demonstran', sku: 'LP-003', title: 'Catatan Seorang Demonstran', author: 'Soe Hok Gie',
    publisher: 'LP3ES, Cetakan VIII (1993)', category: 'Sejarah & Arsip',
    price: 42000, oldPrice: 95000, tag: 'Grade A- • Foxing Alami',
    badges: [['Grade A-', 'grade'], ['Stok: Hanya 1 Eks.', 'stock'], ['Siap Dikirim', 'gold']],
    synopsis: 'Kumpulan catatan harian aktivis mahasiswa legendaris Soe Hok Gie sejak bangku SMP hingga akhir hayatnya di puncak Gunung Semeru. Karya penting mengenai idealisme kemanusiaan, kritik politik Orde Lama menuju Orde Baru, dan kegelisahan moral seorang intelektual muda Indonesia yang menolak kompromi kekuasaan.'
  },
  {
    id: 'cantik', sku: 'CL-002', title: 'Cantik Itu Luka', author: 'Eka Kurniawan',
    publisher: 'Gramedia, Cetakan VI (2008)', category: 'Novel',
    price: 55000, oldPrice: 120000, tag: 'Grade B+ • Softcover',
    badges: [['Grade B+', 'grade'], ['Stok: Hanya 1 Eks.', 'stock'], ['Siap Dikirim', 'gold']],
    synopsis: 'Berlatar kota pesisir fiktif Halimunda, novel epik bernuansa realisme magis ini menuturkan kehidupan Dewi Ayu, seorang pelacur jelita keturunan Belanda-Jawa yang bangkit dari kuburnya setelah 21 tahun kematiannya. Kisah penuh tragedi, sejarah kelam kolonialisme hingga kemerdekaan, dan kutukan paras rupawan.'
  },
  {
    id: 'laskar', sku: 'LP-001', title: 'Laskar Pelangi', author: 'Andrea Hirata',
    publisher: 'Bentang Pustaka (2006)', category: 'Novel',
    price: 32000, oldPrice: 85000, tag: 'Grade B • Kolektor Item',
    badges: [['Grade B', 'grade'], ['Stok: Hanya 1 Eks.', 'stock'], ['Siap Dikirim', 'gold']],
    synopsis: 'Kisah nyata penuh kehangatan mengenai sepuluh anak laskar pelangi di Desa Gantung, Belitong Timur, yang berjuang menggapai asa di sebuah sekolah SD Muhammadiyah sederhana di bawah dedikasi guru luar biasa Bu Muslimah dan Pak Harfan. Novel pembakar semangat pendidikan paling berpengaruh di Indonesia.'
  },
  {
    id: 'ronggeng', sku: 'RD-004', title: 'Ronggeng Dukuh Paruk', author: 'Ahmad Tohari',
    publisher: 'Gramedia Pustaka (2003)', category: 'Novel',
    price: 36000, oldPrice: 89000, tag: 'Grade A • Bebas Lipatan',
    badges: [['Grade A', 'grade'], ['Stok: Hanya 1 Eks.', 'stock'], ['Siap Dikirim', 'gold']],
    synopsis: 'Trilogi legendaris sastra Jawa pedesaan tentang Srintil, gadis yatim piatu yang terpilih menjadi penari ronggeng di pedukuhan miskin Dukuh Paruk, serta jalinan kasihnya yang getir bersama Rasus. Potret sosiokultural yang mendalam tentang kemiskinan, tradisi mistis, dan pusaran gejolak politik 1965.'
  },
  {
    id: 'maxhavelaar', sku: 'MH-005', title: 'Max Havelaar', author: 'Multatuli (E.D. Dekker)',
    publisher: 'Djambatan (1985)', category: 'Sejarah & Arsip',
    price: 48000, oldPrice: 115000, tag: 'Langka • Grade B+',
    badges: [['Langka', 'gold'], ['Grade B+', 'grade'], ['Stok: 1 Eks.', 'stock']],
    synopsis: 'Karya agung satir yang mengguncang parlemen Belanda di abad ke-19. Mengungkap kebusukan tanam paksa (cultuurstelsel) serta penindasan terhadap kaum bumiputera di Lebak, Banten, yang dilakukan pejabat kolonial bersekongkol dengan bupati pribumi korup. Tonggak penting kesadaran antikolonialisme di Hindia Belanda.'
  },
  {
    id: 'bodoamat', sku: 'BA-006', title: 'Sebuah Seni untuk Bersikap Bodo Amat', author: 'Mark Manson',
    publisher: 'Grasindo (2018)', category: 'Pengembangan Diri',
    price: 39000, oldPrice: 78000, tag: 'Grade A • Tanpa Coretan',
    badges: [['Grade A', 'grade'], ['Stok: Hanya 1 Eks.', 'stock'], ['Siap Dikirim', 'gold']],
    synopsis: 'Buku pengembangan diri kontroversial yang menyegarkan akal sehat. Mark Manson menepis ilusi optimisme buta dan mengajak pembaca menerima keterbatasan, mengenali penderitaan yang berharga untuk diperjuangkan, serta memilah hal-hal substansial yang benar-benar layak dipedulikan dalam hidup.'
  }
];

// Lengkapi tiap produk dengan gambar sampul dan galeri
PRODUCTS.forEach(function (p) {
  p.image = COVERS[p.id];
  p.gallery = [{ src: COVERS[p.id], alt: 'Cover depan' }].concat(EXTRA_PHOTOS);
});

/* ---------- 2) PENGATURAN ---------- */
// Nomor WhatsApp penjual (format internasional, tanpa + dan tanpa 0 di depan)
const WA_NUMBER = '6285974371733';

// Ongkir dikirim dari Sidoarjo ke wilayah Pulau Jawa.
// Tarif per kg di bawah hanya PERKIRAAN. Ubah angkanya sesuai tarif ekspedisi Anda.
const SHIPPING_ZONES = {
  'sby-sda': { label: 'Sidoarjo / Surabaya',  perKg: 9000 },
  'jatim':   { label: 'Jawa Timur (lainnya)', perKg: 12000 },
  'jateng':  { label: 'Jawa Tengah',          perKg: 15000 },
  'diy':     { label: 'DI Yogyakarta',        perKg: 15000 },
  'jabar':   { label: 'Jawa Barat',           perKg: 20000 },
  'dki':     { label: 'DKI Jakarta',          perKg: 20000 },
  'banten':  { label: 'Banten',               perKg: 21000 }
};
const BOOK_WEIGHT_G = 400; // perkiraan berat 1 buku (gram)

// Kunci penyimpanan di localStorage
const STORAGE = { cart: 'bukulawas_cart', zone: 'bukulawas_zone', last: 'bukulawas_last' };

/* ---------- 3) FUNGSI BANTU ---------- */
function $(selector, root) { return (root || document).querySelector(selector); }
function $$(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }

function rupiah(n) { return 'Rp ' + Number(n).toLocaleString('id-ID'); }
function getProduct(id) { return PRODUCTS.find(function (p) { return p.id === id; }); }
function discountOf(p) { return Math.round((1 - p.price / p.oldPrice) * 100); }

// Mengamankan teks agar tidak dianggap kode HTML
function esc(text) {
  return String(text).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

// Huruf kecil dan tanpa aksen, untuk pencarian
function normalize(text) {
  return String(text || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
}

function readStore(key, fallback) {
  try {
    var raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) { return fallback; }
}
function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* abaikan */ }
}

function getCategories() {
  var map = {};
  PRODUCTS.forEach(function (p) { map[p.category] = (map[p.category] || 0) + 1; });
  return Object.keys(map).map(function (name) { return { name: name, count: map[name] }; });
}

/* ---------- 4) KERANJANG ---------- */
// Setiap item: { id, qty, checked }  (checked = dipilih untuk checkout)
var storedCart = readStore(STORAGE.cart, []);
var cart = Array.isArray(storedCart)
  ? storedCart.filter(function (item) { return item && getProduct(item.id) && item.qty > 0; })
  : [];

function saveCart() {
  writeStore(STORAGE.cart, cart);
  updateBadge(true);
}
function cartCount() {
  return cart.reduce(function (n, item) { return n + item.qty; }, 0);
}
function addToCart(id, qty) {
  var item = cart.find(function (i) { return i.id === id; });
  if (item) { item.qty += (qty || 1); item.checked = true; }
  else { cart.push({ id: id, qty: qty || 1, checked: true }); }
  saveCart();
}
function changeQty(id, delta) {
  var item = cart.find(function (i) { return i.id === id; });
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(function (i) { return i.id !== id; });
  saveCart();
}
function removeFromCart(id) {
  cart = cart.filter(function (i) { return i.id !== id; });
  saveCart();
}
function selectedItems() {
  return cart.filter(function (i) { return i.checked; });
}

// Hitung ongkir: tarif per kg x berat (dibulatkan ke atas, minimal 1 kg)
function calcShipping(bookCount, zoneKey) {
  var zone = SHIPPING_ZONES[zoneKey] || null;
  var kg = bookCount > 0 ? Math.max(1, Math.ceil((bookCount * BOOK_WEIGHT_G) / 1000)) : 0;
  return { zone: zone, kg: kg, cost: zone ? zone.perKg * kg : 0 };
}
// Hitung subtotal, ongkir, dan total untuk item yang dicentang
function orderTotals(zoneKey) {
  var items = selectedItems();
  var count = items.reduce(function (n, i) { return n + i.qty; }, 0);
  var subtotal = items.reduce(function (n, i) { return n + getProduct(i.id).price * i.qty; }, 0);
  var ship = calcShipping(count, zoneKey);
  return { items: items, count: count, subtotal: subtotal, ship: ship, total: subtotal + ship.cost };
}

/* ---------- 5) TAMPILAN UMUM ---------- */
// Angka kecil di menu Keranjang
function updateBadge(animate) {
  $$('.cart-badge').forEach(function (el) {
    el.textContent = cartCount();
    if (animate) {
      el.classList.remove('bump');
      void el.offsetWidth; // memulai ulang animasi
      el.classList.add('bump');
    }
  });
}

// Menu "Detail" membuka buku yang terakhir dilihat
function updateNavDetail() {
  var link = $('#navDetail');
  if (!link) return;
  var last = readStore(STORAGE.last, PRODUCTS[0].id);
  link.href = 'detail.html?id=' + encodeURIComponent(getProduct(last) ? last : PRODUCTS[0].id);
}

// Pemberitahuan kecil di bawah layar
var toastTimer;
function showToast(message, withLink) {
  var toast = $('#toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
  }
  toast.innerHTML = '<span class="toast-text"></span>' + (withLink === false ? '' : '<a href="cart.html">Lihat Keranjang</a>');
  $('.toast-text', toast).textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 3200);
}

// Kartu produk (dipakai di Beranda, Produk, dan Detail)
function cardHTML(p) {
  return '' +
    '<article class="card">' +
      '<a class="card-link" href="detail.html?id=' + p.id + '" aria-label="Lihat detail ' + esc(p.title) + '">' +
        '<div class="card-img"><img src="' + p.image + '" alt="' + esc(p.title) + '" decoding="async"></div>' +
        '<p class="card-author">' + esc(p.author) + '</p>' +
        '<h3 class="card-title">' + esc(p.title) + '</h3>' +
        '<p class="card-pub">' + esc(p.publisher) + '</p>' +
        '<div class="card-price"><strong>' + rupiah(p.price) + '</strong><s>' + rupiah(p.oldPrice) + '</s></div>' +
      '</a>' +
      '<button class="btn btn-primary btn-sm btn-block" type="button" data-add="' + p.id + '">+ Keranjang</button>' +
    '</article>';
}

// Layar loading: hilang setelah gambar utama halaman termuat (maksimal 1,8 detik)
function initLoader() {
  var loader = $('#pageLoader');
  if (!loader) return;
  var started = Date.now();
  var hidden = false;

  function hide() {
    if (hidden) return;
    hidden = true;
    var wait = Math.max(0, 350 - (Date.now() - started));
    setTimeout(function () {
      loader.classList.add('done');
      setTimeout(function () { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 450);
    }, wait);
  }

  var pending = $$('.card-img img, .gallery-main img, .hero-covers img, .cart-thumb img').filter(function (img) { return !img.complete; });
  if (!pending.length) { hide(); }
  else {
    var left = pending.length;
    var done = function () { left -= 1; if (left <= 0) hide(); };
    pending.forEach(function (img) { img.addEventListener('load', done); img.addEventListener('error', done); });
  }
  setTimeout(hide, 1800);
}

// Klik tombol "+ Keranjang" di mana pun (memakai atribut data-add)
document.addEventListener('click', function (e) {
  var btn = e.target.closest('[data-add]');
  if (!btn) return;
  var p = getProduct(btn.dataset.add);
  if (!p) return;
  addToCart(p.id);
  showToast('"' + p.title + '" ditambahkan ke keranjang');
});

/* ---------- 6) LOGIKA TIAP HALAMAN ---------- */

/* --- Halaman Beranda (index.html) --- */
function initHome() {
  // Hiasan sampul buku di hero
  var covers = $('#heroCovers');
  if (covers) {
    covers.innerHTML = ['laskar', 'ronggeng', 'maxhavelaar'].map(function (id) {
      return '<img src="' + getProduct(id).image + '" alt="" decoding="async">';
    }).join('');
  }

  // Angka ringkas
  $('#statJudul').textContent = PRODUCTS.length;
  $('#statHemat').textContent = Math.max.apply(null, PRODUCTS.map(discountOf)) + '%';

  // Kategori (klik membuka halaman produk yang sudah terfilter)
  $('#kategoriGrid').innerHTML = getCategories().map(function (c) {
    return '<a class="cat-card" href="produk.html?kategori=' + encodeURIComponent(c.name) + '">' +
      '<span class="cat-count">' + c.count + '</span>' +
      '<span><span class="cat-name">' + esc(c.name) + '</span><span class="cat-more">Lihat buku &rsaquo;</span></span>' +
      '</a>';
  }).join('');

  // Produk unggulan: 4 buku dengan diskon terbesar
  var featured = PRODUCTS.slice().sort(function (a, b) { return discountOf(b) - discountOf(a); }).slice(0, 4);
  $('#unggulanGrid').innerHTML = featured.map(cardHTML).join('');
}

/* --- Halaman Produk (produk.html) --- */
function initProduk() {
  var params = new URLSearchParams(location.search);
  var categories = getCategories();
  var state = {
    q: params.get('q') || '',
    kategori: params.get('kategori') || 'Semua',
    sort: 'az'
  };
  if (state.kategori !== 'Semua' && !categories.some(function (c) { return c.name === state.kategori; })) {
    state.kategori = 'Semua';
  }

  var grid = $('#produkGrid');
  var empty = $('#produkEmpty');
  var count = $('#produkCount');
  var search = $('#cariInput');
  var sortSel = $('#urutSelect');
  var chipBox = $('#kategoriChips');

  search.value = state.q;

  function renderChips() {
    var all = [{ name: 'Semua', count: PRODUCTS.length }].concat(categories);
    chipBox.innerHTML = all.map(function (c) {
      return '<button type="button" class="chip' + (c.name === state.kategori ? ' active' : '') +
        '" data-kat="' + esc(c.name) + '">' + esc(c.name) + ' (' + c.count + ')</button>';
    }).join('');
  }

  function apply() {
    var terms = normalize(state.q).split(' ').filter(Boolean);
    var list = PRODUCTS.filter(function (p) {
      if (state.kategori !== 'Semua' && p.category !== state.kategori) return false;
      var text = normalize([p.title, p.author, p.publisher, p.category].join(' '));
      return terms.every(function (t) { return text.indexOf(t) !== -1; });
    });

    list.sort(function (a, b) {
      if (state.sort === 'termurah') return a.price - b.price || a.title.localeCompare(b.title, 'id');
      if (state.sort === 'termahal') return b.price - a.price || a.title.localeCompare(b.title, 'id');
      return a.title.localeCompare(b.title, 'id');
    });

    grid.innerHTML = list.map(cardHTML).join('');
    count.innerHTML = 'Menampilkan <strong>' + list.length + ' buku</strong>';
    empty.hidden = list.length !== 0;
    grid.hidden = list.length === 0;
  }

  chipBox.addEventListener('click', function (e) {
    var chip = e.target.closest('[data-kat]');
    if (!chip) return;
    state.kategori = chip.dataset.kat;
    renderChips();
    apply();
  });
  search.addEventListener('input', function () { state.q = search.value; apply(); });
  sortSel.addEventListener('change', function () { state.sort = sortSel.value; apply(); });
  $('#resetFilter').addEventListener('click', function () {
    state.q = ''; state.kategori = 'Semua'; search.value = '';
    renderChips(); apply();
  });

  renderChips();
  apply();
}

/* --- Halaman Detail (detail.html) --- */
function initDetail() {
  var id = new URLSearchParams(location.search).get('id');
  var p = getProduct(id) || getProduct(readStore(STORAGE.last, '')) || PRODUCTS[0];
  writeStore(STORAGE.last, p.id);
  updateNavDetail();
  document.title = p.title + ' - BukuLawas';

  // Teks
  $('#crumbTitle').textContent = p.title;
  $('#dKategori').textContent = p.category;
  $('#dTitle').textContent = p.title;
  $('#dAuthor').textContent = p.author;
  $('#dPublisher').textContent = p.publisher;
  $('#dPrice').textContent = rupiah(p.price);
  $('#dOld').textContent = rupiah(p.oldPrice);
  $('#dDiscount').textContent = 'Hemat ' + discountOf(p) + '%';
  $('#dSynopsis').textContent = p.synopsis;
  $('#dSku').textContent = p.sku;
  $('#dKategori2').textContent = p.category;
  $('#dBerat').textContent = '± ' + BOOK_WEIGHT_G + ' gram';
  $('#dKondisi').textContent = p.tag;
  $('#dBadges').innerHTML = p.badges.map(function (b) {
    return '<span class="badge badge-' + b[1] + '">' + esc(b[0]) + '</span>';
  }).join('');

  // Galeri: klik gambar kecil untuk mengganti gambar utama
  var main = $('#mainImg');
  main.src = p.gallery[0].src;
  main.alt = p.title + ' - ' + p.gallery[0].alt;
  var thumbs = $('#thumbs');
  thumbs.innerHTML = p.gallery.map(function (g, i) {
    return '<button type="button" class="thumb' + (i === 0 ? ' active' : '') + '" data-i="' + i + '" aria-label="' + esc(g.alt) + '">' +
      '<img src="' + g.src + '" alt="' + esc(g.alt) + '" decoding="async"></button>';
  }).join('');
  thumbs.addEventListener('click', function (e) {
    var btn = e.target.closest('.thumb');
    if (!btn) return;
    var g = p.gallery[Number(btn.dataset.i)];
    main.src = g.src;
    main.alt = p.title + ' - ' + g.alt;
    $$('.thumb', thumbs).forEach(function (t) { t.classList.toggle('active', t === btn); });
  });

  // Tombol
  $('#btnAdd').dataset.add = p.id;
  $('#btnBuy').addEventListener('click', function () {
    addToCart(p.id);
    location.href = 'cart.html';
  });

  // Buku lainnya
  $('#relatedGrid').innerHTML = PRODUCTS.filter(function (x) { return x.id !== p.id; }).slice(0, 3).map(cardHTML).join('');
}

/* --- Halaman Keranjang (cart.html) --- */
function initCart() {
  var zoneSel = $('#zoneSelect');
  var form = $('#checkoutForm');
  var modal = $('#confirmModal');
  var modalBody = $('#confirmBody');
  var modalFoot = $('#confirmFoot');
  var modalTitle = $('#confirmTitle');
  var lastOrder = null;

  // Isi pilihan wilayah
  zoneSel.innerHTML = '<option value="">Pilih wilayah tujuan...</option>' + Object.keys(SHIPPING_ZONES).map(function (k) {
    return '<option value="' + k + '">' + esc(SHIPPING_ZONES[k].label) + '</option>';
  }).join('');
  var savedZone = readStore(STORAGE.zone, '');
  if (SHIPPING_ZONES[savedZone]) zoneSel.value = savedZone;

  /* Tampilkan daftar keranjang */
  function render() {
    var layout = $('#cartLayout');
    var emptyBox = $('#cartEmpty');
    if (!cart.length) { layout.hidden = true; emptyBox.hidden = false; return; }
    layout.hidden = false; emptyBox.hidden = true;

    $('#selectAll').checked = cart.every(function (i) { return i.checked; });
    $('#selCount').textContent = selectedItems().length + ' dari ' + cart.length + ' dipilih';

    $('#cartList').innerHTML = cart.map(function (item) {
      var p = getProduct(item.id);
      return '' +
        '<div class="cart-item' + (item.checked ? ' checked' : '') + '">' +
          '<input type="checkbox" data-check="' + p.id + '" aria-label="Pilih ' + esc(p.title) + '"' + (item.checked ? ' checked' : '') + '>' +
          '<a class="cart-thumb" href="detail.html?id=' + p.id + '"><img src="' + p.image + '" alt="' + esc(p.title) + '"></a>' +
          '<div class="cart-info">' +
            '<a class="cart-title" href="detail.html?id=' + p.id + '">' + esc(p.title) + '</a>' +
            '<p class="cart-tag">' + esc(p.tag) + '</p>' +
            '<div class="cart-row">' +
              '<strong class="cart-price">' + rupiah(p.price * item.qty) + '</strong>' +
              '<div class="qty">' +
                '<button type="button" data-qty="' + p.id + '" data-d="-1" aria-label="Kurangi jumlah">&minus;</button>' +
                '<span>' + item.qty + '</span>' +
                '<button type="button" data-qty="' + p.id + '" data-d="1" aria-label="Tambah jumlah">+</button>' +
              '</div>' +
              '<button type="button" class="link-danger" data-remove="' + p.id + '">Hapus</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }).join('');

    renderSummary();
  }

  /* Ringkasan: subtotal, ongkir, total (hanya item yang dicentang) */
  function renderSummary() {
    var t = orderTotals(zoneSel.value);
    $('#sumSubtotal').textContent = rupiah(t.subtotal);
    $('#sumShip').textContent = (t.count > 0 && !t.ship.zone) ? 'Pilih wilayah' : rupiah(t.ship.cost);
    $('#sumWeight').textContent = t.count > 0 ? '(~' + t.ship.kg + ' kg)' : '';
    $('#sumTotal').textContent = rupiah(t.total);
    var btn = $('#checkoutBtn');
    btn.disabled = t.count === 0;
    btn.textContent = t.count === 0 ? 'Pilih buku untuk checkout' : 'Checkout (' + t.count + ' buku)';
  }

  /* Klik di daftar keranjang */
  $('#cartList').addEventListener('click', function (e) {
    var q = e.target.closest('[data-qty]');
    var r = e.target.closest('[data-remove]');
    if (q) { changeQty(q.dataset.qty, Number(q.dataset.d)); render(); }
    else if (r) { removeFromCart(r.dataset.remove); render(); }
  });
  $('#cartList').addEventListener('change', function (e) {
    var c = e.target.closest('[data-check]');
    if (!c) return;
    var item = cart.find(function (i) { return i.id === c.dataset.check; });
    if (item) { item.checked = c.checked; saveCart(); render(); }
  });
  $('#selectAll').addEventListener('change', function (e) {
    cart.forEach(function (i) { i.checked = e.target.checked; });
    saveCart(); render();
  });
  zoneSel.addEventListener('change', function () {
    writeStore(STORAGE.zone, zoneSel.value);
    setError('zoneSelect', '');
    renderSummary();
  });

  /* Validasi form */
  function setError(fieldId, message) {
    var field = $('#' + fieldId).closest('.field');
    field.classList.toggle('invalid', !!message);
    $('.err', field).textContent = message || '';
  }
  function validate() {
    var nama = $('#fNama').value.trim();
    var hp = $('#fHp').value.replace(/[\s-]/g, '');
    var alamat = $('#fAlamat').value.trim();
    var ok = true;

    var errNama = nama.length < 3 ? 'Nama minimal 3 huruf.' : '';
    var errHp = /^(\+62|62|0)8\d{8,12}$/.test(hp) ? '' : 'Masukkan nomor HP yang benar, contoh 081234567890.';
    var errAlamat = alamat.length < 10 ? 'Alamat minimal 10 karakter (jalan, kecamatan, kota, kode pos).' : '';
    var errZona = SHIPPING_ZONES[zoneSel.value] ? '' : 'Pilih wilayah tujuan pengiriman.';

    setError('fNama', errNama); setError('fHp', errHp); setError('fAlamat', errAlamat); setError('zoneSelect', errZona);
    if (errNama || errHp || errAlamat || errZona) {
      ok = false;
      var firstBad = $('.field.invalid input, .field.invalid select, .field.invalid textarea', form);
      if (firstBad) firstBad.focus();
    }
    return ok;
  }
  ['fNama', 'fHp', 'fAlamat'].forEach(function (id) {
    $('#' + id).addEventListener('input', function () { setError(id, ''); });
  });

  /* Pesan WhatsApp */
  function buildMessage(order) {
    var lines = order.items.map(function (item, i) {
      var p = getProduct(item.id);
      return (i + 1) + '. ' + p.title + ' (' + p.sku + ') - ' + p.tag + '\n   ' + item.qty + ' x ' + rupiah(p.price) + ' = ' + rupiah(p.price * item.qty);
    });
    return 'Halo BukuLawas, saya ingin memesan buku berikut:\n\n' + lines.join('\n') +
      '\n\nJumlah: ' + order.count + ' buku' +
      '\nSubtotal: ' + rupiah(order.subtotal) +
      '\nTujuan: ' + order.ship.zone.label + ' (dikirim dari Sidoarjo)' +
      '\nEstimasi ongkir (~' + order.ship.kg + ' kg): ' + rupiah(order.ship.cost) +
      '\nTotal: ' + rupiah(order.total) +
      '\n\nData pemesan:' +
      '\nNama: ' + order.nama +
      '\nNo. WhatsApp: ' + order.hp +
      '\nAlamat: ' + order.alamat +
      (order.catatan ? '\nCatatan: ' + order.catatan : '') +
      '\n\nMohon info ketersediaan dan cara pembayarannya. Terima kasih.';
  }

  /* Jendela konfirmasi pesanan */
  function openModal() { modal.classList.add('open'); document.body.classList.add('no-scroll'); }
  function closeModal() { modal.classList.remove('open'); document.body.classList.remove('no-scroll'); }

  function showConfirm(order) {
    modalTitle.textContent = 'Konfirmasi Pesanan';
    modalBody.innerHTML =
      '<ul class="order-list">' + order.items.map(function (item) {
        var p = getProduct(item.id);
        return '<li><span>' + esc(p.title) + '<small>' + item.qty + ' x ' + rupiah(p.price) + '</small></span><strong>' + rupiah(p.price * item.qty) + '</strong></li>';
      }).join('') + '</ul>' +
      '<div class="sum-rows">' +
        '<div class="sum-row"><span>Subtotal</span><strong>' + rupiah(order.subtotal) + '</strong></div>' +
        '<div class="sum-row"><span>Ongkir ke ' + esc(order.ship.zone.label) + ' (~' + order.ship.kg + ' kg)</span><strong>' + rupiah(order.ship.cost) + '</strong></div>' +
        '<div class="sum-row sum-total"><span>Total Pembayaran</span><strong>' + rupiah(order.total) + '</strong></div>' +
      '</div>' +
      '<div class="recipient">' +
        '<p><b>Nama</b>' + esc(order.nama) + '</p>' +
        '<p><b>No. WhatsApp</b>' + esc(order.hp) + '</p>' +
        '<p><b>Alamat</b>' + esc(order.alamat) + '</p>' +
        (order.catatan ? '<p><b>Catatan</b>' + esc(order.catatan) + '</p>' : '') +
      '</div>';
    modalFoot.innerHTML =
      '<button type="button" class="btn btn-outline" data-close>Ubah Pesanan</button>' +
      '<a class="btn btn-wa" id="kirimWA" target="_blank" rel="noopener" href="' + order.waLink + '">Kirim ke WhatsApp</a>';
    openModal();
  }

  function showSuccess(order) {
    modalTitle.textContent = 'Pesanan Terkirim';
    modalBody.innerHTML =
      '<div class="success"><div class="tick">&#10003;</div>' +
      '<h3>Terima kasih, ' + esc(order.nama) + '!</h3>' +
      '<p>Pesanan Anda sudah dibuka di WhatsApp. Kirim pesannya di sana, lalu kami konfirmasi stok, pembayaran, dan pengiriman.</p></div>';
    modalFoot.innerHTML =
      '<a class="btn btn-outline" target="_blank" rel="noopener" href="' + order.waLink + '">Buka WhatsApp Lagi</a>' +
      '<a class="btn btn-primary" href="produk.html">Belanja Lagi</a>';
  }

  /* Tombol Checkout */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (selectedItems().length === 0) { showToast('Centang minimal satu buku untuk di-checkout.', false); return; }
    if (!validate()) return;

    var t = orderTotals(zoneSel.value);
    lastOrder = {
      items: t.items.map(function (i) { return { id: i.id, qty: i.qty }; }),
      count: t.count, subtotal: t.subtotal, ship: t.ship, total: t.total,
      nama: $('#fNama').value.trim(),
      hp: $('#fHp').value.trim(),
      alamat: $('#fAlamat').value.trim(),
      catatan: $('#fCatatan').value.trim()
    };
    lastOrder.waLink = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(buildMessage(lastOrder));
    showConfirm(lastOrder);
  });

  modal.addEventListener('click', function (e) {
    if (e.target === modal || e.target.closest('[data-close]')) { closeModal(); return; }
    // Setelah menekan "Kirim ke WhatsApp": hapus buku yang dipesan dari keranjang
    if (e.target.closest('#kirimWA') && lastOrder) {
      var order = lastOrder;
      setTimeout(function () {
        order.items.forEach(function (i) { cart = cart.filter(function (c) { return c.id !== i.id; }); });
        saveCart();
        form.reset();
        zoneSel.value = '';
        writeStore(STORAGE.zone, '');
        showSuccess(order);
        render();
      }, 400);
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  render();
}

/* ---------- MULAI: jalankan sesuai halaman ---------- */
document.addEventListener('DOMContentLoaded', function () {
  var page = document.body.dataset.page;
  updateBadge(false);
  updateNavDetail();

  if (page === 'home') initHome();
  else if (page === 'produk') initProduk();
  else if (page === 'detail') initDetail();
  else if (page === 'cart') initCart();

  initLoader();
});
