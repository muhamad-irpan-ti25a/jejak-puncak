/* ==========================================================
   DATA PENDAKIAN — EDIT FILE INI SAJA UNTUK MENGGANTI ISI WEB
   Semua isi di bawah hanyalah CONTOH. Ganti dengan datamu sendiri.
   ========================================================== */

const SITE = {
  brand: "Jejak Puncak",          // nama situs (dua kata: kata kedua tampil miring)
  motto: "Setiap perjalanan meninggalkan kenangan."
};

const PROFILE = {
  name: "Nama Kamu",
  location: "Indonesia",
  since: 2019,
  heroLines: ["Setiap puncak", "menyimpan satu", "cerita."],
  heroSub: "Arsip pribadi gunung-gunung yang pernah kudaki: jalur, foto, catatan, dan hal-hal kecil yang kubawa pulang.",
  statement: "Gunung bukan sekadar tujuan. Ia tempat aku belajar melangkah pelan, bertahan saat lelah, dan pulang dengan cerita yang tak habis dibagi.",
  bio: [
    "Aku mulai mendaki tahun 2019 dari sebuah bukit sabana yang ramai, hanya karena ingin melihat matahari terbit dari tempat yang lebih tinggi. Sejak itu, setiap akhir pekan panjang terasa seperti undangan.",
    "Situs ini adalah catatan pribadiku. Bukan untuk memamerkan jumlah puncak, tapi supaya jalur, wajah teman seperjalanan, dan dinginnya subuh tidak hilang begitu saja."
  ],
  quote: "Puncak hanyalah setengah perjalanan. Setengahnya lagi adalah pulang dengan selamat.",
  gear: ["Carrier 60L", "Tenda dome 2P", "Sleeping bag -5°C", "Matras gulung", "Kompor & nesting", "Headlamp", "Jaket windproof", "Trekking pole", "Power bank", "P3K"],
  instagram: "https://instagram.com/",
  github: "https://github.com/",
  email: "kamu@email.com",
  photo: ""   // contoh: "img/aku.jpg" (kosong = ilustrasi otomatis)
};

