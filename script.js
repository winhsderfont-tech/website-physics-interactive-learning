/* =========================================================
   PHYSICS INTERACTIVE LEARNING — SCRIPT.JS
   Struktur:
   1. Data (Materi, Video, Quiz)
   2. State Global (in-memory, tanpa localStorage)
   3. Preloader & Init
   4. Navigasi SPA (hash routing sederhana)
   5. Navbar, Search, Floating Menu, Back to Top
   6. Dark / Light Mode
   7. Scroll Reveal Animation
   8. Render Materi (grid, filter, search, detail, bookmark)
   9. Render Video (grid, filter, modal)
   10. Simulasi Interaktif (Gaya, Berat, Arus Listrik)
   11. Kalkulator Fisika
   12. Latihan Soal / Quiz
   ========================================================= */
 
document.addEventListener('DOMContentLoaded', () => {
 
  /* ================= 1. DATA MATERI ================= */
  const materiData = [
    {
      id: 'gaya',
      icon: 'fa-arrows-left-right',
      title: 'Gaya',
      topic: 'mekanika',
      summary: 'Pengertian gaya, jenis-jenis gaya, dan tiga Hukum Newton tentang gerak.',
      penjelasan: `Gaya adalah tarikan atau dorongan yang bekerja pada suatu benda sehingga dapat mengubah
        kecepatan, arah gerak, atau bentuk benda tersebut. Gaya termasuk besaran vektor karena memiliki
        besar dan arah. Satuan gaya dalam Sistem Internasional (SI) adalah Newton (N).`,
      poin: [
        'Jenis gaya: gaya sentuh (otot, gesek, normal) dan gaya tak sentuh (gravitasi, magnet, listrik).',
        'Hukum Newton I: benda akan tetap diam atau bergerak lurus beraturan jika resultan gaya = 0 (inersia).',
        'Hukum Newton II: percepatan benda sebanding dengan gaya total dan berbanding terbalik dengan massa.',
        'Hukum Newton III: setiap aksi menimbulkan reaksi yang besarnya sama namun berlawanan arah.'
      ],
      rumus: 'F = m × a',
      rumusKet: 'F = gaya (N), m = massa (kg), a = percepatan (m/s²)',
      contoh: 'Sebuah mobil bermassa 800 kg bergerak dengan percepatan 2 m/s². Berapa gaya yang bekerja pada mobil tersebut?',
      pembahasan: 'Diketahui: m = 800 kg, a = 2 m/s². Maka F = m × a = 800 × 2 = 1600 N. Jadi gaya yang bekerja pada mobil adalah 1600 Newton.'
    },
    {
      id: 'berat',
      icon: 'fa-weight-hanging',
      title: 'Berat Benda',
      topic: 'mekanika',
      summary: 'Perbedaan massa dan berat, serta cara menghitung berat benda akibat gravitasi.',
      penjelasan: `Massa adalah ukuran banyaknya materi dalam suatu benda dan nilainya tetap di mana pun berada.
        Berat adalah gaya gravitasi yang bekerja pada suatu massa, sehingga nilainya bergantung pada
        percepatan gravitasi di lokasi tersebut. Massa diukur dalam kilogram (kg), sedangkan berat diukur
        dalam Newton (N).`,
      poin: [
        'Massa: jumlah materi penyusun benda, diukur dengan neraca, nilainya konstan.',
        'Berat: gaya gravitasi terhadap massa, diukur dengan neraca pegas/dinamometer, dapat berubah.',
        'Di bulan, berat benda lebih kecil karena percepatan gravitasi bulan lebih kecil dari bumi.'
      ],
      rumus: 'W = m × g',
      rumusKet: 'W = berat (N), m = massa (kg), g = percepatan gravitasi (≈ 9.8 m/s²)',
      contoh: 'Seorang siswa memiliki massa 50 kg. Berapa berat siswa tersebut di permukaan bumi (g = 9.8 m/s²)?',
      pembahasan: 'Diketahui: m = 50 kg, g = 9.8 m/s². Maka W = m × g = 50 × 9.8 = 490 N. Jadi berat siswa tersebut adalah 490 Newton.'
    },
    {
      id: 'arus-listrik',
      icon: 'fa-bolt',
      title: 'Arus Listrik',
      topic: 'listrik',
      summary: 'Konsep arus, tegangan, hambatan, dan penerapan Hukum Ohm.',
      penjelasan: `Arus listrik adalah aliran muatan listrik yang mengalir melalui suatu penghantar tiap satuan
        waktu. Tegangan (beda potensial) adalah energi yang mendorong muatan untuk mengalir, sedangkan
        hambatan adalah sifat penghantar yang menahan aliran arus. Hubungan ketiganya dijelaskan oleh
        Hukum Ohm.`,
      poin: [
        'Arus listrik (I) diukur dalam Ampere (A) menggunakan amperemeter.',
        'Tegangan (V) diukur dalam Volt menggunakan voltmeter.',
        'Hambatan (R) diukur dalam Ohm (Ω) menggunakan ohmmeter.',
        'Hukum Ohm: arus berbanding lurus dengan tegangan dan berbanding terbalik dengan hambatan.'
      ],
      rumus: 'I = V / R',
      rumusKet: 'I = arus listrik (A), V = tegangan (Volt), R = hambatan (Ohm)',
      contoh: 'Sebuah rangkaian memiliki tegangan 12 V dan hambatan 4 Ω. Berapa arus yang mengalir?',
      pembahasan: 'Diketahui: V = 12 V, R = 4 Ω. Maka I = V / R = 12 / 4 = 3 A. Jadi arus yang mengalir adalah 3 Ampere.'
    },
    {
      id: 'energi',
      icon: 'fa-fire',
      title: 'Energi',
      topic: 'mekanika',
      summary: 'Energi kinetik akibat gerak dan energi potensial akibat posisi/ketinggian benda.',
      penjelasan: `Energi adalah kemampuan untuk melakukan usaha. Energi kinetik adalah energi yang dimiliki
        benda karena geraknya, sedangkan energi potensial gravitasi adalah energi yang dimiliki benda
        karena posisinya terhadap suatu acuan (biasanya ketinggian).`,
      poin: [
        'Energi kinetik bergantung pada massa dan kuadrat kecepatan benda.',
        'Energi potensial gravitasi bergantung pada massa, gravitasi, dan ketinggian.',
        'Hukum kekekalan energi: energi tidak dapat diciptakan atau dimusnahkan, hanya berubah bentuk.'
      ],
      rumus: 'Ek = ½mv²  &nbsp;|&nbsp;  Ep = mgh',
      rumusKet: 'Ek = energi kinetik (J), Ep = energi potensial (J), m = massa (kg), v = kecepatan (m/s), h = ketinggian (m)',
      contoh: 'Sebuah bola bermassa 2 kg bergerak dengan kecepatan 4 m/s. Berapa energi kinetiknya?',
      pembahasan: 'Diketahui: m = 2 kg, v = 4 m/s. Maka Ek = ½ × 2 × 4² = ½ × 2 × 16 = 16 Joule.'
    },
    {
      id: 'tekanan',
      icon: 'fa-compress',
      title: 'Tekanan',
      topic: 'fluida',
      summary: 'Gaya yang bekerja tegak lurus pada suatu bidang per satuan luas.',
      penjelasan: `Tekanan adalah besarnya gaya yang bekerja tegak lurus pada suatu permukaan dibagi dengan
        luas permukaan tempat gaya tersebut bekerja. Semakin kecil luas bidang yang dikenai gaya yang sama,
        semakin besar tekanan yang dihasilkan.`,
      poin: [
        'Satuan tekanan dalam SI adalah Pascal (Pa), setara dengan N/m².',
        'Konsep tekanan diterapkan pada pisau tajam, ban kendaraan, dan fondasi bangunan.',
        'Tekanan zat cair (hidrostatis) juga bergantung pada kedalaman dan massa jenis fluida.'
      ],
      rumus: 'P = F / A',
      rumusKet: 'P = tekanan (Pa), F = gaya (N), A = luas bidang (m²)',
      contoh: 'Sebuah balok memberikan gaya 200 N pada permukaan seluas 0.5 m². Berapa tekanannya?',
      pembahasan: 'Diketahui: F = 200 N, A = 0.5 m². Maka P = F / A = 200 / 0.5 = 400 Pascal.'
    },
    {
      id: 'momentum',
      icon: 'fa-truck-fast',
      title: 'Momentum',
      topic: 'mekanika',
      summary: 'Besaran yang menggambarkan kesulitan menghentikan benda yang sedang bergerak.',
      penjelasan: `Momentum adalah ukuran kuantitas gerak suatu benda yang dipengaruhi oleh massa dan
        kecepatannya. Semakin besar massa dan kecepatan suatu benda, semakin besar pula momentumnya
        sehingga semakin sulit untuk dihentikan.`,
      poin: [
        'Momentum termasuk besaran vektor, searah dengan arah kecepatan benda.',
        'Hukum kekekalan momentum berlaku pada peristiwa tumbukan dalam sistem tertutup.',
        'Satuan momentum dalam SI adalah kg·m/s.'
      ],
      rumus: 'p = m × v',
      rumusKet: 'p = momentum (kg·m/s), m = massa (kg), v = kecepatan (m/s)',
      contoh: 'Sebuah motor bermassa 150 kg melaju dengan kecepatan 20 m/s. Berapa momentumnya?',
      pembahasan: 'Diketahui: m = 150 kg, v = 20 m/s. Maka p = m × v = 150 × 20 = 3000 kg·m/s.'
    }
  ];
 
  /* ================= 1b. DATA VIDEO EDUKASI ================= */
  const videoData = [
    { id: 'dQw4w9WgXcQ', kategori: 'Hukum Newton', title: 'Memahami Hukum Newton I, II, III', desc: 'Penjelasan lengkap konsep dasar hukum gerak Newton dengan contoh sehari-hari.' },
    { id: 'kKKM8Y-u7ds', kategori: 'Gaya', title: 'Konsep Dasar Gaya dan Jenisnya', desc: 'Mengenal berbagai jenis gaya sentuh dan gaya tak sentuh di sekitar kita.' },
    { id: 'MG_9JzJd7SU', kategori: 'Berat', title: 'Perbedaan Massa dan Berat', desc: 'Kupas tuntas perbedaan mendasar antara massa dan berat suatu benda.' },
    { id: 'ZM8ECpBuQYE', kategori: 'Arus Listrik', title: 'Hukum Ohm dan Rangkaian Listrik', desc: 'Belajar menghitung arus, tegangan, dan hambatan menggunakan Hukum Ohm.' },
    { id: '2LTEbcNZ2AY', kategori: 'Energi', title: 'Energi Kinetik dan Potensial', desc: 'Simulasi dan penjelasan energi kinetik serta energi potensial gravitasi.' },
    { id: 'wIA5NLbdBQE', kategori: 'Momentum', title: 'Momentum dan Tumbukan', desc: 'Memahami konsep momentum serta hukum kekekalan momentum pada tumbukan.' },
    { id: 'rEjrHIEIEqU', kategori: 'Tekanan', title: 'Tekanan pada Zat Padat', desc: 'Mengapa pisau tajam lebih mudah memotong? Ini penjelasan fisikanya.' },
    { id: '8oQbb1v2wfk', kategori: 'Fluida', title: 'Dasar-Dasar Fisika Fluida', desc: 'Pengantar tekanan hidrostatis, hukum Archimedes, dan hukum Pascal.' }
  ];
 
  /* ================= 1c. DATA QUIZ (30 SOAL) ================= */
  const quizData = [
    { type:'mc', q:'Apa satuan gaya dalam Sistem Internasional?', opt:['Joule','Newton','Watt','Pascal'], ans:1, exp:'Satuan gaya dalam SI adalah Newton (N), sesuai nama penemunya, Isaac Newton.' },
    { type:'tf', q:'Gaya termasuk besaran skalar yang hanya memiliki nilai tanpa arah.', ans:false, exp:'Gaya adalah besaran vektor karena memiliki besar dan arah, bukan besaran skalar.' },
    { type:'mc', q:'Rumus yang tepat untuk menghitung gaya adalah...', opt:['F = m/a','F = m × a','F = a/m','F = m + a'], ans:1, exp:'Berdasarkan Hukum Newton II, F = m × a (gaya = massa × percepatan).' },
    { type:'mc', q:'Hukum Newton yang menyatakan "setiap aksi menimbulkan reaksi yang sama besar dan berlawanan arah" adalah...', opt:['Hukum Newton I','Hukum Newton II','Hukum Newton III','Hukum Kekekalan Energi'], ans:2, exp:'Hukum Newton III (aksi-reaksi) menyatakan gaya aksi dan reaksi sama besar, berlawanan arah, bekerja pada dua benda berbeda.' },
    { type:'tf', q:'Hukum Newton I disebut juga hukum kelembaman (inersia).', ans:true, exp:'Benar, Hukum Newton I disebut hukum inersia karena benda cenderung mempertahankan keadaan geraknya.' },
    { type:'mc', q:'Sebuah benda bermassa 5 kg mendapat percepatan 3 m/s². Besar gaya yang bekerja adalah...', opt:['8 N','15 N','1.67 N','53 N'], ans:1, exp:'F = m × a = 5 × 3 = 15 N.' },
    { type:'mc', q:'Manakah yang termasuk contoh gaya tak sentuh?', opt:['Gaya otot','Gaya gesek','Gaya gravitasi','Gaya dorong tangan'], ans:2, exp:'Gaya gravitasi bekerja tanpa harus bersentuhan langsung dengan benda, sehingga termasuk gaya tak sentuh.' },
    { type:'tf', q:'Semakin besar gaya gesek pada suatu permukaan, semakin mudah benda tersebut bergerak.', ans:false, exp:'Sebaliknya, gaya gesek yang besar justru menghambat gerak benda.' },
    { type:'mc', q:'Satuan massa dalam Sistem Internasional adalah...', opt:['Newton','Gram','Kilogram','Liter'], ans:2, exp:'Satuan massa dalam SI adalah kilogram (kg).' },
    { type:'mc', q:'Rumus untuk menghitung berat benda adalah...', opt:['W = m/g','W = m × g','W = g/m','W = m - g'], ans:1, exp:'Berat dihitung dengan W = m × g, di mana g adalah percepatan gravitasi.' },
    { type:'tf', q:'Massa suatu benda akan berubah jika benda tersebut dibawa ke bulan.', ans:false, exp:'Massa bersifat tetap di mana pun benda berada; yang berubah adalah beratnya karena gravitasi bulan berbeda.' },
    { type:'mc', q:'Seorang anak memiliki massa 40 kg. Berat anak tersebut di bumi (g = 9.8 m/s²) adalah...', opt:['392 N','40 N','400 N','39.2 N'], ans:0, exp:'W = m × g = 40 × 9.8 = 392 N.' },
    { type:'mc', q:'Alat yang digunakan untuk mengukur berat benda adalah...', opt:['Neraca pegas/dinamometer','Neraca ohaus','Termometer','Amperemeter'], ans:0, exp:'Neraca pegas atau dinamometer digunakan untuk mengukur berat (gaya gravitasi).' },
    { type:'tf', q:'Nilai percepatan gravitasi bumi rata-rata adalah 9.8 m/s².', ans:true, exp:'Benar, nilai standar percepatan gravitasi di permukaan bumi adalah sekitar 9.8 m/s².' },
    { type:'mc', q:'Apa yang dimaksud dengan arus listrik?', opt:['Beda potensial antar titik','Aliran muatan listrik tiap satuan waktu','Hambatan suatu penghantar','Energi yang tersimpan dalam baterai'], ans:1, exp:'Arus listrik adalah aliran muatan listrik yang mengalir melalui penghantar tiap satuan waktu.' },
    { type:'mc', q:'Rumus Hukum Ohm yang benar adalah...', opt:['I = V × R','I = V / R','I = R / V','V = I / R'], ans:1, exp:'Hukum Ohm dinyatakan sebagai I = V / R.' },
    { type:'mc', q:'Sebuah rangkaian memiliki tegangan 10 V dan hambatan 2 Ω. Besar arusnya adalah...', opt:['20 A','5 A','0.2 A','12 A'], ans:1, exp:'I = V / R = 10 / 2 = 5 A.' },
    { type:'tf', q:'Satuan hambatan listrik adalah Ohm (Ω).', ans:true, exp:'Benar, satuan hambatan listrik dalam SI adalah Ohm (Ω).' },
    { type:'mc', q:'Alat untuk mengukur tegangan listrik adalah...', opt:['Amperemeter','Voltmeter','Ohmmeter','Barometer'], ans:1, exp:'Voltmeter digunakan untuk mengukur tegangan (beda potensial) listrik.' },
    { type:'tf', q:'Semakin besar hambatan suatu rangkaian, semakin besar pula arus yang mengalir (pada tegangan tetap).', ans:false, exp:'Sesuai Hukum Ohm, arus berbanding terbalik dengan hambatan, jadi semakin besar hambatan, semakin kecil arus.' },
    { type:'mc', q:'Rumus energi kinetik yang tepat adalah...', opt:['Ek = mgh','Ek = ½mv²','Ek = m × v','Ek = F/A'], ans:1, exp:'Energi kinetik dihitung dengan Ek = ½mv².' },
    { type:'mc', q:'Rumus energi potensial gravitasi adalah...', opt:['Ep = ½mv²','Ep = m × a','Ep = mgh','Ep = m/v'], ans:2, exp:'Energi potensial gravitasi dihitung dengan Ep = mgh.' },
    { type:'mc', q:'Sebuah benda bermassa 3 kg berada pada ketinggian 5 m (g=9.8 m/s²). Energi potensialnya adalah...', opt:['147 J','15 J','24.5 J','8 J'], ans:0, exp:'Ep = mgh = 3 × 9.8 × 5 = 147 Joule.' },
    { type:'tf', q:'Energi kinetik benda akan semakin besar jika kecepatannya semakin besar.', ans:true, exp:'Benar, energi kinetik berbanding lurus dengan kuadrat kecepatan benda.' },
    { type:'mc', q:'Bunyi hukum kekekalan energi adalah...', opt:['Energi dapat diciptakan namun tidak dimusnahkan','Energi tidak dapat diciptakan dan dimusnahkan, hanya berubah bentuk','Energi selalu bertambah seiring waktu','Energi hanya ada dalam bentuk kinetik'], ans:1, exp:'Hukum kekekalan energi menyatakan energi tidak dapat diciptakan/dimusnahkan, hanya berubah bentuk.' },
    { type:'mc', q:'Rumus tekanan yang benar adalah...', opt:['P = F × A','P = F / A','P = A / F','P = F + A'], ans:1, exp:'Tekanan dihitung dengan P = F / A (gaya dibagi luas bidang).' },
    { type:'mc', q:'Satuan tekanan dalam SI adalah...', opt:['Newton','Joule','Pascal','Watt'], ans:2, exp:'Satuan tekanan dalam SI adalah Pascal (Pa), setara dengan N/m².' },
    { type:'tf', q:'Semakin kecil luas permukaan yang dikenai gaya yang sama, semakin kecil tekanan yang dihasilkan.', ans:false, exp:'Sebaliknya, semakin kecil luas permukaan maka tekanan yang dihasilkan semakin besar.' },
    { type:'mc', q:'Sebuah gaya 300 N bekerja pada bidang seluas 1.5 m². Tekanannya adalah...', opt:['450 Pa','200 Pa','300 Pa','1.5 Pa'], ans:1, exp:'P = F / A = 300 / 1.5 = 200 Pa.' },
    { type:'mc', q:'Rumus momentum yang tepat adalah...', opt:['p = m/v','p = m × v','p = v/m','p = m + v'], ans:1, exp:'Momentum dihitung dengan p = m × v (massa × kecepatan).' },
    { type:'tf', q:'Momentum termasuk besaran vektor.', ans:true, exp:'Benar, momentum memiliki besar dan arah sehingga termasuk besaran vektor.' },
    { type:'mc', q:'Sebuah bola bermassa 2 kg bergerak dengan kecepatan 6 m/s. Momentumnya adalah...', opt:['3 kg·m/s','8 kg·m/s','12 kg·m/s','16 kg·m/s'], ans:2, exp:'p = m × v = 2 × 6 = 12 kg·m/s.' }
  ];
 
  /* ================= 2. STATE GLOBAL ================= */
  // Catatan: data progres & bookmark disimpan di memori (variabel JS),
  // sehingga akan ter-reset saat halaman dimuat ulang.
  const state = {
    bookmarks: new Set(),
    completedMateri: new Set(),
    quiz: { index: 0, answers: new Array(quizData.length).fill(null), score: 0, finished: false, userName: '' }
  };
 
  /* ================= 3. PRELOADER & INIT ================= */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hide'), 500);
  });
  // fallback jika event load lambat
  setTimeout(() => preloader.classList.add('hide'), 2500);
 
  /* ================= 4. NAVIGASI SPA ================= */
  const views = document.querySelectorAll('.view');
  const navLinks = document.querySelectorAll('[data-nav]');
 
  function goToView(name) {
    views.forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
    navLinks.forEach(l => l.classList.toggle('active', l.dataset.nav === name));
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    closeMobileNav();
    // trigger reveal check untuk elemen yang baru tampil
    setTimeout(revealOnScroll, 50);
  }
 
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      goToView(link.dataset.nav);
    });
  });
 
  // Tombol-tombol CTA yang mengarah ke view tertentu
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => goToView(btn.dataset.goto));
  });
 
  /* ================= 5. NAVBAR, SEARCH, FLOATING MENU, BACK TO TOP ================= */
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    document.getElementById('back-to-top').classList.toggle('show', window.scrollY > 400);
  });
 
  const navToggle = document.getElementById('nav-toggle');
  const navLinksWrap = document.getElementById('nav-links');
  navToggle.addEventListener('click', () => navLinksWrap.classList.toggle('open'));
  function closeMobileNav() { navLinksWrap.classList.remove('open'); }
 
  const searchToggleBtn = document.getElementById('search-toggle');
  const searchBox = document.getElementById('search-box');
  searchToggleBtn.addEventListener('click', () => {
    searchBox.classList.toggle('open');
    if (searchBox.classList.contains('open')) searchBox.querySelector('input').focus();
  });
  document.getElementById('global-search-input').addEventListener('input', (e) => {
    const val = e.target.value.trim();
    if (val.length > 0) {
      goToView('materi');
      document.getElementById('materi-search-input').value = val;
      renderMateri(val, currentFilter);
    }
  });
 
  const floatingMenu = document.getElementById('floating-menu');
  document.getElementById('fmenu-main').addEventListener('click', () => floatingMenu.classList.toggle('open'));
 
  document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
 
  /* ================= 6. DARK / LIGHT MODE ================= */
  const themeToggle = document.getElementById('theme-toggle');
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');
    const isDark = document.body.classList.contains('dark-mode');
    icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  });
 
  /* ================= 7. SCROLL REVEAL ================= */
  function revealOnScroll() {
    document.querySelectorAll('.fade-up:not(.in-view)').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) el.classList.add('in-view');
    });
  }
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();
 
  /* ================= 8. RENDER MATERI ================= */
  const materiGrid = document.getElementById('materi-grid');
  const materiDetailWrap = document.getElementById('materi-detail-wrap');
  let currentFilter = 'semua';
 
  const topicIcons = { mekanika: 'fa-gear', listrik: 'fa-bolt', fluida: 'fa-water' };
 
  function renderMateri(search = '', topic = 'semua') {
    const term = search.toLowerCase();
    const filtered = materiData.filter(m => {
      const matchSearch = m.title.toLowerCase().includes(term) || m.summary.toLowerCase().includes(term);
      const matchTopic = topic === 'semua' || m.topic === topic;
      return matchSearch && matchTopic;
    });
 
    materiGrid.innerHTML = filtered.map(m => `
      <div class="materi-card fade-up in-view">
        <div class="materi-thumb">
          <i class="fa-solid ${m.icon}"></i>
          <button class="bookmark-btn ${state.bookmarks.has(m.id) ? 'active' : ''}" data-bookmark="${m.id}" title="Tandai favorit">
            <i class="fa-solid fa-bookmark"></i>
          </button>
        </div>
        <div class="materi-body">
          <span class="materi-tag">${m.topic}</span>
          <h3>${m.title}</h3>
          <p>${m.summary}</p>
          <button class="btn btn-primary" data-open-materi="${m.id}">Pelajari Materi <i class="fa-solid fa-arrow-right"></i></button>
        </div>
      </div>
    `).join('') || `<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;">Materi tidak ditemukan.</p>`;
 
    document.querySelectorAll('[data-open-materi]').forEach(btn => {
      btn.addEventListener('click', () => openMateriDetail(btn.dataset.openMateri));
    });
    document.querySelectorAll('[data-bookmark]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.bookmark;
        if (state.bookmarks.has(id)) state.bookmarks.delete(id); else state.bookmarks.add(id);
        btn.classList.toggle('active');
        updateProgressUI();
      });
    });
  }
 
  document.getElementById('materi-search-input').addEventListener('input', (e) => {
    renderMateri(e.target.value, currentFilter);
  });
  document.querySelectorAll('.filter-chips [data-filter]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chips [data-filter]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentFilter = chip.dataset.filter;
      renderMateri(document.getElementById('materi-search-input').value, currentFilter);
    });
  });
 
  function openMateriDetail(id) {
    const m = materiData.find(x => x.id === id);
    if (!m) return;
    state.completedMateri.add(id);
    updateProgressUI();
 
    materiDetailWrap.innerHTML = `
      <div class="materi-detail fade-up in-view">
        <button class="close-detail" id="close-detail"><i class="fa-solid fa-xmark"></i></button>
        <span class="materi-tag">${m.topic}</span>
        <h2 style="margin:10px 0 20px;">${m.title}</h2>
 
        <div class="detail-block">
          <h4><i class="fa-solid fa-book-open"></i> Penjelasan</h4>
          <p>${m.penjelasan}</p>
          <ul style="margin-top:14px; display:flex; flex-direction:column; gap:8px;">
            ${m.poin.map(p => `<li style="font-size:0.92rem; color:var(--text-muted);"><i class="fa-solid fa-circle-check" style="color:var(--purple-500); margin-right:8px;"></i>${p}</li>`).join('')}
          </ul>
        </div>
 
        <div class="detail-block">
          <h4><i class="fa-solid fa-square-root-variable"></i> Rumus</h4>
          <div class="formula-box">${m.rumus}<small>${m.rumusKet}</small></div>
        </div>
 
        <div class="detail-block">
          <h4><i class="fa-solid fa-image"></i> Ilustrasi</h4>
          <div class="illust-row">
            <div class="illust-icon"><i class="fa-solid ${m.icon}"></i></div>
            <div class="illust-icon"><i class="fa-solid fa-diagram-project"></i></div>
            <div class="illust-icon"><i class="fa-solid fa-chart-line"></i></div>
          </div>
        </div>
 
        <div class="detail-block">
          <h4><i class="fa-solid fa-pen"></i> Contoh Soal</h4>
          <div class="example-box">
            <strong>Soal:</strong> ${m.contoh}
            <div class="pembahasan-toggle" id="toggle-pembahasan"><i class="fa-solid fa-eye"></i> Lihat Pembahasan</div>
            <div class="pembahasan-content" id="pembahasan-content">${m.pembahasan}</div>
          </div>
        </div>
 
        <button class="btn btn-outline" id="back-to-materi-list"><i class="fa-solid fa-arrow-left"></i> Kembali ke Daftar Materi</button>
      </div>
    `;
    materiDetailWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
 
    document.getElementById('close-detail').addEventListener('click', () => materiDetailWrap.innerHTML = '');
    document.getElementById('back-to-materi-list').addEventListener('click', () => materiDetailWrap.innerHTML = '');
    document.getElementById('toggle-pembahasan').addEventListener('click', () => {
      document.getElementById('pembahasan-content').classList.toggle('show');
    });
  }
 
  renderMateri();
 
  /* ================= 9. RENDER VIDEO ================= */
  const videoGrid = document.getElementById('video-grid');
  let currentVideoFilter = 'semua';
 
  function renderVideos(filter = 'semua') {
    const filtered = filter === 'semua' ? videoData : videoData.filter(v => v.kategori === filter);
    videoGrid.innerHTML = filtered.map(v => `
      <div class="video-card fade-up in-view">
        <div class="video-thumb-wrap" data-play="${v.id}" data-title="${v.title}">
          <img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt="${v.title}" loading="lazy">
          <div class="play-overlay"><i class="fa-solid fa-play"></i></div>
        </div>
        <div class="video-info">
          <span class="video-cat">${v.kategori}</span>
          <h4>${v.title}</h4>
          <p>${v.desc}</p>
          <button class="btn btn-primary" data-play="${v.id}" data-title="${v.title}">Tonton Video <i class="fa-solid fa-play"></i></button>
        </div>
      </div>
    `).join('');
 
    document.querySelectorAll('[data-play]').forEach(el => {
      el.addEventListener('click', () => openVideoModal(el.dataset.play, el.dataset.title));
    });
  }
 
  document.querySelectorAll('.video-filter-chips [data-vfilter]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.video-filter-chips [data-vfilter]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      renderVideos(chip.dataset.vfilter);
    });
  });
 
  const videoModal = document.getElementById('video-modal');
  function openVideoModal(id, title) {
    document.getElementById('video-modal-title').textContent = title;
    document.getElementById('video-modal-frame').innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1" title="${title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    videoModal.classList.add('open');
  }
  document.getElementById('close-video-modal').addEventListener('click', () => {
    videoModal.classList.remove('open');
    document.getElementById('video-modal-frame').innerHTML = '';
  });
  videoModal.addEventListener('click', (e) => { if (e.target === videoModal) document.getElementById('close-video-modal').click(); });
 
  renderVideos();
 
  /* ================= 10. SIMULASI INTERAKTIF ================= */
 
  // --- Simulasi Gaya ---
  const simMassa = document.getElementById('sim-gaya-massa');
  const simPercepatan = document.getElementById('sim-gaya-percepatan');
  const simGayaBox = document.getElementById('sim-gaya-box');
  const simGayaHasil = document.getElementById('sim-gaya-hasil');
  let simGayaPos = 20;
 
  function updateSimGaya() {
    const m = parseFloat(simMassa.value);
    const a = parseFloat(simPercepatan.value);
    const f = m * a;
    document.getElementById('sim-gaya-massa-val').textContent = m + ' kg';
    document.getElementById('sim-gaya-percepatan-val').textContent = a + ' m/s²';
    simGayaHasil.textContent = f.toFixed(1) + ' N';
    simGayaBox.textContent = m + 'kg';
    // animasi posisi berdasarkan besar gaya (semakin besar gaya, semakin jauh bergerak)
    const maxTravel = 230;
    const travel = Math.min(maxTravel, f * 1.2);
    simGayaBox.style.left = (20 + travel) + 'px';
  }
  simMassa.addEventListener('input', updateSimGaya);
  simPercepatan.addEventListener('input', updateSimGaya);
  updateSimGaya();
 
  // --- Simulasi Berat ---
  const simBeratMassa = document.getElementById('sim-berat-massa');
  const simBeratHasil = document.getElementById('sim-berat-hasil');
  const simBeratBox = document.getElementById('sim-berat-box');
  function updateSimBerat() {
    const m = parseFloat(simBeratMassa.value);
    const w = m * 9.8;
    document.getElementById('sim-berat-massa-val').textContent = m + ' kg';
    simBeratHasil.textContent = w.toFixed(1) + ' N';
    const scale = 0.7 + Math.min(m / 100, 1) * 0.8;
    simBeratBox.style.transform = `scale(${scale})`;
    simBeratBox.textContent = m + 'kg';
  }
  simBeratMassa.addEventListener('input', updateSimBerat);
  updateSimBerat();
 
  // --- Simulasi Arus Listrik ---
  const simTegangan = document.getElementById('sim-arus-tegangan');
  const simHambatan = document.getElementById('sim-arus-hambatan');
  const simArusHasil = document.getElementById('sim-arus-hasil');
  const simBulb = document.getElementById('sim-arus-bulb');
  function updateSimArus() {
    const v = parseFloat(simTegangan.value);
    const r = parseFloat(simHambatan.value);
    const i = v / r;
    document.getElementById('sim-arus-tegangan-val').textContent = v + ' V';
    document.getElementById('sim-arus-hambatan-val').textContent = r + ' Ω';
    simArusHasil.textContent = i.toFixed(2) + ' A';
    const brightness = Math.min(i / 5, 1);
    simBulb.style.color = `rgba(255, 210, 90, ${0.25 + brightness * 0.75})`;
    simBulb.style.textShadow = brightness > 0.15 ? `0 0 ${20 * brightness}px rgba(255,200,80,${brightness})` : 'none';
  }
  simTegangan.addEventListener('input', updateSimArus);
  simHambatan.addEventListener('input', updateSimArus);
  updateSimArus();
 
  /* ================= 11. KALKULATOR FISIKA ================= */
  document.querySelectorAll('.calc-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.calc-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.calc-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('calc-' + tab.dataset.calc).classList.add('active');
    });
  });
 
  function bindCalc(btnId, fn) {
    const btn = document.getElementById(btnId);
    if (btn) btn.addEventListener('click', fn);
  }
 
  bindCalc('calc-gaya-btn', () => {
    const m = parseFloat(document.getElementById('calc-gaya-massa').value) || 0;
    const a = parseFloat(document.getElementById('calc-gaya-percepatan').value) || 0;
    showCalcResult('calc-gaya-result', (m * a).toFixed(2) + ' N');
  });
  bindCalc('calc-berat-btn', () => {
    const m = parseFloat(document.getElementById('calc-berat-massa').value) || 0;
    showCalcResult('calc-berat-result', (m * 9.8).toFixed(2) + ' N');
  });
  bindCalc('calc-arus-btn', () => {
    const v = parseFloat(document.getElementById('calc-arus-tegangan').value) || 0;
    const r = parseFloat(document.getElementById('calc-arus-hambatan').value) || 1;
    showCalcResult('calc-arus-result', (v / r).toFixed(2) + ' A');
  });
  bindCalc('calc-ek-btn', () => {
    const m = parseFloat(document.getElementById('calc-ek-massa').value) || 0;
    const v = parseFloat(document.getElementById('calc-ek-kecepatan').value) || 0;
    showCalcResult('calc-ek-result', (0.5 * m * v * v).toFixed(2) + ' J');
  });
  bindCalc('calc-ep-btn', () => {
    const m = parseFloat(document.getElementById('calc-ep-massa').value) || 0;
    const h = parseFloat(document.getElementById('calc-ep-tinggi').value) || 0;
    showCalcResult('calc-ep-result', (m * 9.8 * h).toFixed(2) + ' J');
  });
  bindCalc('calc-tekanan-btn', () => {
    const f = parseFloat(document.getElementById('calc-tekanan-gaya').value) || 0;
    const a = parseFloat(document.getElementById('calc-tekanan-luas').value) || 1;
    showCalcResult('calc-tekanan-result', (f / a).toFixed(2) + ' Pa');
  });
  bindCalc('calc-momentum-btn', () => {
    const m = parseFloat(document.getElementById('calc-momentum-massa').value) || 0;
    const v = parseFloat(document.getElementById('calc-momentum-kecepatan').value) || 0;
    showCalcResult('calc-momentum-result', (m * v).toFixed(2) + ' kg·m/s');
  });
 
  function showCalcResult(id, text) {
    const el = document.getElementById(id);
    el.querySelector('.value').textContent = text;
    el.style.display = 'block';
  }
 
  /* ================= 12. QUIZ / LATIHAN SOAL ================= */
  const quizIntro = document.getElementById('quiz-intro');
  const quizCardWrap = document.getElementById('quiz-card-wrap');
  const quizResultWrap = document.getElementById('quiz-result-wrap');
 
  document.getElementById('start-quiz-btn').addEventListener('click', () => {
    const nameInput = document.getElementById('quiz-name-input');
    state.quiz.userName = nameInput.value.trim() || 'Peserta';
    state.quiz.index = 0;
    state.quiz.answers = new Array(quizData.length).fill(null);
    state.quiz.score = 0;
    state.quiz.finished = false;
    quizIntro.style.display = 'none';
    quizResultWrap.innerHTML = '';
    quizCardWrap.style.display = 'block';
    renderQuizQuestion();
  });
 
  function renderQuizQuestion() {
    const idx = state.quiz.index;
    const q = quizData[idx];
    const savedAnswer = state.quiz.answers[idx];
 
    document.getElementById('quiz-progress-fill').style.width = ((idx) / quizData.length * 100) + '%';
    document.getElementById('quiz-meta-current').textContent = `Soal ${idx + 1} dari ${quizData.length}`;
    document.getElementById('quiz-meta-score').textContent = `Skor sementara: ${state.quiz.score}`;
 
    let optionsHtml = '';
    if (q.type === 'mc') {
      const letters = ['A', 'B', 'C', 'D'];
      optionsHtml = q.opt.map((o, i) => `
        <button class="quiz-option ${savedAnswer !== null ? (i === q.ans ? 'correct' : (i === savedAnswer ? 'wrong' : '')) : ''}" data-idx="${i}" ${savedAnswer !== null ? 'disabled' : ''}>
          <span class="opt-letter">${letters[i]}</span> ${o}
        </button>
      `).join('');
    } else {
      optionsHtml = ['Benar', 'Salah'].map((label, i) => {
        const boolVal = i === 0;
        const isCorrect = boolVal === q.ans;
        return `<button class="quiz-option ${savedAnswer !== null ? (isCorrect ? 'correct' : (boolVal === savedAnswer ? 'wrong' : '')) : ''}" data-bool="${boolVal}" ${savedAnswer !== null ? 'disabled' : ''}>
          <span class="opt-letter">${i === 0 ? '✓' : '✕'}</span> ${label}
        </button>`;
      }).join('');
    }
 
    quizCardWrap.innerHTML = `
      <div class="quiz-progress-wrap">
        <div class="quiz-meta"><span id="quiz-meta-current">Soal ${idx + 1} dari ${quizData.length}</span><span id="quiz-meta-score">Skor sementara: ${state.quiz.score}</span></div>
        <div class="quiz-progress-bar"><div class="quiz-progress-fill" id="quiz-progress-fill" style="width:${(idx / quizData.length * 100)}%"></div></div>
      </div>
      <div class="quiz-card">
        <span class="qtype">${q.type === 'mc' ? 'Pilihan Ganda' : 'Benar / Salah'}</span>
        <div class="quiz-question">${idx + 1}. ${q.q}</div>
        <div class="quiz-options">${optionsHtml}</div>
        <div class="quiz-explain ${savedAnswer !== null ? 'show' : ''}" id="quiz-explain"><strong>Pembahasan:</strong> ${q.exp}</div>
        <div class="quiz-nav">
          <button class="btn btn-outline" id="quiz-prev-btn" ${idx === 0 ? 'disabled style="opacity:0.4;pointer-events:none;"' : ''}><i class="fa-solid fa-arrow-left"></i> Sebelumnya</button>
          <button class="btn btn-primary" id="quiz-next-btn" ${savedAnswer === null ? 'disabled style="opacity:0.5;pointer-events:none;"' : ''}>${idx === quizData.length - 1 ? 'Lihat Hasil' : 'Selanjutnya'} <i class="fa-solid fa-arrow-right"></i></button>
        </div>
      </div>
    `;
 
    document.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.quiz.answers[idx] !== null) return;
        const answerVal = q.type === 'mc' ? parseInt(btn.dataset.idx) : (btn.dataset.bool === 'true');
        state.quiz.answers[idx] = answerVal;
        const correct = answerVal === q.ans;
        if (correct) state.quiz.score++;
        renderQuizQuestion();
      });
    });
    document.getElementById('quiz-prev-btn').addEventListener('click', () => {
      if (state.quiz.index > 0) { state.quiz.index--; renderQuizQuestion(); }
    });
    document.getElementById('quiz-next-btn').addEventListener('click', () => {
      if (state.quiz.index < quizData.length - 1) { state.quiz.index++; renderQuizQuestion(); }
      else finishQuiz();
    });
  }
 
  function finishQuiz() {
    state.quiz.finished = true;
    quizCardWrap.style.display = 'none';
    const correct = state.quiz.score;
    const total = quizData.length;
    const pct = Math.round((correct / total) * 100);
    const passed = pct >= 70;
 
    quizResultWrap.innerHTML = `
      <div class="quiz-result fade-up in-view">
        <div class="score-ring" style="--pct:${pct}"><span>${pct}%</span></div>
        <h2>${passed ? 'Selamat, Kamu Lulus!' : 'Terus Berlatih Ya!'}</h2>
        <p style="color:var(--text-muted); margin-top:8px;">Berikut hasil latihan soal fisika interaktif kamu.</p>
        <div class="result-stats">
          <div><strong>${correct}</strong><span>Jawaban Benar</span></div>
          <div><strong>${total - correct}</strong><span>Jawaban Salah</span></div>
          <div><strong>${total}</strong><span>Total Soal</span></div>
        </div>
        <div style="display:flex; gap:14px; justify-content:center; flex-wrap:wrap; margin-top:10px;">
          <button class="btn btn-primary" id="retry-quiz-btn"><i class="fa-solid fa-rotate-right"></i> Ulangi Quiz</button>
          <button class="btn btn-outline" id="review-quiz-btn"><i class="fa-solid fa-list-check"></i> Lihat Pembahasan</button>
        </div>
        ${passed ? `
        <div class="certificate">
          <i class="fa-solid fa-award" style="font-size:2.4rem;"></i>
          <h3>Sertifikat Penyelesaian</h3>
          <p style="opacity:0.85; font-size:0.9rem;">Diberikan kepada</p>
          <div class="cert-name">${escapeHtml(state.quiz.userName)}</div>
          <p style="opacity:0.9;">Telah berhasil menyelesaikan seluruh Latihan Soal<br>Physics Interactive Learning dengan nilai ${pct}%</p>
          <p class="small">Diterbitkan otomatis oleh sistem — ${new Date().toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' })}</p>
        </div>` : ''}
      </div>
      <div id="quiz-review"></div>
    `;
    quizResultWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
 
    document.getElementById('retry-quiz-btn').addEventListener('click', () => {
      quizResultWrap.innerHTML = '';
      quizIntro.style.display = 'block';
    });
    document.getElementById('review-quiz-btn').addEventListener('click', () => renderQuizReview());
  }
 
  function renderQuizReview() {
    const reviewWrap = document.getElementById('quiz-review');
    reviewWrap.innerHTML = `<div class="section-head" style="margin-top:60px;"><h2>Pembahasan Lengkap</h2><p>Cek kembali setiap jawabanmu beserta penjelasannya.</p></div>` +
      quizData.map((q, i) => {
        const userAns = state.quiz.answers[i];
        const isCorrect = userAns === q.ans;
        const userAnsText = q.type === 'mc' ? (userAns !== null ? q.opt[userAns] : '-') : (userAns === null ? '-' : (userAns ? 'Benar' : 'Salah'));
        const correctAnsText = q.type === 'mc' ? q.opt[q.ans] : (q.ans ? 'Benar' : 'Salah');
        return `
        <div class="quiz-card" style="margin-bottom:18px;">
          <span class="qtype" style="background:${isCorrect ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)'}; color:${isCorrect ? '#16a34a' : '#dc2626'};">
            ${isCorrect ? 'Benar' : 'Salah'}
          </span>
          <div class="quiz-question" style="font-size:1.02rem;">${i + 1}. ${q.q}</div>
          <p style="font-size:0.9rem; margin-bottom:8px;"><strong>Jawabanmu:</strong> ${userAnsText}</p>
          <p style="font-size:0.9rem; margin-bottom:8px;"><strong>Jawaban Benar:</strong> ${correctAnsText}</p>
          <div class="quiz-explain show"><strong>Pembahasan:</strong> ${q.exp}</div>
        </div>`;
      }).join('');
  }
 
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
 
  /* ================= PROGRESS BELAJAR ================= */
  function updateProgressUI() {
    const progressBar = document.getElementById('learning-progress-fill');
    const progressText = document.getElementById('learning-progress-text');
    if (!progressBar) return;
    const pct = Math.round((state.completedMateri.size / materiData.length) * 100);
    progressBar.style.width = pct + '%';
    progressText.textContent = `${state.completedMateri.size} dari ${materiData.length} materi dipelajari (${pct}%) • ${state.bookmarks.size} materi difavoritkan`;
  }
  updateProgressUI();
 
  /* Set current year in footer */
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
 
});
 
// Tampilkan/sembunyikan modal video dengan flex saat open
  const vm = document.getElementById('video-modal');
  const obs = new MutationObserver(() => {
    vm.style.display = vm.classList.contains('open') ? 'flex' : 'none';
  });
  obs.observe(vm, { attributes: true, attributeFilter: ['class'] });