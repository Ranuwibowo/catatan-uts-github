window.UTS_NOTES = window.UTS_NOTES || [];
window.UTS_NOTES.push(
// ==================== 1. KTI C (Bu Gifari) ====================
        {
          id: 'kti-c-map',
          folderId: 'kti-c',
          order: 1,
          title: 'Peta 20 Kisi-kisi UTS KTI C (Sesuai Slide Drive)',
          tags: ['kisi-kisi', 'penting'],
          tldr: 'PG Close Book (20 poin kisi-kisi) yang materinya diambil dari Pertemuan 1–7 di Google Drive Bu Ghifari. Waspadai soal berpola "KECUALI".',
          snippet: 'Pemetaan 20 kisi-kisi UTS KTI C ke modul Pertemuan 1–2 (OS), 3–4 (Software), 5–6 (Browser & Search Engine), dan 7 (MS Word).',
          html: `
            <h3>Sumber Resmi Tiap Kisi-kisi (Drive Bu Ghifari)</h3>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Catatan di Folder Ini</th><th>Sumber Modul Drive</th><th>No. Kisi-kisi</th></tr></thead>
                <tbody>
                  <tr><td><strong>Sistem Operasi (OS)</strong></td><td><code>1-2 Sistem Operasi.pdf</code></td><td>No. 1–7, 9</td></tr>
                  <tr><td><strong>Software &amp; Pengolah Dokumen</strong></td><td><code>3-4 Perangkat Lunak Perkantoraan.pdf</code></td><td>No. 8, 10–12</td></tr>
                  <tr><td><strong>Browser &amp; Search Engine</strong></td><td><code>5-6 Web Browser dan E-Mail.pdf</code></td><td>No. 15–17</td></tr>
                  <tr><td><strong>MS Word (Tab, Font, Paragraf, Shapes)</strong></td><td><code>7_Perangkat Pengolah Kata.pdf</code> &amp; <code>8_...Lanjut.pdf</code></td><td>No. 13–14, 18–20</td></tr>
                </tbody>
              </table>
            </div>
            <div class="warn-box"><strong>Aturan main UTS:</strong> Tipe soal <strong>PG Close Book</strong>. Ada soal definisi langsung, ada juga yang pakai jebakan kata <strong>"KECUALI"</strong>—baca sampai titik akhir sebelum memilih!</div>
          `
        },
        {
          id: 'kti-c-os',
          folderId: 'kti-c',
          order: 2,
          title: 'Sistem Operasi (OS) — Kisi No. 1–7 & 9',
          tags: ['materi', 'hafalan'],
          tldr: 'OS mengatur hardware & menjalankan aplikasi (lapisan pertama saat booting). Pahami tugas tiap 7 komponen manajemen, contoh 4 jenis OS, GUI, dan beda Windows vs Linux (Linus Torvalds, GPL).',
          snippet: 'Penjelasan lengkap dari slide 1-2 Sistem Operasi: 7 manajemen OS beserta fungsinya, contoh Stand-Alone/Live CD/Embedded/Jaringan, Windows vs Linux.',
          html: `
            <h3>1. Peran OS (No. 1) &amp; GUI (No. 4)</h3>
            <ul>
              <li><strong>Sistem Operasi:</strong> Software lapisan pertama saat komputer <em>booting</em> yang mengontrol &amp; mengatur perangkat keras, operasi dasar sistem, serta menjalankan program aplikasi.</li>
              <li><strong>GUI (Graphical User Interface):</strong> Antarmuka visual agar pengguna berinteraksi lewat <strong>ikon, tombol, dan menu</strong> (bukan mengetik perintah teks).</li>
            </ul>

            <h3>2. 7 Komponen Manajemen di Sistem Operasi (No. 2)</h3>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Komponen</th><th>Tugas Utama (Sesuai Slide Drive)</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. Manajemen Proses</strong></td><td>Membuat/menghapus proses, menghentikan sementara &amp; melanjutkan, serta sinkronisasi/komunikasi antar proses.</td></tr>
                  <tr><td><strong>2. Manajemen Memori Utama</strong></td><td>Memelihara memori yang sedang dipakai, memilih proses yang masuk ke memori, alokasi &amp; dealokasi ruang.</td></tr>
                  <tr><td><strong>3. Manajemen File</strong></td><td>Membuat/menghapus file &amp; direktori, memetakan file ke memori sekunder, dan backup ke media stabil (<em>nonvolatile</em>).</td></tr>
                  <tr><td><strong>4. Manajemen I/O</strong></td><td>Mengatur sistem <em>buffer-caching</em> dan menyediakan <em>device-driver</em> untuk perangkat keras.</td></tr>
                  <tr><td><strong>5. Penyimpanan Sekunder</strong></td><td>Mengatur ruang bebas, alokasi penyimpanan, dan penjadwalan disk.</td></tr>
                  <tr><td><strong>6. Sistem Jaringan</strong></td><td>Sistem terdistribusi untuk meningkatkan kecepatan komputasi, ketersediaan data, dan kehandalan sistem.</td></tr>
                  <tr><td><strong>7. Sistem Proteksi</strong></td><td>Membedakan pengguna sah vs tidak sah, serta mengatur kontrol perlindungan sistem.</td></tr>
                </tbody>
              </table>
            </div>

            <h3>3. 4 Jenis OS Berdasarkan Pemasangan &amp; Contohnya (No. 3)</h3>
            <ul>
              <li><strong>Stand-Alone:</strong> Fitur lengkap &amp; berdiri sendiri (single/multi user). <em>Contoh:</em> Windows, Linux, macOS.</li>
              <li><strong>Live CD:</strong> Jalan dari CD/DVD tanpa install permanen di komputer; ukuran ringan. <em>Contoh:</em> Knoppix, CentOS, Linux Mint, Win XP Live CD.</li>
              <li><strong>Embedded:</strong> Langsung ditanam di perangkat khusus &amp; tidak berdiri sendiri. <em>Contoh:</em> eCOS, LynxOS, JavaOS, Embedded Linux.</li>
              <li><strong>Jaringan:</strong> Khusus menangani layanan jaringan (HTTP, DNS, Sharing Printer, Proxy). <em>Contoh:</em> Red Hat, CentOS Server, Cloud Linux.</li>
            </ul>

            <h3>4. Windows (No. 5 &amp; 9) vs Linux (No. 6 &amp; 7)</h3>
            <div class="two-col">
              <div class="sub-card">
                <h4>OS Windows (Rilis 1985)</h4>
                <p style="font-size:13px;color:var(--text-muted);margin-bottom:6px;"><strong>Versi kisi-kisi:</strong> XP, Vista, 10, 11 (dari era 1.0 s.d. 11).</p>
                <ul>
                  <li><strong>Kelemahan (No. 9):</strong> Mahal, rentan terhadap serangan virus, fitur terlalu banyak (+ butuh spek tinggi).</li>
                  <li><strong>Kelebihan:</strong> Kompatibilitas luas, mudah dipakai, multimedia kaya.</li>
                </ul>
              </div>
              <div class="sub-card">
                <h4>OS Linux (Kernel: Linus Torvalds)</h4>
                <p style="font-size:13px;color:var(--text-muted);margin-bottom:6px;"><strong>Keunggulan (No. 6):</strong> Lisensi Gratis (<strong>GPL</strong>), Stabilitas, Aksesibilitas, Keamanan (+ sumber terbuka).</p>
                <ul>
                  <li><strong>Ubuntu:</strong> Desktop &amp; server, UI sederhana, banyak aplikasi.</li>
                  <li><strong>Debian:</strong> Manajemen paket sangat baik (dasar Ubuntu &amp; Knoppix).</li>
                  <li><strong>Red Hat (RHEL):</strong> Khusus bisnis, keamanan &amp; dukungan jangka panjang.</li>
                  <li><strong>Kali Linux:</strong> Khusus pengujian penetrasi &amp; keamanan jaringan.</li>
                </ul>
              </div>
            </div>
          `
        },
        {
          id: 'kti-c-soft',
          folderId: 'kti-c',
          order: 3,
          title: 'Software, Browser Edge & Search Engine — No. 8, 10–11, 15–17',
          tags: ['materi', 'hafalan'],
          tldr: 'Freeware = gratis tanpa batas waktu; Adware = iklan; Firmware = hanya dibaca; Malware = merusak. Search engine bekerja Crawling → Indexing (4 sinyal) → Ranking.',
          snippet: 'Penjelasan lengkap dari slide 3–4 dan 5–6 Drive: klasifikasi software, kelebihan/kekurangan Microsoft Edge, 4 sinyal Indexing, dan operator pencarian.',
          html: `
            <h3>1. Jenis Software Berdasarkan Distribusi (No. 8 &amp; 10)</h3>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Jenis</th><th>Penjelasan Sesuai Slide</th><th>Contoh</th></tr></thead>
                <tbody>
                  <tr><td><strong>Freeware</strong></td><td>Software gratis yang <strong>tidak memiliki batas waktu</strong> pemakaian. <em>(Jawaban No. 8)</em></td><td>GIMP, Audacity, LibreOffice, Mozilla Firefox</td></tr>
                  <tr><td><strong>Adware</strong></td><td>Memunculkan <strong>layanan iklan</strong> pada komputer; berbahaya karena bisa diam-diam memasang diri. <em>(Jawaban No. 10)</em></td><td>Software sisipan pop-up iklan</td></tr>
                  <tr><td><strong>Firmware</strong></td><td>Penyimpanan perangkat lunak yang <strong>hanya bisa dibaca</strong> (<em>read-only</em>).</td><td>IBM, ARCS (Silicon Graphics), Common Firmware Environment, RTAS (IBM)</td></tr>
                  <tr><td><strong>Malware</strong></td><td>Software berbahaya yang dapat <strong>merusak</strong> sistem apabila disalahgunakan.</td><td>Adware, spyware, trojan, ransomware, botnet, worm</td></tr>
                  <tr><td><strong>Open Source / Shareware</strong></td><td><em>Open Source:</em> kode sumber terbuka, lisensi <strong>GPL</strong> (Linux, VLC). <em>Shareware:</em> untuk keperluan/uji coba tertentu (IDM, WinRAR).</td><td>Linux, Android, IDM, WinRAR</td></tr>
                </tbody>
              </table>
            </div>

            <h3>2. Pengolah Dokumen (No. 11) &amp; Microsoft Edge (No. 15)</h3>
            <ul>
              <li><strong>Software Pemrosesan Dokumen:</strong> Microsoft Word, WPS Office, Office 365.</li>
              <li><strong>Microsoft Edge:</strong> Browser bawaan OS Windows, resmi dirilis <strong>29 Juli 2015</strong>. <em>Kelebihan:</em> UI mirip Chrome, tanpa instalasi tambahan, punya fitur <em>Page Markup &amp; Annotation</em>. <em>Kekurangan:</em> butuh hardware cukup tinggi &amp; search engine bawaannya Bing.</li>
            </ul>

            <h3>3. Cara Kerja Search Engine — 3 Tahap (No. 16)</h3>
            <ul>
              <li><strong>1. Crawling:</strong> Proses mencari informasi di internet memakai perangkat lunak <em>web crawls</em> ("search engine bots" / laba-laba).</li>
              <li><strong>2. Indexing:</strong> URL dicatat dengan angka relevansi berdasarkan <strong>4 sinyal</strong>: (a) <em>keywords</em>, (b) tipe konten / <em>Schema microdata</em>, (c) kebaruan/waktu update terakhir, dan (d) interaksi/kunjungan pengguna.</li>
              <li><strong>3. Ranking:</strong> Mengurutkan seluruh hasil pencarian dari yang paling relevan berdasarkan analisis tahap indexing.</li>
            </ul>

            <h3>4. Operator Kata Kunci Pencarian (No. 17)</h3>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Operator</th><th>Fungsi</th><th>Contoh di Slide &amp; Kisi-kisi</th></tr></thead>
                <tbody>
                  <tr><td><code>site:</code></td><td>Membatasi pencarian ke situs web tertentu.</td><td><code>teknologi site:bbc.com</code></td></tr>
                  <tr><td><code>filetype:</code></td><td>Mencari jenis/ekstensi file tertentu.</td><td><code>energi surya filetype:pdf</code></td></tr>
                  <tr><td><code>intitle:</code></td><td>Mencari kata tertentu di dalam judul halaman.</td><td><code>intitle:robot</code></td></tr>
                  <tr><td><code>"..."</code></td><td>Mencari frasa persis (tambahan dari slide 5–6).</td><td><code>"definisi serendipity"</code></td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          id: 'kti-c-word',
          folderId: 'kti-c',
          order: 4,
          title: 'MS Word & Office (Toolbar Font 1–10) — No. 12–14, 18–20',
          tags: ['materi', 'penting'],
          tldr: 'WYSIWYG = tampilan layar sama persis dengan hasil cetak. Pahami fungsi Tab Menu, 10 tombol Font, 4 tombol perataan paragraf, dan Tab Insert → Shapes.',
          snippet: 'Penjelasan dari slide 3–4 & 7 Perangkat Pengolah Kata: WYSIWYG, Tab Home/Reference/Layout/Design, Transitions, Font 1–10, dan Shapes.',
          html: `
            <h3>1. Fitur WYSIWYG (No. 12) &amp; Tab Menu (No. 13–14, 20)</h3>
            <ul>
              <li><strong>WYSIWYG (What You See Is What You Get):</strong> Fitur yang memastikan apa yang terlihat di layar monitor sama dengan hasil cetak di kertas nanti (mulai ada sejak Word untuk Macintosh 1985).</li>
              <li><strong>Tab Menu MS Word (No. 13):</strong> <strong>Tab Home</strong> (Font, Paragraf, Styles), <strong>Tab Reference</strong> (Sitasi, Daftar Pustaka, Caption), <strong>Tab Layout</strong> (Margins, Orientation, Size, Break), dan <strong>Tab Design</strong> (Tema, Watermark, Page Color/Borders).</li>
              <li><strong>Efek Masuk/Keluar Slide (No. 14):</strong> <strong>Transitions</strong> (pengaturan transisi slide PPT). Tab lain di kisi-kisi: <em>Tab Insert</em> (shapes, gambar, link, chart, formula), <em>Tab Draw</em> (coretan), <em>Tab Design</em> (desain/template).</li>
              <li><strong>Menambah Elemen Bentuk (No. 20):</strong> Persegi panjang, lingkaran, elips, dll. ada di <strong>Tab Insert → tombol Shapes</strong>.</li>
            </ul>

            <h3>2. Simulasi Klik 10 Tombol Grup Font (No. 18 — Sesuai Slide 7)</h3>
            <div class="word-ribbon" id="fontRibbon">
              <div class="ribbon-row">
                <button type="button" class="ribbon-btn active" data-font-idx="1"><span class="num-dot">1</span> Calibri (Body) ▾</button>
                <button type="button" class="ribbon-btn" data-font-idx="2"><span class="num-dot">2</span> 11 ▾ A▲ A▼</button>
                <button type="button" class="ribbon-btn" data-font-idx="3"><span class="num-dot">3</span> Aa ▾</button>
                <button type="button" class="ribbon-btn" data-font-idx="4"><span class="num-dot">4</span> A⌫</button>
              </div>
              <div class="ribbon-row">
                <button type="button" class="ribbon-btn" data-font-idx="5"><span class="num-dot">5</span> <strong>B</strong> <em>I</em> <u>U</u></button>
                <button type="button" class="ribbon-btn" data-font-idx="6"><span class="num-dot">6</span> <s>abc</s></button>
                <button type="button" class="ribbon-btn" data-font-idx="7"><span class="num-dot">7</span> x<sub>2</sub> x<sup>2</sup></button>
                <button type="button" class="ribbon-btn" data-font-idx="8"><span class="num-dot">8</span> A✦</button>
                <button type="button" class="ribbon-btn" data-font-idx="9"><span class="num-dot">9</span> <span style="background:#FDE68A;color:#1E201D;padding:0 3px;border-radius:2px;">ab</span></button>
                <button type="button" class="ribbon-btn" data-font-idx="10"><span class="num-dot">10</span> <span style="border-bottom:3px solid #DC2626;font-weight:700;">A</span></button>
              </div>
              <div class="ribbon-detail">
                <strong id="ribbonTitle" style="color:var(--brand);display:block;margin-bottom:2px;">No. 1 — Jenis Font</strong>
                <span id="ribbonDesc">Mengatur jenis huruf (misalnya Calibri, Times New Roman, Arial).</span>
              </div>
            </div>

            <h3>3. Perataan Paragraf (No. 19)</h3>
            <div class="align-grid">
              <div class="align-box"><svg width="24" height="18" viewBox="0 0 28 22" fill="none" stroke="currentColor" stroke-width="2"><line x1="2" y1="3" x2="26" y2="3"/><line x1="2" y1="9" x2="18" y2="9"/><line x1="2" y1="15" x2="24" y2="15"/><line x1="2" y1="21" x2="14" y2="21"/></svg><strong>Rata Kiri</strong></div>
              <div class="align-box"><svg width="24" height="18" viewBox="0 0 28 22" fill="none" stroke="currentColor" stroke-width="2"><line x1="2" y1="3" x2="26" y2="3"/><line x1="6" y1="9" x2="22" y2="9"/><line x1="3" y1="15" x2="25" y2="15"/><line x1="8" y1="21" x2="20" y2="21"/></svg><strong>Rata Tengah</strong></div>
              <div class="align-box"><svg width="24" height="18" viewBox="0 0 28 22" fill="none" stroke="currentColor" stroke-width="2"><line x1="2" y1="3" x2="26" y2="3"/><line x1="10" y1="9" x2="26" y2="9"/><line x1="4" y1="15" x2="26" y2="15"/><line x1="14" y1="21" x2="26" y2="21"/></svg><strong>Rata Kanan</strong></div>
              <div class="align-box"><svg width="24" height="18" viewBox="0 0 28 22" fill="none" stroke="currentColor" stroke-width="2"><line x1="2" y1="3" x2="26" y2="3"/><line x1="2" y1="9" x2="26" y2="9"/><line x1="2" y1="15" x2="26" y2="15"/><line x1="2" y1="21" x2="26" y2="21"/></svg><strong>Rata Sama</strong></div>
            </div>
            <div class="warn-box"><strong>Catatan:</strong> Di kisi-kisi tertulis urutan "(dari kiri) rata kanan, rata tengah, rata kiri, rata sama", namun di tampilan asli MS Word dari kiri adalah <strong>Rata Kiri → Rata Tengah → Rata Kanan → Rata Sama (Justify)</strong>. Kenali ikon garisnya!</div>
          `
        }
);
