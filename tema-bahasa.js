/* Alterra Outdoor Gear: mode gelap/terang + bahasa Indonesia/English.
   Pasang di <head> SEMUA halaman:  <script src="tema-bahasa.js"></script>  (tanpa defer) */
(function () {
  'use strict';
  if (window.__alterraTB) return; // sudah dimuat (dari <head> atau script.js)
  window.__alterraTB = true;
  var KT = 'alterra-theme', KL = 'alterra-lang';
  var root = document.documentElement;
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var theme = load(KT) === 'dark' ? 'dark' : 'light';
  var lang = load(KL) === 'en' ? 'en' : 'id';

  /* ---------- TEMA ---------- */
  function applyTheme() {
    root.setAttribute('data-theme', theme);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', theme === 'dark' ? '#0f140d' : '#333c2c');
  }
  applyTheme(); // langsung, supaya tidak berkedip

  /* ---------- KAMUS ID -> EN ---------- */
  var D = {
    /* menu & header */
    'Beranda': 'Home', 'Produk': 'Products', 'Kategori': 'Categories', 'Artikel': 'Articles', 'Kontak': 'Contact', 'Keranjang': 'Cart',
    'Menu utama': 'Main menu', 'Menu bawah': 'Bottom menu', 'Menu': 'Menu',
    'Alterra Outdoor Gear, ke beranda': 'Alterra Outdoor Gear, go to home',
    'Cari produk': 'Search products', 'Cari peralatan hiking': 'Search hiking gear',
    'Cari tenda, carrier, sepatu...': 'Search tents, backpacks, shoes...',
    'Buka keranjang': 'Open cart',
    /* hero */
    'Jelajahi Lebih Jauh, Melangkah Lebih Tinggi.': 'Explore Further, Climb Higher.',
    'Temukan perlengkapan terbaik untuk setiap petualangan dan perjalanan hiking kamu.': 'Find the best gear for every adventure and hiking trip you take.',
    'Belanja Sekarang →': 'Shop Now →',
    'Interior toko Alterra Outdoor Gear dengan rak carrier, sepatu gunung, dan jaket outdoor': 'Interior of the Alterra Outdoor Gear store with backpack racks, hiking shoes, and outdoor jackets',
    /* filter & urutan */
    'Filter kategori': 'Category filter', 'Semua': 'All', 'Tas Gunung': 'Backpacks', 'Tenda': 'Tents', 'Sepatu': 'Shoes',
    'Jaket': 'Jackets', 'Trekking Pole': 'Trekking Poles', 'Sleeping Bag': 'Sleeping Bags',
    'Urutkan': 'Sort by', 'Terlaris': 'Best sellers', 'Harga terendah': 'Lowest price', 'Harga tertinggi': 'Highest price',
    'Produk tidak ditemukan. Coba kata kunci lain atau pilih kategori Semua.': 'No products found. Try another keyword or choose the All category.',
    /* tombol kartu & keranjang (perkiraan, sesuaikan dengan script.js) */
    'Beli Langsung': 'Buy Now', 'Masukkan Keranjang': 'Add to Cart', 'Lihat Detail': 'View Details',
    'Pilih ukuran': 'Choose size', 'Pilih ukuran:': 'Choose size:', 'Ukuran': 'Size',
    'Keranjang Belanja': 'Shopping Cart', 'Keranjang kosong': 'Your cart is empty', 'Total': 'Total', 'Subtotal': 'Subtotal',
    'Hapus': 'Remove', 'Lanjut belanja': 'Continue shopping', 'Bayar': 'Pay', 'Bayar dengan QRIS': 'Pay with QRIS', 'Checkout': 'Checkout',
    /* cara berbelanja */
    'Cara berbelanja di katalog peralatan hiking': 'How to shop in our hiking gear catalog',
    'Di': 'At', 'katalog peralatan hiking': 'Alterra\u2019s hiking gear catalog',
    'Alterra, harga setiap produk tertulis jelas. Cukup empat langkah untuk memesan.': ', every product\u2019s price is clearly stated. Just four steps to order.',
    'Pilih produk': 'Choose a product', 'Pakai filter kategori atau kolom pencarian.': 'Use the category filters or the search box.',
    'Khusus sepatu, tersedia EU 39 sampai 44.': 'Shoes only, available in EU 39 to 44.',
    'Pesan': 'Order', 'Klik Beli Langsung atau Masukkan Keranjang.': 'Click Buy Now or Add to Cart.',
    'Lewat QRIS atau pesan via WhatsApp.': 'Pay via QRIS or order via WhatsApp.',
    'Semua produk bergaransi tukar baru 12 bulan dan dikirim dalam 1 hari kerja. Baru pertama mendaki? Baca': 'All products come with a 12-month replacement warranty and ship within 1 business day. New to hiking? Read our',
    'daftar peralatan hiking pemula': 'beginner hiking gear checklist',
    'Hubungi Admin': 'Contact Admin',
    /* footer */
    'Toko peralatan hiking di Malang, Jawa Timur.': 'Hiking gear store in Malang, East Java.',
    'Hubungi Kami': 'Contact Us', 'Malang, Jawa Timur': 'Malang, East Java', 'Newsletter': 'Newsletter', 'Email': 'Email', 'WhatsApp: 0812-3456-7890': 'WhatsApp: 0812-3456-7890',
    'Dapatkan info promo dan tips mendaki.': 'Get promo news and hiking tips.',
    'Masukkan email': 'Enter your email', 'Kirim': 'Send',
    'Terima kasih, email Anda tercatat.': 'Thank you, your email has been recorded.',
    '© 2026 Alterra Outdoor Gear. Semua hak dilindungi.': '© 2026 Alterra Outdoor Gear. All rights reserved.',
    /* judul tab */
    'Katalog Peralatan Hiking: Carrier, Tenda, Sepatu | Alterra': 'Hiking Gear Catalog: Backpacks, Tents, Shoes | Alterra',

    /* ===== Beranda ===== */
    'Peralatan Hiking Lengkap untuk Pendakian | Alterra': 'Complete Hiking Gear for Your Climb | Alterra',
    'Foto pendakian': 'Hiking photos',
    'Tenda dan perlengkapan hiking di pegunungan berkabut saat pagi': 'Tent and hiking gear in the misty mountains at dawn',
    'Sepatu gunung, carrier, trekking pole, dan tenda Alterra di hutan yang diterangi matahari pagi': 'Alterra hiking shoes, backpack, trekking poles, and tent in a forest lit by the morning sun',
    'Peralatan Hiking Lengkap di Alterra': 'Complete Hiking Gear at Alterra',
    'Belanja': 'Shop for', 'peralatan hiking lengkap': 'complete hiking gear',
    ': carrier, tenda, sepatu gunung, dan jaket. Dikirim ke seluruh Indonesia.': ': backpacks, tents, hiking shoes, and jackets. Shipped across Indonesia.',
    'Lihat Produk →': 'View Products →',
    'Keunggulan toko': 'Store advantages',
    'Produk Berkualitas': 'Quality Products', 'Teruji dan tahan lama': 'Tested and durable',
    'Pengiriman Cepat': 'Fast Delivery', 'Seluruh Indonesia': 'Nationwide',
    'Garansi 12 Bulan': '12-Month Warranty', 'Tukar baru jika rusak': 'Replacement if defective',
    'CS Responsif': 'Responsive Support', 'Siap membantu Anda': 'Ready to help you',
    'Kategori Produk': 'Product Categories', 'Lengkapi perlengkapan hiking sesuai kebutuhan pendakianmu.': 'Complete your hiking gear to match your climb.',
    'Lihat Semua': 'View All',
    'Sepatu Gunung': 'Hiking Shoes', 'Jaket Outdoor': 'Outdoor Jackets',
    'Tas gunung Alterra': 'Alterra backpack', 'Tenda dome Alterra': 'Alterra dome tent', 'Sepatu gunung Alterra': 'Alterra hiking shoes',
    'Jaket outdoor Alterra': 'Alterra outdoor jacket', 'Trekking pole Alterra': 'Alterra trekking pole', 'Sleeping bag Alterra': 'Alterra sleeping bag',
    'Produk Unggulan': 'Featured Products', 'Pilihan peralatan hiking terlaris.': 'Our best-selling hiking gear.',
    'Lihat Semua Produk →': 'View All Products →', 'Lihat Semua Produk': 'View All Products',
    'Diskon Spesial Pendaki': 'Special Hiker Discount', 'Hingga 18%': 'Up to 18%',
    'Untuk tenda, carrier, dan perlengkapan pilihan.': 'For tents, backpacks, and selected gear.', 'Belanja Sekarang': 'Shop Now',
    'Teruji di Berbagai Medan': 'Tested on Every Terrain',
    'Perlengkapan dipilih untuk jalur gunung, dari Pulau Jawa sampai Sumatra.': 'Gear chosen for mountain trails, from Java to Sumatra.',
    'Belanja Perlengkapan': 'Shop Gear',
    'Pendaki membawa carrier dan trekking pole menyambut matahari terbit di atas awan': 'Hiker with a backpack and trekking poles greeting the sunrise above the clouds',
    'Sepatu gunung dan carrier Alterra di hutan dekat tenda': 'Alterra hiking shoes and backpack in a forest near a tent',
    'Rak carrier, jaket, dan sepatu gunung di toko Alterra': 'Racks of backpacks, jackets, and hiking shoes at the Alterra store',
    'Peralatan hiking lengkap Alterra: sepatu gunung, carrier, dan trekking pole': 'Complete Alterra hiking gear: hiking shoes, backpack, and trekking poles',
    'Peralatan hiking lengkap untuk setiap jalur pendakian': 'Complete hiking gear for every hiking trail',
    'Mencari': 'Looking for',
    'tidak harus rumit. Alterra menyediakan perlengkapan yang cocok untuk jalur di Indonesia, dari tas sampai sleeping bag.': 'doesn\u2019t have to be complicated. Alterra offers gear suited to trails across Indonesia, from backpacks to sleeping bags.',
    'Baru pertama mendaki? Baca': 'New to hiking? Read our',
    'Pertanyaan yang Sering Ditanyakan': 'Frequently Asked Questions',
    'Jawaban singkat seputar pesanan, pembayaran, dan garansi.': 'Quick answers about orders, payment, and warranty.',
    'Tanya Admin': 'Ask Admin',
    'Berapa lama pengiriman pesanan?': 'How long does delivery take?',
    'Dikirim 1 hari kerja setelah bayar. Tiba 2–3 hari untuk Jawa dan 3–6 hari untuk luar Jawa.': 'Shipped 1 business day after payment. Arrives in 2–3 days for Java and 3–6 days outside Java.',
    'Bagaimana cara membayar dengan QRIS?': 'How do I pay with QRIS?',
    'Pilih Bayar dengan QRIS di halaman Keranjang, scan kode dengan e-Wallet atau m-Banking, lalu konfirmasi lewat WhatsApp.': 'Choose Pay with QRIS on the Cart page, scan the code with an e-wallet or mobile banking app, then confirm via WhatsApp.',
    'Berapa ongkos kirimnya?': 'How much is shipping?',
    'Dihitung otomatis di Keranjang sesuai kota tujuan, mulai Rp12.000 untuk Jawa Timur.': 'Calculated automatically in the Cart based on your destination city, starting from Rp12,000 for East Java.',
    'Bagaimana cara klaim garansi tukar baru?': 'How do I claim the replacement warranty?',
    'Kirim foto kerusakan dan bukti beli ke WhatsApp dalam 12 bulan. Jika rusak karena pemakaian wajar, kami tukar baru.': 'Send a photo of the damage and your proof of purchase via WhatsApp within 12 months. If it broke from normal use, we\u2019ll replace it with a new one.',
    'Bagaimana memilih ukuran carrier dan sepatu?': 'How do I choose a backpack and shoe size?',
    'Carrier 40–50 liter untuk 2–3 hari, 60 liter ke atas untuk lebih lama. Sepatu: beri ruang sekitar 1 cm di ujung jari.': '40–50 liter backpacks for 2–3 days, 60 liters or more for longer trips. Shoes: leave about 1 cm of room at the toes.',
    'Bagaimana merawat peralatan setelah dipakai mendaki?': 'How do I care for my gear after a hike?',
    'Bilas lumpur dengan air bersih, lalu keringkan di tempat teduh. Jangan disimpan dalam keadaan basah.': 'Rinse off mud with clean water, then dry in the shade. Don\u2019t store it wet.',
    /* ===== teks dari script.js ===== */
    'Diskon': 'Sale', 'Baru': 'New',
    '+ Masukkan Keranjang': '+ Add to Cart',
    'Pilih ukuran (EU)': 'Choose size (EU)',
    'Kurangi': 'Decrease', 'Tambah': 'Increase',
    'Ditambahkan ke keranjang.': 'Added to cart.', 'Lihat keranjang': 'View cart',
    'Pilih ukuran sepatu dulu.': 'Please choose a shoe size first.',
    'Keranjang masih kosong.': 'Your cart is still empty.', 'Pilih peralatan hiking': 'Choose hiking gear',
    /* nama & deskripsi produk */
    'Carrier Lereng 60L Anti Air': 'Lereng 60L Waterproof Backpack',
    'Carrier 60 liter anti air dengan punggung empuk untuk pendakian 3 hari atau lebih.': '60-liter waterproof backpack with a padded back for hikes of 3 days or more.',
    'Tenda Kabut Dome 2 Orang Double Layer': 'Kabut Dome Tent, 2-Person Double Layer',
    'Tenda dome double layer untuk 2 orang, tahan angin dan hujan.': 'Double-layer dome tent for 2 people, wind and rain resistant.',
    'Sepatu Jejak Waterproof': 'Jejak Waterproof Hiking Shoes',
    'Sepatu gunung waterproof dengan sol bergerigi untuk jalur basah dan berbatu.': 'Waterproof mountain shoes with a lugged sole for wet and rocky trails.',
    'Trekking Pole Carbon Lipat Puncak': 'Puncak Foldable Carbon Trekking Pole',
    'Trekking pole carbon 3 segmen yang ringan dan mudah dilipat.': 'Lightweight 3-section carbon trekking pole that folds easily.',
    'Daypack Embun 25L Ringan': 'Embun 25L Lightweight Daypack',
    'Daypack 25 liter ringan untuk pendakian tektok.': 'Lightweight 25-liter daypack for up-and-back day climbs.',
    'Tenda Kabut Ultralight 1 Orang': 'Kabut Ultralight 1-Person Tent',
    'Tenda ultralight 1 orang yang ringkas saat dilipat.': 'Ultralight 1-person tent that packs down small.',
    'Sepatu Jejak Trail Low Cut': 'Jejak Trail Low-Cut Shoes',
    'Sepatu trail low cut ringan untuk jalur landai.': 'Lightweight low-cut trail shoes for gentle trails.',
    'Jaket Fajar Windproof Ringan': 'Fajar Lightweight Windproof Jacket',
    'Jaket windproof ringan yang mudah dilipat.': 'Lightweight windproof jacket that folds up easily.',
    'Jaket Fajar Gunung Hangat': 'Fajar Warm Mountain Jacket',
    'Jaket hangat untuk suhu dingin di area puncak.': 'Warm jacket for cold temperatures near the summit.',
    'Trekking Pole Aluminium Puncak': 'Puncak Aluminium Trekking Pole',
    'Trekking pole aluminium kokoh dengan harga terjangkau.': 'Sturdy aluminium trekking pole at an affordable price.',
    'Sleeping Bag Senja Polar 0°C': 'Senja Polar 0°C Sleeping Bag',
    'Sleeping bag polar yang hangat sampai sekitar 0°C.': 'Fleece sleeping bag that stays warm down to about 0°C.',
    'Sleeping Bag Senja Ultralight': 'Senja Ultralight Sleeping Bag',
    'Sleeping bag ultralight yang ringkas saat dilipat.': 'Ultralight sleeping bag that packs down small.'
  };
  Object.assign(D, {
 "← Kembali ke Produk": "← Back to Products",
 "Produk Lainnya": "Other Products",
 "Keunggulan": "Highlights",
 "Cocok untuk": "Best for",
 "Perawatan": "Care",
 "Info": "Info",
 "Kode produk": "Product code",
 "Garansi": "Warranty",
 "Tukar baru 12 bulan": "12-month replacement",
 "Pengiriman": "Shipping",
 "1 hari kerja setelah bayar": "1 business day after payment",
 "Pembayaran": "Payment",
 "QRIS atau WhatsApp": "QRIS or WhatsApp",
 "halo@contoh-domain-anda.com": "halo@contoh-domain-anda.com",
 "Terlaris": "Best seller",
 "Ultralight": "Ultralight",
 "Ringkas saat dilipat": "Packs down small",
 "Hemat ruang di carrier": "Saves space in your backpack",
 "Untuk pendaki yang mengutamakan bawaan ringan.": "For hikers who prioritize a light load.",
 "Angin-anginkan setelah dipakai dan simpan dalam keadaan kering.": "Air it out after use and store it dry.",
 "Bahan polar": "Fleece material",
 "Hangat sampai sekitar 0°C": "Warm down to about 0°C",
 "Nyaman untuk tidur di tenda": "Comfortable for sleeping in a tent",
 "Untuk berkemah di gunung bersuhu dingin.": "For camping in cold mountain temperatures.",
 "Bahan aluminium": "Aluminium material",
 "Kokoh": "Sturdy",
 "Harga terjangkau": "Affordable price",
 "Untuk pemula yang mencari tongkat pertama.": "For beginners looking for their first trekking pole.",
 "Lap tiap segmen dan keringkan sebelum disimpan.": "Wipe each section and dry it before storing.",
 "Hangat": "Warm",
 "Untuk suhu dingin": "For cold temperatures",
 "Cocok sebagai lapisan penahan dingin": "Works well as an insulating layer",
 "Untuk area puncak dan malam di tempat berkemah.": "For summit areas and nights at the campsite.",
 "Ikuti petunjuk cuci pada label, lalu keringkan di tempat teduh.": "Follow the washing instructions on the label, then dry in the shade.",
 "Windproof": "Windproof",
 "Ringan": "Lightweight",
 "Mudah dilipat": "Easy to fold",
 "Untuk menahan angin saat berjalan di jalur terbuka.": "To block the wind when walking on open trails.",
 "Model low cut": "Low-cut design",
 "Untuk jalur landai": "For gentle trails",
 "Untuk hiking santai dan jalur yang tidak terlalu terjal.": "For casual hiking and trails that aren’t too steep.",
 "Sikat lumpur, lap bagian dalam, lalu angin-anginkan. Jangan dijemur di bawah terik.": "Brush off mud, wipe the inside, then let it air out. Don’t dry it in harsh direct sun.",
 "Untuk 1 orang": "For 1 person",
 "Untuk pendaki solo yang ingin bawaan ringan.": "For solo hikers who want a light load.",
 "Bersihkan tanah, keringkan kain dan pasak sepenuhnya sebelum dilipat.": "Clean off dirt and dry the fabric and pegs completely before folding.",
 "Kapasitas 25 liter": "25-liter capacity",
 "Ringkas untuk bawaan harian": "Compact for daily carry",
 "Untuk pendakian tektok (pulang-pergi tanpa menginap).": "For up-and-back day hikes (return the same day, no overnight stay).",
 "Kosongkan tas, lap atau bilas kotorannya, lalu keringkan di tempat teduh.": "Empty the bag, wipe or rinse off the dirt, then dry it in the shade.",
 "Bahan carbon": "Carbon material",
 "3 segmen, mudah dilipat": "3 sections, easy to fold",
 "Untuk pendaki yang ingin tongkat ringan untuk perjalanan panjang.": "For hikers who want a lightweight pole for long trips.",
 "Waterproof": "Waterproof",
 "Sol bergerigi": "Lugged sole",
 "Untuk jalur basah dan berbatu": "For wet and rocky trails",
 "Untuk jalur licin, berlumpur, atau berbatu.": "For slippery, muddy, or rocky trails.",
 "Muat 2 orang": "Fits 2 people",
 "Double layer": "Double layer",
 "Tahan angin dan hujan": "Wind and rain resistant",
 "Untuk berkemah berdua di gunung.": "For camping for two in the mountains.",
 "Kapasitas 60 liter": "60-liter capacity",
 "Bahan anti air": "Waterproof material",
 "Punggung empuk": "Padded back",
 "Untuk pendakian 3 hari atau lebih dengan bawaan banyak.": "For hikes of 3 days or more with a lot of gear.",
 "Panduan Mendaki": "Hiking Guides",
 "Peralatan Hiking Pemula": "Beginner Hiking Gear",
 "Breadcrumb": "Breadcrumb",
 "Daftar isi": "Table of contents",
 "Siap melengkapi peralatan hiking pemula Anda?": "Ready to complete your beginner hiking gear?",
 "Semua produk bergaransi tukar baru dan bisa dibayar dengan QRIS.": "All products come with a replacement warranty and can be paid for with QRIS.",
 "Baca selengkapnya →": "Read more →",
 "Peralatan Hiking Pemula: Daftar Lengkap | Alterra": "Beginner Hiking Gear: Complete Checklist | Alterra",
 "Panduan Mendaki Gunung: Artikel dan Tips Hiking | Alterra": "Mountain Hiking Guides: Articles and Hiking Tips | Alterra",
 "Sepatu gunung dan carrier di hutan: inti peralatan hiking pemula": "Hiking shoes and backpack in the forest: the core of beginner hiking gear",
 "Daftar peralatan hiking pemula: carrier, sepatu gunung, dan tenda": "Beginner hiking gear checklist: backpack, hiking shoes, and tent",
 "Daftar peralatan hiking pemula": "Beginner hiking gear checklist",
 "Pendaki menyambut matahari terbit setelah membaca panduan mendaki gunung": "Hiker greeting the sunrise after reading the mountain hiking guide",
 "Pendaki membaca panduan mendaki gunung sebelum menyusuri jalur pegunungan": "Hiker reading the mountain hiking guide before heading onto a mountain trail",
 "Sepatu gunung dan carrier di hutan, contoh peralatan hiking pemula": "Hiking shoes and backpack in the forest, an example of beginner hiking gear",
 "Rak carrier berbagai warna dan ukuran di toko Alterra": "Racks of backpacks in various colors and sizes at the Alterra store",
 "Carrier gunung hijau": "Green hiking backpack",
 "Sepatu gunung hijau Alterra": "Green Alterra hiking shoes",
 "Sepatu gunung cokelat": "Brown hiking shoes",
 "Pendaki membawa carrier yang sudah dikemas rapi": "Hiker carrying a neatly packed backpack",
 "Carrier terisi rapi": "Neatly packed backpack"
});

  /* terjemahan blok artikel (kunci: TAG|teks tanpa markup -> HTML Inggris) */
  var HB = {
 "P|Panduan Mendaki": "Hiking Guides",
 "H1|Peralatan Hiking Pemula: Daftar Lengkap dan Tips Memilihnya": "Beginner Hiking Gear: A Complete Checklist and Buying Tips",
 "P|Tim Alterra • 6 Desember 2026 • 5 menit baca": "<span itemprop=\"author\">Tim Alterra</span> • <time datetime=\"2026-12-06\" itemprop=\"datePublished\">December 6, 2026</time> • 5 min read",
 "FIGCAPTION|Carrier, sepatu gunung, dan tenda adalah inti peralatan hiking pemula.": "Backpack, hiking shoes, and tent are the core of beginner hiking gear.",
 "P|Memilih peralatan hiking pemula sering membuat bingung. Pilihan produk sangat banyak, dan harganya pun beragam. Karena itu, banyak pendaki baru membeli barang yang tidak perlu. Sebagian lagi justru melewatkan perlengkapan yang penting. Artikel ini membahas daftar peralatan hiking pemula yang benar-benar Anda butuhkan, lengkap dengan tips memilihnya.": "Choosing <strong>beginner hiking gear</strong> can be confusing. There are so many products, and prices vary widely. As a result, many new hikers buy things they don’t need, while others skip essential equipment. This article covers the beginner hiking gear you actually need, along with tips for choosing it.",
 "P|Daftar ini cocok untuk pendakian 1 sampai 3 hari di gunung seperti Prau, Semeru, atau Rinjani. Selain itu, setiap bagian memuat alasan pemilihan, jadi Anda tidak perlu membeli secara asal.": "This list suits 1- to 3-day hikes on mountains such as Prau, Semeru, or Rinjani. Each section also explains why an item matters, so you don’t have to buy blindly.",
 "LI|Mengapa Anda perlu cermat memilih peralatan hiking pemula": "<a href=\"#mengapa\">Why you need to choose beginner hiking gear carefully</a>",
 "LI|Daftar peralatan hiking pemula yang wajib Anda bawa": "<a href=\"#daftar\">The beginner hiking gear you must bring</a>",
 "LI|Perlengkapan keselamatan untuk pendaki baru": "<a href=\"#keselamatan\">Safety equipment for new hikers</a>",
 "LI|Tips memilih peralatan hiking pemula sesuai anggaran": "<a href=\"#anggaran\">Tips for choosing beginner hiking gear on a budget</a>",
 "LI|Kesalahan umum saat membeli perlengkapan": "<a href=\"#kesalahan\">Common mistakes when buying gear</a>",
 "LI|Kesimpulan": "<a href=\"#kesimpulan\">Conclusion</a>",
 "H2|Mengapa Anda perlu cermat memilih peralatan hiking pemula": "Why you need to choose beginner hiking gear carefully",
 "P|Gunung berbeda dengan taman kota. Suhu bisa turun drastis, jalur sering licin, dan sinyal ponsel mudah hilang. Oleh karena itu, peralatan hiking pemula harus kuat, ringan, dan sesuai kebutuhan.": "Mountains are not city parks. Temperatures can drop sharply, trails are often slippery, and phone signal is easily lost. That is why beginner hiking gear must be durable, lightweight, and right for your needs.",
 "P|Peralatan yang tepat membuat pendakian lebih aman. Tubuh pun tidak cepat lelah, sehingga perjalanan terasa nyaman. Sebaliknya, barang murah yang rusak di tengah jalur bisa membahayakan Anda. Menurut ulasan tentang pendakian gunung di Wikipedia, persiapan yang baik adalah kunci keselamatan di alam terbuka.": "The right gear makes a hike safer. Your body doesn’t tire as quickly, so the trip feels comfortable. On the other hand, cheap gear that breaks halfway along the trail can put you at risk. According to <a href=\"https://id.wikipedia.org/wiki/Pendakian_gunung\" target=\"_blank\" rel=\"noopener\">Wikipedia’s overview of mountaineering (in Indonesian)</a>, good preparation is the key to staying safe outdoors.",
 "H2|Daftar peralatan hiking pemula yang wajib Anda bawa": "The beginner hiking gear you must bring",
 "P|Berikut enam perlengkapan utama. Urutannya dimulai dari yang paling berpengaruh pada kenyamanan Anda.": "Here are six essential items, starting with those that most affect your comfort.",
 "H3|1. Carrier atau tas gunung": "1. Backpack",
 "P|Carrier menampung semua barang Anda. Untuk pendakian 2 sampai 3 hari, pilih kapasitas 40 sampai 50 liter. Jika lebih lama, gunakan 60 liter. Pastikan punggung tas empuk dan sabuk pinggangnya bisa diatur. Lihat pilihan tas gunung kami.": "Your backpack carries everything you own on the trail. For 2- to 3-day hikes, choose a 40 to 50 liter capacity; for longer trips, go for 60 liters. Make sure the back panel is padded and the hip belt is adjustable. See our <a href=\"produk.html?cat=tas\">backpacks</a>.",
 "H3|2. Sepatu gunung": "2. Hiking shoes",
 "P|Sepatu menentukan kenyamanan sepanjang jalur. Pilih sol bergerigi agar Anda tidak tergelincir di tanah basah. Selain itu, pilih bahan waterproof. Beri ruang sekitar 1 cm di depan jari kaki. Cek koleksi sepatu gunung kami.": "Shoes decide your comfort along the whole trail. Choose a lugged sole so you don’t slip on wet ground, and pick waterproof material. Leave about 1 cm of room in front of your toes. Check out our <a href=\"produk.html?cat=sepatu\">hiking shoes</a>.",
 "H3|3. Tenda dan sleeping bag": "3. Tent and sleeping bag",
 "P|Tenda double layer menahan hujan dan angin dengan baik. Untuk dua orang, pilih tenda berkapasitas 2 sampai 3 orang agar lebih lega. Sleeping bag juga penting, karena suhu malam di puncak bisa mendekati 0°C. Temukan tenda dan sleeping bag di toko kami.": "A double-layer tent keeps rain and wind out well. For two people, choose a tent that fits 2 to 3 so you have more room. A sleeping bag matters too, because night temperatures at the summit can approach 0°C. Find <a href=\"produk.html?cat=tenda\">tents</a> and <a href=\"produk.html?cat=sleeping\">sleeping bags</a> in our store.",
 "H3|4. Jaket dan pakaian berlapis": "4. Jacket and layered clothing",
 "P|Gunakan sistem berlapis. Lapisan pertama menyerap keringat. Lapisan kedua menahan dingin. Lapisan luar melindungi dari angin dan hujan. Hindari kaos katun karena lama kering. Pilih jaket outdoor yang ringan dan windproof.": "Use a layering system. The first layer wicks sweat, the second keeps the cold out, and the outer layer protects you from wind and rain. Avoid cotton T-shirts because they dry slowly. Choose a lightweight, windproof <a href=\"produk.html?cat=jaket\">outdoor jacket</a>.",
 "H3|5. Headlamp": "5. Headlamp",
 "P|Headlamp membuat kedua tangan Anda tetap bebas. Pilih yang terang minimal 200 lumen. Jangan lupa membawa baterai cadangan, terutama untuk pendakian malam.": "A headlamp keeps both hands free. Choose one that is at least 200 lumens bright. Don’t forget spare batteries, especially for night hikes.",
 "H3|6. Trekking pole": "6. Trekking poles",
 "P|Trekking pole mengurangi beban pada lutut, terutama saat turun. Pilih yang ringan dan mudah dilipat. Kami menyediakan trekking pole carbon dan aluminium.": "Trekking poles reduce the load on your knees, especially on the way down. Choose ones that are lightweight and easy to fold. We offer carbon and aluminium <a href=\"produk.html?cat=pole\">trekking poles</a>.",
 "H2|Perlengkapan keselamatan untuk pendaki baru": "Safety equipment for new hikers",
 "P|Pendaki pemula sering melupakan perlengkapan keselamatan. Padahal, fungsinya sangat besar saat keadaan darurat. Masukkan item berikut ke dalam daftar peralatan hiking pemula Anda:": "Beginner hikers often forget safety gear, yet it matters a great deal in an emergency. Add the following items to your beginner hiking gear list:",
 "LI|Kotak P3K lengkap dengan obat pribadi": "A complete first-aid kit with your personal medication",
 "LI|Jas hujan atau ponco": "Rain jacket or poncho",
 "LI|Botol air minimal 2 liter": "Water bottle, at least 2 liters",
 "LI|Peluit dan senter cadangan": "Whistle and a spare flashlight",
 "LI|Power bank dan kabel": "Power bank and cable",
 "LI|Kompor mini dan nesting": "Mini stove and cooking set",
 "P|Selain itu, bawa fotokopi identitas dan surat izin pendakian. Petugas basecamp biasanya memeriksa keduanya.": "Also bring a photocopy of your ID and your climbing permit. Basecamp officers usually check both.",
 "H2|Tips memilih peralatan hiking pemula sesuai anggaran": "Tips for choosing beginner hiking gear on a budget",
 "P|Anggaran terbatas bukan alasan untuk menunda mendaki. Anda hanya perlu menentukan prioritas.": "A limited budget is no reason to put off hiking. You just need to set priorities.",
 "LI|Utamakan sepatu, carrier, dan jaket. Ketiganya langsung memengaruhi keselamatan dan kenyamanan.": "<b>Prioritize shoes, backpack, and jacket.</b> All three directly affect your safety and comfort.",
 "LI|Sewa barang mahal lebih dulu. Tenda dan sleeping bag bisa Anda sewa sebelum memutuskan membeli.": "<b>Rent expensive items first.</b> You can rent a tent and sleeping bag before deciding to buy.",
 "LI|Pilih produk bergaransi. Garansi tukar baru melindungi Anda jika barang rusak karena pemakaian wajar.": "<b>Choose products with a warranty.</b> A replacement warranty protects you if an item breaks from normal use.",
 "LI|Periksa bahan, bukan hanya diskon. Harga murah tidak berguna jika jahitan mudah lepas.": "<b>Check the materials, not just the discount.</b> A low price is useless if the stitching comes apart easily.",
 "P|Dengan cara ini, peralatan hiking pemula Anda tetap lengkap tanpa menguras tabungan.": "This way, your beginner hiking gear stays complete without draining your savings.",
 "H2|Kesalahan umum saat membeli perlengkapan": "Common mistakes when buying gear",
 "P|Pertama, banyak pemula membawa terlalu banyak barang. Idealnya, berat carrier tidak lebih dari 20 sampai 25 persen berat badan Anda. Kedua, sebagian orang langsung memakai sepatu baru di gunung. Akibatnya, kaki lecet di tengah jalur. Biasakan sepatu baru dengan berjalan santai selama beberapa minggu.": "First, many beginners pack too much. Ideally, your backpack should weigh no more than 20 to 25 percent of your body weight. Second, some people wear brand-new shoes straight onto the mountain, and end up with blisters halfway along the trail. Break in new shoes by walking casually for a few weeks.",
 "P|Ketiga, pemula sering mengabaikan prakiraan cuaca. Padahal, cuaca menentukan jenis jaket dan tenda yang harus Anda bawa. Karena itu, selalu periksa cuaca sehari sebelum berangkat.": "Third, beginners often ignore the weather forecast, even though the weather decides which jacket and tent you need. Always check the weather the day before you leave.",
 "H2|Kesimpulan": "Conclusion",
 "P|Peralatan hiking pemula tidak harus mahal, tetapi harus tepat. Mulailah dari carrier, sepatu, dan jaket. Setelah itu, lengkapi dengan tenda, sleeping bag, headlamp, dan perlengkapan keselamatan. Dengan persiapan yang matang, pendakian pertama Anda akan lebih aman dan menyenangkan.": "Beginner hiking gear doesn’t have to be expensive, but it has to be right. Start with a backpack, shoes, and a jacket. Then add a tent, sleeping bag, headlamp, and safety equipment. With solid preparation, your first hike will be safer and more enjoyable.",
 "P|Ada pertanyaan soal ukuran atau pilihan produk? Hubungi admin kami lewat WhatsApp.": "Have questions about sizes or choosing a product? <a href=\"kontak.html\">Contact our admin</a> via WhatsApp.",
 "H1|Panduan Mendaki Gunung untuk Pemula": "Mountain Hiking Guide for Beginners",
 "P|Artikel praktis dari tim Alterra Outdoor Gear seputar peralatan dan persiapan hiking.": "Practical articles from the Alterra Outdoor Gear team on hiking equipment and preparation.",
 "H2|Mendaki gunung terasa lebih aman jika Anda siap.": "Hiking a mountain feels safer when you’re prepared.",
 "P|Karena itu, kami menulis panduan mendaki gunung yang mudah dipahami pemula. Setiap artikel membahas satu topik, mulai dari memilih carrier sampai cara menyusun isinya.": "That is why we wrote this <strong>mountain hiking guide</strong> in plain language for beginners. Each article covers one topic, from choosing a backpack to organizing what goes inside it.",
 "P|Mulailah dari artikel pertama, lalu lanjutkan sesuai kebutuhan Anda. Setelah itu, lihat produk peralatan hiking kami atau hubungi admin jika ingin bertanya.": "Start with the first article, then continue based on your needs. After that, browse our <a href=\"produk.html\">hiking gear</a> or <a href=\"kontak.html\">contact our admin</a> if you have questions.",
 "H2|Artikel terbaru": "Latest articles",
 "H3|Peralatan Hiking Pemula: Daftar Lengkap": "<a href=\"peralatan-hiking-pemula.html\">Beginner Hiking Gear: A Complete Checklist</a>",
 "P|Daftar lengkap carrier, sepatu, tenda, dan perlengkapan keselamatan yang wajib dibawa pendaki pemula.": "A complete list of backpacks, shoes, tents, and safety equipment every beginner hiker should bring.",
 "H3|Cara Memilih Carrier Gunung": "<a href=\"cara-memilih-carrier-gunung.html\">How to Choose a Hiking Backpack</a>",
 "P|Kapasitas, ukuran punggung, dan fitur penting agar carrier terasa nyaman di punggung.": "Capacity, back length, and the key features that make a backpack comfortable to carry.",
 "H3|Cara Memilih Sepatu Gunung": "<a href=\"cara-memilih-sepatu-gunung.html\">How to Choose Hiking Shoes</a>",
 "P|Jenis, ukuran, bahan, dan sol sepatu yang tepat agar kaki tidak lecet dan aman di jalur licin.": "The right type, size, material, and sole so your feet don’t blister and you stay safe on slippery trails.",
 "H3|Cara Packing Carrier untuk Naik Gunung": "<a href=\"cara-packing-carrier.html\">How to Pack Your Backpack for a Mountain Hike</a>",
 "P|Urutan barang dari bawah ke atas dan pembagian berat agar carrier terasa lebih ringan.": "The order of items from bottom to top and how to distribute weight so your backpack feels lighter.",
 "H2|Mengapa membaca panduan mendaki gunung sebelum berangkat": "Why read a mountain hiking guide before you set off",
 "P|Persiapan yang baik mengurangi risiko di jalur. Selain itu, Anda tidak akan membeli barang yang sebenarnya tidak perlu. Dengan membaca panduan mendaki gunung lebih dulu, Anda bisa menyusun daftar belanja sesuai anggaran.": "Good preparation reduces risk on the trail. You also won’t buy things you don’t really need. By reading a mountain hiking guide first, you can build a shopping list that fits your budget.",
 "P|Setiap artikel kami tulis dari pengalaman mendaki di Prau, Semeru, dan Rinjani. Karena itu, tipsnya praktis dan sudah teruji di jalur.": "We write every article from our experience hiking Prau, Semeru, and Rinjani, so the tips are practical and trail-tested."
};

  var RULES = [
    [/^Menampilkan (\d+) produk$/, 'Showing $1 products'],
    [/^(.+) \| Alterra$/, function (m) { return D[m[1]] ? D[m[1]] + ' | Alterra' : null; }],
    [/^Ukuran (\d+)$/, 'Size $1'],
    [/^Slide (\d+) dari (\d+)$/, 'Slide $1 of $2'],
    [/^Lihat detail (.+)$/, function (m) { return 'View details: ' + (D[m[1]] || m[1]); }],
    [/^Pilih ukuran sepatu (.+)$/, function (m) { return 'Choose shoe size: ' + (D[m[1]] || m[1]); }],
    [/^(\d+) produk ditemukan$/, '$1 products found'],
    [/^(\d+) produk$/, '$1 products'],
    [/^(.+) ditambahkan ke keranjang$/, function (m) { return (D[m[1]] || m[1]) + ' added to cart'; }]
  ];
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function lookup(key) {
    if (Object.prototype.hasOwnProperty.call(D, key)) return D[key];
    for (var i = 0; i < RULES.length; i++) {
      var m = key.match(RULES[i][0]);
      if (m) { var r = typeof RULES[i][1] === 'function' ? RULES[i][1](m) : key.replace(RULES[i][0], RULES[i][1]); if (r != null) return r; }
    }
    return null;
  }

  /* ---------- PENERJEMAH ---------- */
  var ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
  var ATTR_SEL = '[placeholder],[aria-label],[alt],[title]';
  var missing = {};
  var origTitle = null;

  function skipNode(n) {
    var p = n.parentNode;
    if (!p) return true;
    var t = p.nodeName;
    if (t === 'SCRIPT' || t === 'STYLE' || t === 'NOSCRIPT' || t === 'TEXTAREA') return true;
    if (p.closest && p.closest('[data-nt]')) return true;
    for (var a = p; a && a !== document.body; a = a.parentNode) if (a.__hbt !== undefined) return true;
    return false;
  }
  var BLOCK_SEL = 'p,li,h1,h2,h3,figcaption';
  function trBlock(el) {
    if (el.__hbt !== undefined && el.innerHTML === el.__hbt) return;
    var out = HB[el.tagName + '|' + norm(el.textContent)];
    if (out == null) return;
    el.__hbo = el.innerHTML;
    el.innerHTML = out;
    el.__hbt = el.innerHTML;
  }
  function trBlocks(n) {
    var list = [];
    if (n.matches && n.matches(BLOCK_SEL)) list.push(n);
    var q = n.querySelectorAll ? n.querySelectorAll(BLOCK_SEL) : [];
    for (var i = 0; i < q.length; i++) list.push(q[i]);
    list.forEach(function (el) { if (el.isConnected) trBlock(el); });
  }
  function revertBlocks(n) {
    var q = n.querySelectorAll(BLOCK_SEL);
    for (var i = 0; i < q.length; i++) {
      var el = q[i];
      if (el.__hbt === undefined) continue;
      if (el.innerHTML === el.__hbt) el.innerHTML = el.__hbo;
      delete el.__hbt; delete el.__hbo;
    }
  }
  function textNodes(rootNode, fn) {
    var w = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(fn);
  }
  function trText(node) {
    if (skipNode(node)) return;
    var v = node.nodeValue;
    if (!v || !/\S/.test(v)) return;
    if (node.__t !== undefined && v === node.__t) return;
    var key = norm(v), out = lookup(key);
    if (out == null) {
      if (/[A-Za-z]{3,}/.test(key) && !/^Rp/.test(key)) missing[key] = 1;
      return;
    }
    var lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
    if (/^[,.;:!?)]/.test(out)) lead = '';
    var res = lead + out + trail;
    node.__o = v; node.__t = res; node.nodeValue = res;
  }
  function trAttrs(el) {
    if (el.closest && el.closest('[data-nt]')) return;
    ATTRS.forEach(function (a) {
      var v = el.getAttribute(a);
      if (!v) return;
      var rec = el.__a && el.__a[a];
      if (rec && v === rec.t) return;
      var out = lookup(norm(v));
      if (out == null) return;
      el.__a = el.__a || {};
      el.__a[a] = { o: v, t: out };
      el.setAttribute(a, out);
    });
  }
  function trTree(n) {
    if (n.nodeType === 3) { trText(n); return; }
    if (n.nodeType !== 1) return;
    trBlocks(n);
    textNodes(n, trText);
    if (n.matches && n.matches(ATTR_SEL)) trAttrs(n);
    var els = n.querySelectorAll ? n.querySelectorAll(ATTR_SEL) : [];
    for (var i = 0; i < els.length; i++) trAttrs(els[i]);
  }
  function revertTree(n) {
    revertBlocks(n);
    textNodes(n, function (node) {
      if (node.__t !== undefined && node.nodeValue === node.__t) node.nodeValue = node.__o;
      delete node.__t; delete node.__o;
    });
    var els = n.querySelectorAll(ATTR_SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.__a) continue;
      for (var a in el.__a) if (el.getAttribute(a) === el.__a[a].t) el.setAttribute(a, el.__a[a].o);
      delete el.__a;
    }
  }

  var mo = null;
  function observe() {
    if (!mo) {
      mo = new MutationObserver(function (list) {
        if (lang !== 'en') return;
        mo.disconnect();
        list.forEach(function (m) {
          if (m.type === 'characterData') trText(m.target);
          else if (m.type === 'attributes') trAttrs(m.target);
          else for (var i = 0; i < m.addedNodes.length; i++) trTree(m.addedNodes[i]);
        });
        start();
      });
    }
    start();
  }
  function start() {
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  function applyLang(announce) {
    root.lang = lang;
    if (lang === 'en') {
      if (origTitle === null) origTitle = document.title;
      if (mo) mo.disconnect();
      trTree(document.body);
      var t = lookup(norm(origTitle));
      if (t) document.title = t;
      observe();
      setTimeout(function () {
        var k = Object.keys(missing);
        if (k.length && window.console) console.info('[Alterra] Teks belum ada di kamus (tetap Indonesia):', k);
      }, 1500);
    } else {
      if (mo) mo.disconnect();
      revertTree(document.body);
      if (origTitle !== null) document.title = origTitle;
    }
    refreshUI();
  }

  /* ---------- TOMBOL ---------- */
  var FLAG_ID = '<svg viewBox="0 0 30 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="30" height="15" fill="#e70011"/><rect y="15" width="30" height="15" fill="#fff"/></svg>';
  var FLAG_EN = '<svg viewBox="0 0 30 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="30" height="30" fill="#012169"/><path d="M0 0L30 30M30 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0L30 30M30 0L0 30" stroke="#c8102e" stroke-width="2.4"/><path d="M15 0V30M0 15H30" stroke="#fff" stroke-width="10"/><path d="M15 0V30M0 15H30" stroke="#c8102e" stroke-width="6"/></svg>';
  var MOON = '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var SUN = '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var btnId, btnEn, btnTheme;

  function mk(cls, html) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = cls || ''; b.innerHTML = html;
    return b;
  }
  function refreshUI() {
    if (!btnTheme) return;
    var en = lang === 'en';
    btnId.classList.toggle('on', !en); btnEn.classList.toggle('on', en);
    btnId.setAttribute('aria-pressed', String(!en)); btnEn.setAttribute('aria-pressed', String(en));
    btnId.setAttribute('aria-label', en ? 'Indonesian' : 'Bahasa Indonesia');
    btnEn.setAttribute('aria-label', en ? 'English' : 'Bahasa Inggris');
    btnId.title = btnId.getAttribute('aria-label'); btnEn.title = btnEn.getAttribute('aria-label');
    var dark = theme === 'dark';
    var lbl = en ? (dark ? 'Switch to light mode' : 'Switch to dark mode') : (dark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
    btnTheme.setAttribute('aria-label', lbl); btnTheme.title = lbl;
    btnTheme.setAttribute('aria-pressed', String(dark));
  }
  function buildUI() {
    var host = document.querySelector('.icons') || document.querySelector('.head');
    if (!host || document.querySelector('.lang-sw')) return;
    var sw = document.createElement('div');
    sw.className = 'lang-sw'; sw.setAttribute('role', 'group'); sw.setAttribute('data-nt', '');
    btnId = mk('', FLAG_ID); btnEn = mk('', FLAG_EN);
    btnId.addEventListener('click', function () { setLang('id'); });
    btnEn.addEventListener('click', function () { setLang('en'); });
    sw.appendChild(btnId); sw.appendChild(btnEn);
    btnTheme = mk('theme-btn', MOON + SUN);
    btnTheme.setAttribute('data-nt', '');
    btnTheme.addEventListener('click', toggleTheme);
    host.insertBefore(btnTheme, host.firstChild);
    host.insertBefore(sw, host.firstChild);
    refreshUI();
  }
  function setLang(l) {
    if (l === lang) return;
    lang = l; save(KL, l); applyLang();
  }
  function toggleTheme() {
    var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm) { root.classList.add('theme-anim'); setTimeout(function () { root.classList.remove('theme-anim'); }, 350); }
    theme = theme === 'dark' ? 'light' : 'dark';
    save(KT, theme); applyTheme(); refreshUI();
  }

  function init() {
    applyTheme();
    buildUI();
    if (lang === 'en') applyLang(); else root.lang = 'id';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();