/*
  Isi tiap pendakian:
  slug        : nama untuk alamat halaman (huruf kecil, tanpa spasi)
  name        : nama gunung
  region, province, elevation (mdpl)
  date        : "YYYY-MM-DD"
  route       : jalur / basecamp
  distance    : total km pulang-pergi
  duration    : mis. "2 hari 1 malam"
  difficulty  : "Mudah" | "Sedang" | "Sulit"
  lat, lng    : koordinat (untuk peta)
  companions  : teman pendakian
  hue         : 0-360, warna dasar ilustrasi otomatis
  story       : ringkasan 1-2 kalimat
  journal     : daftar paragraf catatan lengkap (opsional)
  highlights  : 2-3 hal paling berkesan
  checkpoints : [nama pos, ketinggian mdpl, km dari basecamp] untuk grafik profil
  photos      : ["img/semeru-1.jpg", ...]  (kosong [] = ilustrasi otomatis)
  captions    : keterangan tiap foto (opsional, urutannya sama dengan photos)
*/
const HIKES = [
  {
    slug: "semeru", name: "Semeru", region: "Lumajang", province: "Jawa Timur",
    elevation: 3676, date: "2024-08-17", route: "Ranu Pani", distance: 38,
    duration: "3 hari 2 malam", difficulty: "Sulit",
    lat: -8.108, lng: 112.922, companions: "5 orang", hue: 18,
    story: "Atap Pulau Jawa. Pasir Mahameru yang melelahkan dibayar upacara 17 Agustus di ketinggian.",
    journal: [
      "Dari Ranu Pani kami berjalan pelan menuju Ranu Kumbolo. Danau itu diam dan dingin, dan di tepinya tenda-tenda kecil menunggu pagi. Tanjakan Cinta ternyata tidak seromantis namanya, tapi menoleh ke belakang selalu membuat lelah terasa sepadan.",
      "Dini hari dari Kalimati, pasir Mahameru menelan setiap langkah. Dua langkah naik, satu langkah merosot. Kami sampai di puncak bertepatan dengan 17 Agustus, dan bendera kecil dari tas seorang teman berkibar tepat saat matahari muncul."
    ],
    highlights: ["Upacara 17 Agustus di puncak", "Ranu Kumbolo saat fajar", "Letusan kecil Jonggring Saloka dari kejauhan"],
    checkpoints: [["Ranu Pani", 2100, 0], ["Ranu Kumbolo", 2400, 4.5], ["Kalimati", 2700, 10.5], ["Arcopodo", 2900, 12.5], ["Mahameru", 3676, 19]],
    photos: [], captions: []
  },
  {
    slug: "rinjani", name: "Rinjani", region: "Lombok", province: "Nusa Tenggara Barat",
    elevation: 3726, date: "2023-09-09", route: "Sembalun", distance: 42,
    duration: "3 hari 2 malam", difficulty: "Sulit",
    lat: -8.411, lng: 116.457, companions: "4 orang", hue: 200,
    story: "Danau Segara Anak yang biru dan savana Sembalun. Summit attack dini hari jadi ujian mental terbesar tahun itu.",
    journal: [
      "Sembalun menyambut dengan bukit-bukit savana yang tak ada habisnya. Kami mendirikan tenda di Plawangan dengan Segara Anak membiru jauh di bawah, seperti permata yang jatuh ke dalam kawah.",
      "Summit attack dimulai pukul dua pagi. Kerikil lepas, angin kencang, dan napas yang pendek. Di puncak, langit berwarna jingga dan Pulau Sumbawa tampak samar di timur."
    ],
    highlights: ["Segara Anak dari Plawangan", "Summit attack jam 02.00", "Sumbawa di kejauhan"],
    checkpoints: [["Sembalun", 1150, 0], ["Pos 3", 2000, 7], ["Plawangan Sembalun", 2639, 11], ["Puncak Rinjani", 3726, 17.5]],
    photos: [], captions: []
  },
  {
    slug: "merbabu", name: "Merbabu", region: "Boyolali", province: "Jawa Tengah",
    elevation: 3145, date: "2023-05-20", route: "Selo", distance: 18,
    duration: "2 hari 1 malam", difficulty: "Sedang",
    lat: -7.455, lng: 110.440, companions: "3 orang", hue: 140,
    story: "Sabana luas dengan Merapi menjulang di seberang. Sunrise terbaik yang pernah kulihat.",
    journal: [
      "Jalur Selo terbuka sejak pos kedua. Rumput sabana bergoyang pelan dan Merapi berdiri gagah di seberang, mengepulkan asap tipis seperti sedang berpikir.",
      "Kami menunggu matahari di Kenteng Songo dengan kopi yang hampir beku. Cahaya pertama menyentuh Merapi lebih dulu, baru kemudian kami."
    ],
    highlights: ["Sabana 1 & 2", "Merapi berasap di pagi hari", "Kopi beku di Kenteng Songo"],
    checkpoints: [["Basecamp Selo", 1750, 0], ["Pos 2", 2300, 2.5], ["Sabana 1", 2800, 5.5], ["Kenteng Songo", 3145, 9]],
    photos: [], captions: []
  },
  {
    slug: "ciremai", name: "Ciremai", region: "Kuningan", province: "Jawa Barat",
    elevation: 3078, date: "2022-10-08", route: "Palutungan", distance: 20,
    duration: "2 hari 1 malam", difficulty: "Sedang",
    lat: -6.892, lng: 108.400, companions: "4 orang", hue: 95,
    story: "Trek menanjak tanpa ampun, tapi hutannya syahdu. Puncak tertinggi Jawa Barat.",
    journal: [
      "Tanjakannya jujur: terus naik tanpa bonus. Tapi hutan lumutnya membuat setiap istirahat terasa seperti hadiah kecil.",
      "Kawah di puncak terasa luas dan sunyi. Kami duduk lama, tidak banyak bicara."
    ],
    highlights: ["Hutan lumut Palutungan", "Kawah ganda di puncak", "Malam sunyi di Arban"],
    checkpoints: [["Palutungan", 1100, 0], ["Cigowong", 1450, 3.5], ["Pos Arban", 2100, 6.5], ["Puncak Ciremai", 3078, 10]],
    photos: [], captions: []
  },
  {
    slug: "slamet", name: "Slamet", region: "Purbalingga", province: "Jawa Tengah",
    elevation: 3428, date: "2022-06-25", route: "Bambangan", distance: 22,
    duration: "2 hari 1 malam", difficulty: "Sulit",
    lat: -7.242, lng: 109.208, companions: "2 orang", hue: 330,
    story: "Kabut tebal dan dingin yang menusuk, tapi sepadan.",
    journal: [
      "Kabut menutup jalur sejak Pos 5. Kami berjalan dengan jarak pandang beberapa meter saja, bergantian memimpin.",
      "Di puncak, kabut tiba-tiba terbuka sebentar. Cukup untuk melihat lautan awan sebelum tertutup lagi."
    ],
    highlights: ["Lautan awan sesaat", "Jalur Bambangan yang panjang", "Teh panas di Pos 7"],
    checkpoints: [["Bambangan", 1500, 0], ["Pos 3", 2150, 4], ["Pos 5", 2800, 7.5], ["Puncak Slamet", 3428, 11]],
    photos: [], captions: []
  },
  {
    slug: "gede", name: "Gede", region: "Cianjur", province: "Jawa Barat",
    elevation: 2958, date: "2021-12-11", route: "Putri", distance: 17,
    duration: "2 hari 1 malam", difficulty: "Sedang",
    lat: -6.785, lng: 106.980, companions: "6 orang", hue: 160,
    story: "Alun-alun Suryakencana dengan edelweiss yang membentang. Pendakian pertamaku bersama komunitas.",
    journal: [
      "Jalur Putri berbatu dan lembap, tapi ramai tawa. Ini pendakian pertamaku bersama komunitas dan aku belajar betapa berbedanya berjalan bersama orang-orang yang saling menunggu.",
      "Alun-alun Suryakencana pagi itu penuh edelweiss dan kabut tipis. Kami berjalan perlahan karena tidak ada yang ingin cepat sampai."
    ],
    highlights: ["Edelweiss Suryakencana", "Air terjun Cibeureum", "Kebersamaan komunitas"],
    checkpoints: [["Gunung Putri", 1500, 0], ["Panyangcangan", 2000, 4], ["Suryakencana", 2750, 7.5], ["Puncak Gede", 2958, 9]],
    photos: [], captions: []
  },
  {
    slug: "papandayan", name: "Papandayan", region: "Garut", province: "Jawa Barat",
    elevation: 2665, date: "2020-02-15", route: "Camp David", distance: 9,
    duration: "1 hari", difficulty: "Mudah",
    lat: -7.320, lng: 107.730, companions: "7 orang", hue: 50,
    story: "Kawah belerang dan hutan mati yang fotogenik. Cocok untuk memulai.",
    journal: [
      "Aroma belerang terbawa angin dari kawah. Jalurnya landai dan ramah, cocok untuk teman yang baru pertama kali mendaki.",
      "Hutan mati dengan batang-batang pucat berdiri di tanah abu-abu. Aneh, tapi indah."
    ],
    highlights: ["Kawah belerang aktif", "Hutan mati", "Pendakian santai ramai-ramai"],
    checkpoints: [["Camp David", 2000, 0], ["Kawah", 2200, 1.5], ["Hutan Mati", 2400, 3], ["Tegal Alun", 2665, 4.5]],
    photos: [], captions: []
  },
  {
    slug: "prau", name: "Prau", region: "Wonosobo", province: "Jawa Tengah",
    elevation: 2565, date: "2019-07-13", route: "Patak Banteng", distance: 8,
    duration: "2 hari 1 malam", difficulty: "Mudah",
    lat: -7.190, lng: 109.920, companions: "4 orang", hue: 260,
    story: "Gunung pertamaku. Golden sunrise dengan Sindoro-Sumbing di kejauhan, dan semuanya dimulai dari sini.",
    journal: [
      "Aku datang dengan sepatu yang salah dan carrier yang terlalu berat. Tapi malam itu, di bawah langit penuh bintang, aku tahu aku akan kembali ke tempat setinggi ini lagi.",
      "Golden sunrise Prau membakar langit dan Sindoro-Sumbing muncul dari balik awan. Semuanya dimulai dari sini."
    ],
    highlights: ["Gunung pertamaku", "Golden sunrise", "Langit penuh bintang"],
    checkpoints: [["Patak Banteng", 1800, 0], ["Pos 2", 2100, 2], ["Puncak Prau", 2565, 4]],
    photos: [], captions: []
  }
];
