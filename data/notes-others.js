window.UTS_NOTES = window.UTS_NOTES || [];
window.UTS_NOTES.push(
// ==================== 2. KONSEP TI A (Bu Riski) ====================
        {
          id: 'ktia-periferal',
          folderId: 'kti-a',
          order: 1,
          title: 'M5–M6: Periferal Komputer (Jenis & Instalasi)',
          tags: ['materi', 'hafalan'],
          tldr: 'Periferal adalah perangkat tambahan di luar komponen inti (CPU, RAM, motherboard) untuk memperluas fungsi input, output, storage, atau keduanya (I/O).',
          snippet: 'Pengertian periferal, klasifikasi Input/Output/Storage/I/O, ciri plug & play, dan 7 tahapan instalasi serta troubleshooting.',
          html: `
            <h3>1. Pengertian &amp; Ciri Utama</h3>
            <p><strong>Periferal</strong> berada di luar komponen inti (CPU, RAM, motherboard). Komputer umumnya tetap bisa menyala tanpa periferal, bisa dipasang-lepas (<em>plug and play</em> via USB/HDMI/Bluetooth), dan sebagian butuh <em>driver</em>.</p>
            <h3>2. 4 Kelompok Periferal</h3>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Kategori</th><th>Contoh Perangkat</th></tr></thead>
                <tbody>
                  <tr><td><strong>Input</strong></td><td>Keyboard, mouse, scanner, webcam, microphone, barcode scanner, pen tablet, joystick/VR controller</td></tr>
                  <tr><td><strong>Output</strong></td><td>Monitor, printer, speaker, proyektor, plotter</td></tr>
                  <tr><td><strong>Storage</strong></td><td>HDD eksternal, SSD eksternal, flashdisk, SD card, CD/DVD</td></tr>
                  <tr><td><strong>Input/Output (I/O)</strong></td><td>Touchscreen, modem, headset, kartu jaringan (LAN/Wi-Fi NIC), Bluetooth adapter</td></tr>
                </tbody>
              </table>
            </div>
            <h3>3. Alur Instalasi &amp; Konfigurasi</h3>
            <ul>
              <li><strong>Persiapan &amp; Koneksi:</strong> Cek kabel/baterai → colok ke port yang pas (USB, HDMI/VGA, audio 3.5mm, Bluetooth) → nyalakan tombol power perangkat.</li>
              <li><strong>Deteksi &amp; Driver:</strong> Tunggu <em>Plug &amp; Play</em> atau install driver (CD/website resmi/Windows Update untuk printer, scanner, pen tablet).</li>
              <li><strong>Konfigurasi, Uji &amp; Catat:</strong> Atur resolusi/default printer → tes fungsi → kalau error cek kabel, ganti port, restart, atau cek <em>Device Manager</em>.</li>
            </ul>
          `
        },
        {
          id: 'ktia-bilangan',
          folderId: 'kti-a',
          order: 2,
          title: 'M8: Konversi Bilangan, Komplemen & Aritmatika Biner',
          tags: ['materi', 'rumus', 'penting'],
          tldr: 'Ubah basis ke desimal dengan nilai tempat, dari desimal dengan pembagian berulang, dan biner ke oktal/heksa dengan kelompok 3/4 bit. Pengurangan biner dapat memakai komplemen 2.',
          snippet: 'Panduan langkah demi langkah konversi biner, oktal, desimal, dan heksadesimal; dilengkapi visual nilai tempat, pembagian berulang, dan pengelompokan bit.',
          html: `
            <h3>1. Kenalan dengan Basis Bilangan</h3>
            <p><strong>Basis</strong> memberi tahu berapa banyak simbol yang dipakai sebelum nilainya naik ke posisi berikutnya. Ibarat odometer, saat satu posisi melewati digit terakhir (misalnya 9 ke 0), posisinya kembali ke 0 dan digit di sebelah kiri bertambah satu.</p>
            <div class="base-grid">
              <div class="base-card"><strong>Desimal · basis 10</strong><span>Digit 0–9</span><code>583<sub>(10)</sub></code></div>
              <div class="base-card"><strong>Biner · basis 2</strong><span>Digit 0–1</span><code>1011<sub>(2)</sub></code></div>
              <div class="base-card"><strong>Oktal · basis 8</strong><span>Digit 0–7</span><code>157<sub>(8)</sub></code></div>
              <div class="base-card"><strong>Heksadesimal · basis 16</strong><span>Digit 0–9 dan A–F</span><code>2F<sub>(16)</sub></code></div>
            </div>
            <div class="analogy-box"><strong>Ingat:</strong> A pada heksadesimal bernilai 10, B = 11, C = 12, D = 13, E = 14, dan F = 15. Angka kecil dalam tanda kurung menunjukkan basisnya, jadi <code>10<sub>(2)</sub></code> bukan sepuluh desimal—nilainya dua.</div>

            <h3>2. Basis Apa Pun → Desimal: Gunakan Nilai Tempat</h3>
            <p>Kalikan setiap digit dengan basis yang dipangkatkan sesuai posisinya. Posisi paling kanan selalu pangkat 0; semakin ke kiri, pangkatnya naik satu.</p>
            <div class="conversion-visual">
              <div class="visual-title">Contoh: ubah 110101<sub>(2)</sub> ke desimal</div>
              <div class="place-row"><span>Digit</span><b>1</b><b>1</b><b>0</b><b>1</b><b>0</b><b>1</b></div>
              <div class="place-row"><span>Nilai tempat</span><b>2<sup>5</sup></b><b>2<sup>4</sup></b><b>2<sup>3</sup></b><b>2<sup>2</sup></b><b>2<sup>1</sup></b><b>2<sup>0</sup></b></div>
              <div class="place-row"><span>Hasil kali</span><b>32</b><b>16</b><b>0</b><b>4</b><b>0</b><b>1</b></div>
              <div class="visual-result">32 + 16 + 0 + 4 + 0 + 1 = <strong>53<sub>(10)</sub></strong></div>
            </div>
            <p>Aturan yang sama berlaku untuk basis lain. Contoh: <code>57<sub>(8)</sub> = 5×8 + 7×1 = 47<sub>(10)</sub></code>; <code>2F<sub>(16)</sub> = 2×16 + 15×1 = 47<sub>(10)</sub></code>.</p>

            <h3>3. Desimal → Biner, Oktal, atau Heksa: Bagi Berulang</h3>
            <p><strong>Langkahnya:</strong> bagi angka dengan basis tujuan, catat sisanya, lalu bagi hasil bagi tersebut lagi. Berhenti saat hasil bagi 0. <strong>Baca sisa dari bawah ke atas</strong> untuk mendapatkan jawaban.</p>
            <div class="base-example-grid">
              <div class="conversion-visual">
                <div class="visual-title">45<sub>(10)</sub> → biner (bagi 2)</div>
                <table class="division-table"><tbody>
                  <tr><td>45 ÷ 2</td><td>22</td><td>sisa 1</td></tr>
                  <tr><td>22 ÷ 2</td><td>11</td><td>sisa 0</td></tr>
                  <tr><td>11 ÷ 2</td><td>5</td><td>sisa 1</td></tr>
                  <tr><td>5 ÷ 2</td><td>2</td><td>sisa 1</td></tr>
                  <tr><td>2 ÷ 2</td><td>1</td><td>sisa 0</td></tr>
                  <tr><td>1 ÷ 2</td><td>0</td><td>sisa 1</td></tr>
                </tbody></table>
                <div class="visual-result">Baca sisa dari bawah ↑ <strong>101101<sub>(2)</sub></strong></div>
              </div>
              <div class="conversion-visual">
                <div class="visual-title">400<sub>(10)</sub> → oktal (bagi 8)</div>
                <table class="division-table"><tbody>
                  <tr><td>400 ÷ 8</td><td>50</td><td>sisa 0</td></tr>
                  <tr><td>50 ÷ 8</td><td>6</td><td>sisa 2</td></tr>
                  <tr><td>6 ÷ 8</td><td>0</td><td>sisa 6</td></tr>
                </tbody></table>
                <div class="visual-result">Baca sisa dari bawah ↑ <strong>620<sub>(8)</sub></strong></div>
              </div>
              <div class="conversion-visual">
                <div class="visual-title">1998<sub>(10)</sub> → heksa (bagi 16)</div>
                <table class="division-table"><tbody>
                  <tr><td>1998 ÷ 16</td><td>124</td><td>sisa 14 = E</td></tr>
                  <tr><td>124 ÷ 16</td><td>7</td><td>sisa 12 = C</td></tr>
                  <tr><td>7 ÷ 16</td><td>0</td><td>sisa 7</td></tr>
                </tbody></table>
                <div class="visual-result">Baca sisa dari bawah ↑ <strong>7CE<sub>(16)</sub></strong></div>
              </div>
            </div>

            <h3>4. Biner ↔ Oktal/Heksa: Kelompokkan Bit</h3>
            <p>Karena <strong>8 = 2<sup>3</sup></strong>, satu digit oktal setara dengan 3 bit. Karena <strong>16 = 2<sup>4</sup></strong>, satu digit heksa setara dengan 4 bit. Untuk biner ke basis lain, kelompokkan mulai dari kanan; jika kelompok paling kiri kurang, tambahkan nol di depannya.</p>
            <div class="conversion-visual">
              <div class="visual-title">Biner → oktal: kelompokkan per 3 bit</div>
              <div class="grouping-row"><span class="bit-group">110</span><span class="bit-group">101</span><span class="bit-group">001</span><span class="group-arrow">→</span><span class="bit-group group-answer">6</span><span class="bit-group group-answer">5</span><span class="bit-group group-answer">1</span></div>
              <p><code>110 101 001<sub>(2)</sub> = 651<sub>(8)</sub></code> (setiap kelompok dibaca sebagai satu digit oktal).</p>
            </div>
            <div class="conversion-visual">
              <div class="visual-title">Biner → heksa: kelompokkan per 4 bit</div>
              <div class="grouping-row"><span class="bit-group">1001</span><span class="bit-group">1010</span><span class="group-arrow">→</span><span class="bit-group group-answer">9</span><span class="bit-group group-answer">A</span></div>
              <p><code>1001 1010<sub>(2)</sub> = 9A<sub>(16)</sub></code>; kelompok <code>1010</code> bernilai 10 desimal, yaitu A heksadesimal.</p>
            </div>
            <div class="conversion-visual">
              <div class="visual-title">Heksa → biner: ubah tiap digit menjadi tepat 4 bit</div>
              <div class="grouping-row"><span class="bit-group">9</span><span class="bit-group">A</span><span class="bit-group">F</span><span class="group-arrow">→</span><span class="bit-group group-answer">1001</span><span class="bit-group group-answer">1010</span><span class="bit-group group-answer">1111</span></div>
              <p><code>9AF<sub>(16)</sub> = 1001 1010 1111<sub>(2)</sub></code>, seperti contoh pada materi kuliah. Untuk oktal, caranya sama tetapi setiap digit diubah menjadi tepat 3 bit: <code>257<sub>(8)</sub> = 010 101 111<sub>(2)</sub> = 10101111<sub>(2)</sub></code>.</p>
            </div>
            <div class="warn-box"><strong>Jangan tertukar:</strong> Saat mengubah <em>biner ke</em> oktal/heksa, kelompokkan bit dari kanan dan tambahkan nol hanya di sisi kiri bila perlu. Saat mengubah <em>oktal/heksa ke</em> biner, setiap digit harus punya lebar tetap: 3 bit untuk oktal, 4 bit untuk heksa.</div>

            <h3>5. Ringkasan: Pilih Jalur yang Paling Mudah</h3>
            <div class="conversion-flow" aria-label="Alur memilih metode konversi">
              <span class="flow-node">Biner</span><span class="flow-arrow">⇄</span><span class="flow-node">Oktal / Heksa</span><span class="flow-note">kelompokkan 3 / 4 bit</span>
              <span class="flow-node">Basis apa pun</span><span class="flow-arrow">→</span><span class="flow-node">Desimal</span><span class="flow-note">kalikan digit × basis<sup>posisi</sup></span>
              <span class="flow-node">Desimal</span><span class="flow-arrow">→</span><span class="flow-node">Basis tujuan</span><span class="flow-note">bagi berulang, baca sisa dari bawah</span>
            </div>

            <h3>6. Konsep Komplemen (Mengubah Kurang Jadi Tambah)</h3>
            <div class="two-col">
              <div class="sub-card">
                <h4>Desimal: Komplemen 9 &amp; 10</h4>
                <ul>
                  <li><strong>Komplemen 9:</strong> Kurangkan tiap digit dari 9 (mis. <code>123 → 876</code>).</li>
                  <li><strong>Komplemen 10:</strong> Komplemen 9 + 1 (<code>876 + 1 = 877</code>).</li>
                </ul>
              </div>
              <div class="sub-card">
                <h4>Biner: Komplemen 1 &amp; 2</h4>
                <ul>
                  <li><strong>Komplemen 1:</strong> Balik semua bit (<code>0 → 1</code>, <code>1 → 0</code>).</li>
                  <li><strong>Komplemen 2:</strong> Komplemen 1 + <code>1</code> pada bit paling kanan (LSB).</li>
                </ul>
              </div>
            </div>
            <h3>7. Bit Bertanda &amp; Aritmatika Biner</h3>
            <ul>
              <li><strong>Bit Tanda (MSB paling kiri):</strong> <code>0</code> = Positif, <code>1</code> = Negatif. Contoh <code>+45 = 0101101</code>, sedangkan <code>-45 = 1010011</code> (komplemen-2).</li>
              <li><strong>Penjumlahan Biner:</strong> <code>0+0=0</code>, <code>0+1=1</code>, <code>1+0=1</code>, <code>1+1=0 (carry 1)</code>.</li>
              <li><strong>Pengurangan (A - B):</strong> Negasikan B (ubah ke komplemen-2) lalu jumlahkan dengan A; jika ada <em>carry</em> berlebih di kiri, abaikan.</li>
            </ul>
          `
        },

// ==================== 4. PBED (Bu Kartika) ====================
        {
          id: 'pbed-ekodig',
          folderId: 'pbed',
          order: 1,
          title: 'M2–M3: Ekonomi Digital & Ekonomi Kreatif',
          tags: ['materi', 'hafalan'],
          tldr: 'Ekonomi digital (Don Tapscott, 1995) mengubah fokus dari "apa bisnismu" menjadi "bagaimana model bisnis digitalmu". Ekonomi kreatif bertumpu pada ide & kekayaan intelektual.',
          snippet: 'Konsep New Economy Don Tapscott, evolusi Web 1.0–4.0, ciri dan faktor pendorong ekonomi kreatif.',
          html: `
            <h3>1. Ekonomi Baru &amp; Ekonomi Digital (M2)</h3>
            <ul>
              <li><strong>Tokoh &amp; Istilah:</strong> Dikenalkan oleh <strong>Don Tapscott (1995)</strong> lewat buku <em>The Digital Economy</em>. Disebut juga <em>internet economy</em> atau <em>new economy</em>.</li>
              <li><strong>Pergeseran Paradigma:</strong> TI bukan sekadar alat bantu, melainkan <em>enabler &amp; strategic weapon</em>. Pertanyaannya bergeser ke <strong>"how is your digital business model?"</strong>.</li>
              <li><strong>Evolusi Web:</strong> Web 1.0 (baca/statis) → Web 2.0 (interaktif/medsos) → Web 3.0 (semantik/terhubung) → Web 4.0 (2020–sekarang: asisten virtual/AI di dunia virtual).</li>
            </ul>
            <h3>2. Ekonomi Kreatif (M3)</h3>
            <p>Proses penciptaan, produksi, dan distribusi barang/jasa yang bertumpu pada <strong>kreativitas dan kemampuan intelektual</strong>.</p>
            <ul>
              <li><strong>Ciri-ciri (Sopanah, 2020):</strong> Berbasis ide, ada kreasi intelektual, distribusi langsung &amp; tak langsung, butuh kerja sama, mudah diganti, tanpa batasan.</li>
              <li><strong>Keuntungan Pemasaran Digital:</strong> Target demografi/domisili presisi, hasil cepat terlihat, biaya jauh lebih murah, komunikasi dua arah langsung dengan konsumen.</li>
            </ul>
          `
        },
        {
          id: 'pbed-bisnis-bmc',
          folderId: 'pbed',
          order: 2,
          title: 'M4–M5: Pengantar Bisnis & 9 Elemen BMC',
          tags: ['materi', 'penting'],
          tldr: 'Bisnis bertujuan meraih laba & memenuhi kebutuhan masyarakat lewat 5 fungsi. Business Model Canvas (Osterwalder, 2005) memetakan model bisnis ke dalam 9 blok.',
          snippet: '5 fungsi utama bisnis (SDM, Pemasaran, Produksi, Administrasi, Keuangan) dan 9 blok Business Model Canvas.',
          html: `
            <h3>1. Pengantar &amp; 5 Fungsi Bisnis (M4)</h3>
            <p>Bisnis adalah aktivitas terorganisir untuk menghasilkan dan menjual barang/jasa demi memperoleh keuntungan (<em>profit</em>).</p>
            <div class="pill-row">
              <span class="pill-item">1. SDM (rekrut &amp; latih)</span>
              <span class="pill-item">2. Pemasaran (distribusi)</span>
              <span class="pill-item">3. Produksi (buat produk)</span>
              <span class="pill-item">4. Administrasi &amp; Manajemen</span>
              <span class="pill-item">5. Keuangan (atur dana)</span>
            </div>
            <h3>2. Business Model Canvas — Alexander Osterwalder 2005 (M5)</h3>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>No</th><th>Elemen BMC</th><th>Pertanyaan Kuncinya</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td><strong>Customer Segments</strong></td><td>Siapa target pelanggan yang kita layani?</td></tr>
                  <tr><td>2</td><td><strong>Value Propositions</strong></td><td>Nilai/solusi apa yang kita tawarkan ke pelanggan?</td></tr>
                  <tr><td>3</td><td><strong>Channels</strong></td><td>Lewat jalur apa produk/nilai sampai ke pelanggan?</td></tr>
                  <tr><td>4</td><td><strong>Customer Relationships</strong></td><td>Bagaimana cara menjalin &amp; menjaga hubungan pelanggan?</td></tr>
                  <tr><td>5</td><td><strong>Revenue Streams</strong></td><td>Dari mana arus uang/pendapatan bisnis masuk?</td></tr>
                  <tr><td>6</td><td><strong>Key Resources</strong></td><td>Aset utama apa yang dibutuhkan agar bisnis jalan?</td></tr>
                  <tr><td>7</td><td><strong>Key Activities</strong></td><td>Aktivitas inti apa yang wajib dijalankan?</td></tr>
                  <tr><td>8</td><td><strong>Key Partnerships</strong></td><td>Siapa mitra/pemasok kunci yang diajak kerja sama?</td></tr>
                  <tr><td>9</td><td><strong>Cost Structure</strong></td><td>Apa saja komponen biaya terbesar operasional?</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          id: 'pbed-hukum',
          folderId: 'pbed',
          order: 3,
          title: 'M6: Jenis Badan Hukum Bisnis',
          tags: ['materi', 'hafalan'],
          tldr: 'Bedakan badan usaha dari pemilik modal dan batas tanggung jawabnya: PT memisahkan harta pribadi dari perusahaan (terbatas saham), sedangkan Firma tanggung jawabnya tidak terbatas.',
          snippet: 'Perbedaan PT, CV, Firma (FA), Koperasi, Joint Venture, Holding Company, dan Trust/Kartel.',
          html: `
            <h3>Ringkasan Jenis Organisasi Niaga</h3>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Bentuk Usaha</th><th>Ciri Utama</th></tr></thead>
                <tbody>
                  <tr><td><strong>Perseroan Terbatas (PT)</strong></td><td>Berbadan hukum; modal terbagi atas <strong>saham/sero</strong>; harta perusahaan terpisah dari harta pribadi; tanggung jawab pemilik <strong>terbatas</strong> pada nilai saham.</td></tr>
                  <tr><td><strong>Perseroan Komanditer (CV)</strong></td><td>Dimiliki oleh dua orang atau lebih yang bekerja sama mencapai tujuan bisnis (ada sekutu aktif &amp; pasif).</td></tr>
                  <tr><td><strong>Firma (FA)</strong></td><td>Persekutuan dua orang atau lebih dengan nama bersama; tanggung jawab terbagi rata dan <strong>tidak terbatas</strong> ke harta pribadi.</td></tr>
                  <tr><td><strong>Koperasi</strong></td><td>Dimiliki dan dioperasikan oleh anggota demi kepentingan/kesejahteraan bersama.</td></tr>
                  <tr><td><strong>Joint Venture</strong></td><td>Kerja sama beberapa perusahaan dari berbagai negara menjadi satu usaha untuk kekuatan ekonomi bersama.</td></tr>
                  <tr><td><strong>Holding Company</strong></td><td>Perusahaan induk besar yang menguasai sebagian besar saham beberapa perusahaan lain.</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          id: 'pbed-ecom',
          folderId: 'pbed',
          order: 4,
          title: 'M7–M8: E-Commerce & Digital Enterprise',
          tags: ['materi', 'hafalan'],
          tldr: 'E-Commerce mengubah relasi bisnis dari one-to-one menjadi many-to-many. Digital Enterprise memanfaatkan TI untuk efisiensi proses, inovasi, dan pengalaman pelanggan.',
          snippet: 'Karakteristik E-Commerce, relasi many-to-many, serta faktor pendorong, tujuan, dan dampak Digital Enterprise.',
          html: `
            <h3>1. E-Commerce &amp; E-Business (M7)</h3>
            <ul>
              <li><strong>Inti E-Commerce:</strong> Perdagangan barang/jasa lewat jaringan elektronik/internet antara konsumen, manufaktur, ISP, dan perantara (B2B maupun B2C).</li>
              <li><strong>Pergeseran Relasi:</strong> Dari <em>one-to-one relationship</em> (konvensional) menjadi <strong>many-to-many relationship</strong> yang lebih cepat, baik, dan murah.</li>
              <li><strong>3 Karakteristik Dasar:</strong> Terjadinya transaksi, adanya pertukaran barang/jasa, dan berbasis internet.</li>
            </ul>
            <h3>2. Digital Enterprise / Perusahaan Digital (M8)</h3>
            <ul>
              <li><strong>Faktor Pendorong:</strong> Perubahan regulasi, pergeseran digital industri, kemampuan teknologi, persaingan baru, dan ekspektasi konsumen.</li>
              <li><strong>Dampak Positif:</strong> Produktivitas &amp; kolaborasi naik, <em>customer experience</em> lebih baik, inovasi meningkat, serta transparansi &amp; akuntabilitas bisnis.</li>
            </ul>
          `
        },

        // ==================== 5. MATEMATIKA (Bu Alona) ====================
        {
          id: 'mtk-himpunan',
          folderId: 'mtk',
          order: 1,
          title: 'Himpunan: Penyajian, Keanggotaan & Simbol Baku',
          tags: ['materi', 'rumus'],
          tldr: 'Himpunan adalah kumpulan objek yang berbeda. Hati-hati membedakan anggota biasa (a) dengan himpunan bersarang ({a}) pada soal keanggotaan ∈ / ∉.',
          snippet: 'Enumerasi, keanggotaan x ∈ A vs x ∉ A, himpunan bersarang K = {{}}, dan simbol baku P, N, Z, Q, R, C, U.',
          html: `
            <h3>1. Definisi &amp; Cara Enumerasi</h3>
            <p><strong>Himpunan (set)</strong> adalah kumpulan objek-objek yang berbeda (disebut elemen/anggota). Dengan <em>enumerasi</em>, semua anggotanya didaftarkan di dalam kurung kurawal, misal <code>A = {1, 2, 3, 4}</code>.</p>
            <h3>2. Jebakan Keanggotaan (<code>∈</code> vs <code>∉</code>)</h3>
            <p>Perhatikan contoh penting dari slide agar tidak tertukar antara elemen dan himpunan di dalam himpunan:</p>
            <div class="analogy-box">
              Misalkan <code>P1 = {a, b}</code>, <code>P2 = {{a, b}}</code>, <code>P3 = {{{a, b}}}</code>:<br/>
              • <code>a ∈ P1</code> (benar), tapi <code>a ∉ P2</code> (karena isi P2 bukan <code>a</code>, melainkan himpunan <code>{a, b}</code>).<br/>
              • <code>P1 ∈ P2</code> (benar), tapi <code>P1 ∉ P3</code>.
            </div>
            <h3>3. Simbol-Simbol Baku</h3>
            <div class="pill-row">
              <span class="pill-item"><code>P</code> = Bulat positif {1,2,3,...}</span>
              <span class="pill-item"><code>N</code> = Bilangan alami {1,2,...}</span>
              <span class="pill-item"><code>Z</code> = Bilangan bulat {...,-1,0,1,...}</span>
              <span class="pill-item"><code>Q</code> = Rasional</span>
              <span class="pill-item"><code>R</code> = Riil</span>
              <span class="pill-item"><code>C</code> = Kompleks</span>
              <span class="pill-item"><code>U</code> = Semesta</span>
            </div>
          `
        },
        {
          id: 'mtk-permutasi',
          folderId: 'mtk',
          order: 2,
          title: 'Permutasi & Kombinasi (Matematika Diskrit)',
          tags: ['materi', 'rumus', 'penting'],
          tldr: 'Bedakan lewat urutan: Permutasi MEMPERHATIKAN urutan (AB ≠ BA), sedangkan Kombinasi MENGABAIKAN urutan ({a,b} = {b,a}).',
          snippet: 'Faktorial (0! = 1), rumus P(n,r) dan C(n,r), trik blok unsur bersama, serta contoh soal klasik.',
          html: `
            <h3>1. Faktorial &amp; Perbedaan Inti</h3>
            <p><code>n! = n × (n-1) × ... × 1</code> dan <strong><code>0! = 1</code></strong>.</p>
            <div class="two-col">
              <div class="sub-card">
                <h4>Permutasi P(n, r)</h4>
                <p style="font-size:13.5px;"><strong>Urutan DIPERHATIKAN</strong> (Ketua ≠ Bendahara; AB ≠ BA).</p>
                <p><code>P(n, r) = n! / (n - r)!</code></p>
                <p style="font-size:12.5px;color:var(--text-muted);">Jika <code>r = n</code>, hasilnya <code>n!</code>.</p>
              </div>
              <div class="sub-card">
                <h4>Kombinasi C(n, r)</h4>
                <p style="font-size:13.5px;"><strong>Urutan DIABAIKAN</strong> (memilih panitia tanpa jabatan; {1,2} = {2,1}).</p>
                <p><code>C(n, r) = n! / (r! · (n - r)!)</code></p>
              </div>
            </div>
            <h3>2. Pola Soal yang Sering Muncul</h3>
            <ul>
              <li><strong>Harus selalu bersama:</strong> Misal permutasi <code>ABCDEF</code> dengan <code>ABC</code> harus berdekatan → anggap <code>ABC</code> sebagai <strong>1 blok unsur</strong>, jadi total tinggal 4 unsur (<code>4! = 24</code>; kalau urutan di dalam blok boleh berubah, kalikan lagi dengan <code>3!</code>).</li>
              <li><strong>Pilih Ketua &amp; Bendahara dari 20 orang:</strong> Urutan penting → <code>20 × 19 = 380</code> cara.</li>
              <li><strong>Pilih 5 panitia dari 20 orang:</strong> Urutan tidak penting → <code>C(20, 5) = 15.504</code> cara.</li>
            </ul>
          `
        },
        {
          id: 'mtk-kompleks',
          folderId: 'mtk',
          order: 3,
          title: 'Sistem Bilangan Kompleks (Rektangular, Polar, Eksponensial)',
          tags: ['materi', 'rumus'],
          tldr: 'Bilangan kompleks z = x + iy menggabungkan bagian riil (x) dan imajiner (y, dengan i² = -1). Bisa ditulis dalam bentuk Rektangular, Polar, atau Eksponensial.',
          snippet: 'Definisi i = √-1, bidang Argand, konversi r = √(a²+b²) dan θ = arctan(b/a), 4 kuadran sudut, dan penjumlahan/pengurangan.',
          html: `
            <h3>1. Dasar &amp; Bidang Argand</h3>
            <p>Bilangan imajiner berasal dari akar bilangan negatif: <code>i = √(-1)</code> sehingga <strong><code>i² = -1</code></strong> (di teknik/slide juga sering ditulis <code>j</code>). Penulisan <code>z = x + iy</code> digambarkan pada <strong>Bidang Argand</strong> dengan sumbu riil <code>x</code> dan sumbu imajiner <code>y</code>.</p>
            <h3>2. 3 Bentuk Penulisan &amp; Rumus Konversi</h3>
            <ul>
              <li><strong>Rektangular:</strong> <code>z = a + jb</code></li>
              <li><strong>Polar:</strong> <code>z = r (cos θ + j sin θ)</code>, dengan <code>r = √(a² + b²)</code> dan <code>θ = arctan(b / a)</code>.</li>
              <li><strong>Eksponensial:</strong> <code>z = r · e^(jθ)</code> (sudut <code>θ</code> dinyatakan dalam radian).</li>
            </ul>
            <h3>3. Letak Kuadran Sudut &amp; Operasi</h3>
            <ul>
              <li><strong>Kuadran:</strong> I (<code>0°–90°</code>) · II (<code>90°–180°</code>) · III (<code>180°–270°</code>) · IV (<code>270°–360°</code> atau <code>0° sampai -90°</code>).</li>
              <li><strong>Tambah / Kurang:</strong> Jumlahkan/kurangkan bagian riil dengan riil, dan imajiner dengan imajiner. Contoh: <code>(2 - j3) + (5 + j4) = 7 + j</code>.</li>
            </ul>
          `
        },

        // ==================== 6. ALGORITMA 1A, 1B & 1C ====================
        {
          id: 'algo-loop',
          folderId: 'algo',
          order: 1,
          title: 'Algo 1C: Looping & Nested Loop (QBASIC)',
          tags: ['materi', 'kode'],
          tldr: 'Looping mengulang instruksi dengan batas agar tidak infinite loop (pakai Flag, Kounter, FOR-NEXT, DO-LOOP, atau WHILE-WEND). Pada Nested Loop, loop terdalam selesai duluan dan tidak boleh saling berpotongan.',
          snippet: 'Teknik Panji (Flag) 999/XXX, Teknik Kounter, 3 statement loop QBASIC, dan syarat mutlak Nested Loop.',
          html: `
            <h3>1. Penghenti Loop: Teknik Flag vs Teknik Kounter</h3>
            <ul>
              <li><strong>Teknik Panji (Flag):</strong> Data semu di akhir daftar <code>DATA</code> (mis. <code>"XXX"</code> atau <code>999</code>) untuk mencegah <em>out of data</em> saat membaca data. Syarat: nilainya tidak dipakai di proses dan tipe datanya sama.</li>
              <li><strong>Teknik Kounter:</strong> Variabel khusus penghitung jumlah putaran agar loop berhenti tepat saat batas tercapai.</li>
            </ul>
            <h3>2. 3 Statement Loop di QBASIC</h3>
            <ul>
              <li><strong>FOR – NEXT:</strong> Dipakai jika jumlah putaran sudah diketahui (<code>FOR N = 1 TO 4 ... NEXT N</code>).</li>
              <li><strong>DO – LOOP</strong> &amp; <strong>WHILE – WEND:</strong> Dipakai saat perulangan bergantung pada kondisi tertentu.</li>
            </ul>
            <h3>3. Syarat Wajib Nested Loop (Loop Bersarang)</h3>
            <div class="warn-box"><strong>Jangan sampai salah:</strong> (1) Variabel kontrol tiap loop harus <strong>berbeda</strong>; (2) Loop dalam dan loop luar <strong>tidak boleh saling berpotongan (overlapping)</strong>—<code>NEXT</code> milik loop dalam wajib ditutup lebih dulu sebelum <code>NEXT</code> loop luar!</div>
            <div class="code-block">CLS
FOR N = 1 TO 4
  FOR K = 1 TO N
    PRINT K,
  NEXT K
  PRINT
NEXT N
END</div>
          `
        },
        {
          id: 'algo-array-1c',
          folderId: 'algo',
          order: 2,
          title: 'Algo 1C: Array 1D & 2D (Matriks QBASIC)',
          tags: ['materi', 'kode'],
          tldr: 'Array menyimpan banyak nilai bertipe data sama (homogen) dengan satu nama variabel berindeks. Array 2D memakai dua indeks (baris, kolom) yang dideklarasikan lewat DIM.',
          snippet: 'Aturan memori & tipe data array, indeks 1D, serta pembacaan baris-kolom matriks 2D menggunakan DIM Q(2,3).',
          html: `
            <h3>1. Aturan Penting Array</h3>
            <ul>
              <li><strong>Homogen:</strong> Array numerik hanya menampung angka; array string (akhiran <code>$</code>, mis. <code>Nama$(K)</code>) hanya menampung teks.</li>
              <li><strong>Alokasi Memori:</strong> Banyaknya data tidak boleh melebihi jumlah indeks/subskrip yang dipesan agar memori tidak boros atau error.</li>
            </ul>
            <h3>2. Array 2 Dimensi (Baris &amp; Kolom)</h3>
            <p>Pada <code>DIM Q(2,3)</code>, matriks punya <strong>2 baris dan 3 kolom</strong>. Saat diisi memakai nested loop (luar = baris <code>R</code>, dalam = kolom <code>C</code>), data dibaca mengisi baris ke-1 sampai penuh, baru pindah ke baris ke-2:</p>
            <div class="code-block">DIM Q(2,3)
DATA 6,3,5,8,7,9
FOR R = 1 TO 2
  FOR C = 1 TO 3
    READ Q(R,C)
  NEXT C
NEXT R
PRINT Q(2,1)   'Hasil: 8 (baris 2, kolom 1)
PRINT Q(1,2)   'Hasil: 3 (baris 1, kolom 2)</div>
          `
        },
        {
          id: 'algo-array-1a',
          folderId: 'algo',
          order: 3,
          title: 'Algo 1A: Dimensi Array 0D sampai 4D (Catatan Papan Tulis)',
          tags: ['materi', 'penting'],
          tldr: 'Dari catatan papan tulis Pak Egy: dimensi array bertambah seiring jumlah sumbu koordinatnya—mulai dari 0D (skalar) hingga 4D (ruang 3D + waktu).',
          snippet: 'Struktur 0D skalar, 1D vektor A(x), 2D matriks A(x,y) grayscale/BW, 3D kubus RGB/steganografi ASCII, dan 4D ruang+waktu.',
          html: `
            <h3>Peta Dimensi Array (0D → 4D)</h3>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Dimensi</th><th>Notasi</th><th>Bentuk &amp; Contoh Penerapan (Sesuai Papan Tulis)</th></tr></thead>
                <tbody>
                  <tr><td><strong>0D</strong></td><td><code>A = (1000)</code></td><td>Nilai tunggal (skalar), belum memiliki sumbu indeks.</td></tr>
                  <tr><td><strong>1D</strong></td><td><code>A(x)</code></td><td>Barisan 1 sumbu (vektor/daftar nilai), mis. <code>A(x₁)=10, A(x₂)=100</code>.</td></tr>
                  <tr><td><strong>2D</strong></td><td><code>A(x, y)</code></td><td>Tabel / Matriks (baris &amp; kolom). Contoh: tabel database, gambar <em>Grayscale</em> (0–255) &amp; <em>Black-White</em> (0–1).</td></tr>
                  <tr><td><strong>3D</strong></td><td><code>A(x, y, z)</code></td><td>Kubus berlapis. Contoh: citra warna <strong>RGB</strong> (3 lapisan R, G, B) dan teknik <strong>Steganografi</strong> (menyisipkan kode ASCII ke piksel gambar).</td></tr>
                  <tr><td><strong>4D</strong></td><td><code>A(x, y, z, t)</code></td><td>Array 3D yang ditambah dimensi <strong>Waktu (Time)</strong>, mis. rangkaian frame video/animasi <code>T₁, T₂, ...</code></td></tr>
                </tbody>
              </table>
            </div>
          `
        },
                {
                  id: 'algo-1b-basics',
                  folderId: 'algo',
                  order: 4,
                  title: 'Algo 1B: Dasar BASIC, Variabel & I/O',
                  tags: ['materi', 'kode'],
                  tldr: 'Program BASIC menerima data, mengolahnya, lalu menampilkan hasil. Kenali variabel, operator, INPUT, PRINT, serta pasangan DATA dan READ.',
                  snippet: 'Dasar pemrograman BASIC, alur input-proses-output, variabel dan konstanta, operator aritmatika, serta statement INPUT/PRINT/DATA/READ.',
                  html: `
                    <h3>1. Gambaran Dasar Program</h3>
                    <p><strong>Pemrograman</strong> adalah menyusun instruksi agar komputer menyelesaikan suatu masalah. Pola sederhana program adalah <strong>Input → Proses → Output</strong>: data dimasukkan, diolah, lalu hasilnya ditampilkan.</p>
                    <div class="conversion-flow" aria-label="Alur dasar program">
                      <span class="flow-node">INPUT</span><span class="flow-arrow">→</span>
                      <span class="flow-node">Proses dengan variabel dan operator</span><span class="flow-arrow">→</span>
                      <span class="flow-node">PRINT</span>
                    </div>
                    <p>BASIC adalah singkatan dari <em>Beginner's All-purpose Symbolic Instruction Code</em>. Sintaksnya dirancang agar relatif mudah dipelajari. Contoh lingkungan BASIC yang dibahas di materi antara lain GW-BASIC dan QuickBASIC; perkembangan berikutnya mencakup Visual Basic.</p>

                    <h3>2. Variabel, Konstanta &amp; Operator</h3>
                    <div class="two-col">
                      <div class="sub-card">
                        <h4>Tempat menyimpan nilai</h4>
                        <ul>
                          <li><strong>Variabel</strong> menyimpan nilai yang bisa berubah, misalnya <code>UMUR = 20</code> lalu <code>UMUR = 21</code>.</li>
                          <li><strong>Konstanta</strong> adalah nilai yang ditetapkan dan dimaksudkan tetap, misalnya <code>PI = 3.14159</code>.</li>
                          <li>Nama variabel berakhiran <code>$</code> digunakan untuk data teks, misalnya <code>NAMA$</code>.</li>
                        </ul>
                      </div>
                      <div class="sub-card">
                        <h4>Operator aritmatika</h4>
                        <div class="pill-row">
                          <span class="pill-item"><code>+</code> tambah</span><span class="pill-item"><code>-</code> kurang</span>
                          <span class="pill-item"><code>*</code> kali</span><span class="pill-item"><code>/</code> bagi</span>
                          <span class="pill-item"><code>^</code> pangkat</span>
                        </div>
                        <p>Ekspresi menggabungkan nilai dan operator, misalnya <code>(A + B) * 2</code>.</p>
                      </div>
                    </div>

                    <h3>3. Statement Input dan Output</h3>
                    <ul>
                      <li><strong><code>INPUT</code>:</strong> meminta data dari pengguna dan menyimpannya ke variabel.</li>
                      <li><strong><code>PRINT</code>:</strong> menampilkan teks atau nilai. Titik koma membantu menyambung beberapa bagian pada satu baris.</li>
                      <li><strong><code>DATA</code> dan <code>READ</code>:</strong> <code>DATA</code> menuliskan nilai tetap di dalam program; <code>READ</code> mengambil nilai-nilai itu secara berurutan.</li>
                      <li><strong><code>CLS</code></strong> membersihkan layar, sedangkan <strong><code>END</code></strong> menandai akhir program.</li>
                    </ul>
                    <div class="code-block">CLS
        INPUT "Nama Anda: "; NAMA$
        INPUT "Nilai tugas: "; NILAI
        HASIL = NILAI + 5
        PRINT "Halo "; NAMA$
        PRINT "Nilai setelah bonus: "; HASIL
        END</div>
                    <p>Jika nama yang dimasukkan <code>Andi</code> dan nilai tugas <code>80</code>, program menyimpan nama dan angka pada variabel, menghitung <code>80 + 5</code>, lalu menampilkan nilai <code>85</code>.</p>
                    <div class="code-block">DATA 10, 20, 30
        READ A, B, C
        PRINT A; B; C
        END</div>
                    <p>Pada contoh kedua, <code>READ</code> mengambil isi <code>DATA</code> sesuai urutan: nilai pertama masuk ke <code>A</code>, kedua ke <code>B</code>, dan ketiga ke <code>C</code>.</p>
                  `
                },
                {
                  id: 'algo-1b-branching',
                  folderId: 'algo',
                  order: 5,
                  title: 'Algo 1B: Percabangan IF...THEN & SELECT CASE',
                  tags: ['materi', 'kode'],
                  tldr: 'Gunakan IF untuk menguji kondisi; pilih IF satu baris untuk keputusan singkat dan blok IF/ELSEIF untuk beberapa kondisi. SELECT CASE cocok untuk banyak pilihan dari satu nilai.',
                  snippet: 'Perbandingan IF...THEN...ELSE satu baris dan banyak baris, operator relasi/logika, SELECT CASE, rentang nilai, serta contoh pilihan menu dan nilai.',
                  html: `
                    <h3>1. Apa Itu Percabangan?</h3>
                    <p>Percabangan membuat program memilih tindakan berdasarkan kondisi. Kondisi biasanya menghasilkan <strong>benar</strong> atau <strong>salah</strong>.</p>
                    <div class="note-table-wrap">
                      <table>
                        <thead><tr><th>Jenis operator</th><th>Contoh</th><th>Makna</th></tr></thead>
                        <tbody>
                          <tr><td>Perbandingan</td><td><code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code></td><td>Membandingkan dua nilai.</td></tr>
                          <tr><td>Logika</td><td><code>AND</code>, <code>OR</code>, <code>NOT</code></td><td>Menggabungkan atau membalik kondisi.</td></tr>
                        </tbody>
                      </table>
                    </div>

                    <h3>2. IF Satu Baris: Keputusan Sederhana</h3>
                    <p>Bentuk ringkas ini cocok saat setiap hasil hanya menjalankan satu statement:</p>
                    <div class="code-block">IF NILAI &gt;= 60 THEN PRINT "Lulus" ELSE PRINT "Belum lulus"</div>
                    <p>Jika bagian <code>ELSE</code> tidak ditulis, program tidak melakukan tindakan alternatif ketika kondisinya salah.</p>

                    <h3>3. IF Blok: Beberapa Kondisi</h3>
                    <p>Gunakan <code>ELSEIF</code> saat ada beberapa rentang atau syarat. Tutup blok dengan <code>END IF</code>.</p>
                    <div class="code-block">IF NILAI &gt;= 80 THEN
          HURUF$ = "A"
        ELSEIF NILAI &gt;= 70 THEN
          HURUF$ = "B"
        ELSEIF NILAI &gt;= 60 THEN
          HURUF$ = "C"
        ELSE
          HURUF$ = "D"
        END IF
        PRINT "Nilai huruf: "; HURUF$</div>
                    <p>Kondisi diperiksa dari atas ke bawah. Begitu satu kondisi benar, bloknya dijalankan dan pilihan berikutnya dilewati. Karena itu, susun batas nilai dari yang tertinggi ke yang lebih rendah.</p>

                    <h3>4. SELECT CASE: Banyak Pilihan dari Satu Nilai</h3>
                    <p>Jika satu variabel dibandingkan dengan beberapa pilihan tertentu, <code>SELECT CASE</code> sering lebih mudah dibaca daripada banyak <code>ELSEIF</code>.</p>
                    <div class="code-block">INPUT "Pilih menu (1-3): "; PIL%
        SELECT CASE PIL%
          CASE 1
            PRINT "Nasi Soto Ayam"
          CASE 2
            PRINT "Nasi Rames"
          CASE 3
            PRINT "Nasi Gudeg"
          CASE ELSE
            PRINT "Pilihan tidak tersedia"
        END SELECT</div>
                    <p><code>CASE ELSE</code> menangani nilai yang tidak cocok dengan pilihan di atas. Untuk rentang, BASIC juga mendukung bentuk seperti <code>CASE 60 TO 79</code>; pastikan rentang yang lebih kecil tidak tumpang tindih dengan rentang lainnya.</p>
                    <div class="analogy-box"><strong>Pilih yang mana?</strong> Gunakan <code>IF</code> untuk kondisi logis atau rentang yang berbeda-beda. Gunakan <code>SELECT CASE</code> ketika satu ekspresi—misalnya nomor menu—dicocokkan dengan beberapa nilai atau rentang.</div>
                  `
                },
                {
                  id: 'algo-1b-loops-data',
                  folderId: 'algo',
                  order: 6,
                  title: 'Algo 1B: Perulangan FOR-NEXT & DATA/READ',
                  tags: ['materi', 'kode'],
                  tldr: 'FOR-NEXT mengulang instruksi dengan variabel penghitung dan batas yang jelas. STEP mengatur kenaikan/penurunan, DATA/READ memasok data berurutan, dan loop bersarang menyelesaikan loop terdalam terlebih dahulu.',
                  snippet: 'Perulangan tunggal, STEP positif/negatif, penghitung, EXIT FOR, membaca DATA berulang dengan READ, dan nested loop.',
                  html: `
                    <h3>1. FOR-NEXT: Ulangi Instruksi dengan Batas</h3>
                    <p>Perintah di antara <code>FOR</code> dan <code>NEXT</code> dijalankan berulang untuk setiap nilai variabel penghitung.</p>
                    <div class="code-block">FOR I = 1 TO 5
          PRINT "KOMPUTER"
        NEXT I</div>
                    <p>Nilai <code>I</code> berjalan dari 1 sampai 5, sehingga teks dicetak lima kali. Nama variabel pada <code>NEXT</code> sebaiknya sama dengan variabel pada <code>FOR</code>.</p>
                    <div class="two-col">
                      <div class="sub-card">
                        <h4>Langkah maju</h4>
                        <div class="code-block">FOR K = 1 TO 9 STEP 2
          PRINT K
        NEXT K</div>
                        <p>Nilai yang dicetak: <code>1, 3, 5, 7, 9</code>.</p>
                      </div>
                      <div class="sub-card">
                        <h4>Langkah mundur</h4>
                        <div class="code-block">FOR K = 10 TO 2 STEP -2
          PRINT K
        NEXT K</div>
                        <p>Nilai yang dicetak: <code>10, 8, 6, 4, 2</code>. Untuk hitung mundur, gunakan <code>STEP</code> negatif.</p>
                      </div>
                    </div>

                    <h3>2. Menghitung Banyaknya Pengulangan</h3>
                    <p>Variabel penghitung (<em>counter</em>) dapat digunakan untuk mengetahui urutan putaran. Berhentilah saat batas tercapai agar pengulangan tidak berlangsung lebih lama dari yang diperlukan.</p>
                    <div class="code-block">COUNTER = 1
        FOR I = 1 TO 10
          PRINT "Putaran ke"; COUNTER
          COUNTER = COUNTER + 1
        NEXT I</div>
                    <p>Di QuickBASIC, <code>EXIT FOR</code> dapat menghentikan loop lebih awal jika syarat tertentu terpenuhi.</p>

                    <h3>3. DATA dan READ di Dalam Loop</h3>
                    <p><code>READ</code> mengambil item <code>DATA</code> berikutnya setiap kali dijalankan. Memasukkannya ke dalam loop memudahkan membaca banyak data satu per satu.</p>
                    <div class="code-block">DATA 3, 70, 85, 90
        READ JUMLAH
        FOR I = 1 TO JUMLAH
          READ NILAI
          PRINT "Nilai ke"; I; " = "; NILAI
        NEXT I</div>
                    <p>Angka pertama pada <code>DATA</code> adalah jumlah data yang akan dibaca: <code>JUMLAH</code> mendapat 3, kemudian tiga nilai berikutnya dibaca bergiliran.</p>

                    <h3>4. Nested Loop (Perulangan Bersarang)</h3>
                    <p>Nested loop adalah loop yang berada di dalam loop lain. Untuk setiap satu putaran loop luar, loop dalam berjalan sampai selesai.</p>
                    <div class="code-block">FOR BARIS = 1 TO 3
          FOR KOLOM = 1 TO 2
            PRINT BARIS; KOLOM
          NEXT KOLOM
        NEXT BARIS</div>
                    <div class="warn-box"><strong>Perhatikan:</strong> gunakan variabel kontrol yang berbeda untuk loop dalam dan luar, dan tutup loop dalam terlebih dahulu. Pasangan <code>FOR</code>/<code>NEXT</code> tidak boleh saling berpotongan.</div>
                  `
                },

        // ==================== 7. KTI B (Bu Eka) ====================
        {
          id: 'kti-b-materi-2',
          folderId: 'kti-b',
          order: 2,
          title: 'Materi 2: Performa Komputer & Tujuan Pengukuran',
          tags: ['materi', 'penting', 'performa'],
          tldr: 'Pengukuran performa digunakan untuk mendeteksi masalah, mengoptimalkan produktivitas, dan memutuskan komponen mana yang perlu ditingkatkan.',
          snippet: 'Tujuan pengukuran performa, bottleneck, overheating, optimasi beban kerja, dan dasar keputusan upgrade hardware.',
          html: `
            <h3>1. Tujuan Pengukuran Performa</h3>
            <div class="pill-row">
              <span class="pill-item">Deteksi masalah sejak dini</span>
              <span class="pill-item">Optimasi produktivitas</span>
              <span class="pill-item">Dasar keputusan upgrade</span>
            </div>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Tujuan</th><th>Fokus Analisis</th><th>Output Keputusan</th></tr></thead>
                <tbody>
                  <tr><td><strong>Identifikasi masalah</strong></td><td><em>Overheating</em>, bottleneck RAM, penurunan clock CPU, atau kinerja disk tidak stabil</td><td>Penyebab awal dan komponen yang bermasalah</td></tr>
                  <tr><td><strong>Optimasi produktivitas</strong></td><td>Beban aplikasi terhadap CPU, RAM, disk, GPU, dan jaringan</td><td>Penyesuaian beban kerja dan konfigurasi sistem</td></tr>
                  <tr><td><strong>Persiapan upgrade</strong></td><td>Kapasitas dan batas spesifikasi CPU, RAM, GPU, serta storage</td><td>Prioritas komponen yang perlu diganti atau ditambah</td></tr>
                </tbody>
              </table>
            </div>
            <h3>2. Gejala yang Perlu Dibaca dari Sistem</h3>
            <ul>
              <li><strong>Suhu meningkat tidak wajar:</strong> Periksa pendinginan, debu, airflow, dan suhu komponen.</li>
              <li><strong>RAM selalu hampir penuh:</strong> Ada kemungkinan aplikasi berat atau <em>memory leak</em>.</li>
              <li><strong>CPU sering 100%:</strong> Periksa apakah beban aplikasi melampaui kapasitas, ada malware, atau terjadi bottleneck.</li>
              <li><strong>Disk lambat saat baca/tulis:</strong> Periksa penggunaan disk, fragmentasi/fitur lama, atau kapasitas penyimpanan hampir habis.</li>
              <li><strong>GPU lemah pada aplikasi grafis:</strong> Bandingkan beban grafis, suhu, frekuensi, dan spesifikasi GPU.</li>
            </ul>
            <div class="analogy-box"><strong>Prinsip:</strong> performa tidak ditentukan satu komponen saja. Sebuah sistem bisa lambat karena komponen terlemah menjadi bottleneck meskipun komponen lain sangat kuat.</div>
          `
        },
        {
          id: 'kti-b-materi-3',
          folderId: 'kti-b',
          order: 3,
          title: 'Materi 3: Control Panel, Task Manager & Benchmarking',
          tags: ['materi', 'penting', 'hardware'],
          tldr: 'Control Panel mengatur sistem, Task Manager memantau resource real-time, dan benchmark membandingkan performa dengan hasil terukur serta spesifikasi pabrikan.',
          snippet: 'Akses Task Manager, tab monitoring, klasifikasi benchmark, tools populer, DLL, hingga alur analisis dan optimasi hardware.',
          html: `
            <h3>1. Control Panel Windows</h3>
            <p><strong>Control Panel</strong> adalah antarmuka GUI pusat untuk konfigurasi, kontrol, dan pemantauan sistem tanpa harus menggunakan CLI langsung.</p>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Kategori</th><th>Informasi atau Tindakan Utama</th></tr></thead>
                <tbody>
                  <tr><td><strong>System &amp; Security / Hardware</strong></td><td>Cek CPU (tipe, kecepatan, core), RAM (kapasitas dan tipe), HDD/SSD (ukuran dan kecepatan), serta GPU <em>integrated</em> atau <em>dedicated</em>.</td></tr>
                  <tr><td><strong>Network &amp; Internet</strong></td><td>Konfigurasi perangkat dan konektivitas jaringan.</td></tr>
                  <tr><td><strong>Programs</strong></td><td>Install/uninstall aplikasi dan mengelola fitur Windows.</td></tr>
                  <tr><td><strong>User Accounts</strong></td><td>Pengaturan akun pengguna dan hak akses.</td></tr>
                  <tr><td><strong>Clock and Region</strong></td><td>Atur waktu, tanggal, zona, dan format regional.</td></tr>
                  <tr><td><strong>Appearance &amp; Ease of Access</strong></td><td>Sesuaikan tampilan, tema, dan kemudahan akses.</td></tr>
                </tbody>
              </table>
            </div>

            <h3>2. Task Manager: Shortcut &amp; Tab Utama</h3>
            <p>Task Manager memonitor <em>resource real-time</em> dan mengontrol proses aktif. Shortcut tercepat adalah <code>Ctrl + Shift + Esc</code>; alternatifnya <code>Ctrl + Alt + Del</code>, <code>Win + X</code>, klik kanan Taskbar, atau gunakan Search bar.</p>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Tab</th><th>Fungsi dan Penjelasan Praktis</th></tr></thead>
                <tbody>
                  <tr><td><strong>Processes</strong></td><td>Melihat aplikasi/proses background serta konsumsi CPU, memory, disk, network, dan GPU. <strong>End Task</strong> dipakai untuk memaksa tutup aplikasi hang atau <em>not responding</em>.</td></tr>
                  <tr><td><strong>Performance</strong></td><td>Grafik penggunaan CPU, RAM, disk, GPU, dan network. Pada Windows 11, beberapa informasi suhu GPU juga dapat tersedia.</td></tr>
                  <tr><td><strong>App History</strong></td><td>Riwayat konsumsi resource aplikasi dari waktu ke waktu.</td></tr>
                  <tr><td><strong>Startup</strong></td><td>Mematikan atau mengaktifkan aplikasi yang berjalan saat boot untuk mempercepat waktu startup.</td></tr>
                  <tr><td><strong>Users</strong></td><td>Memantau akun aktif dan konsumsi resource per user.</td></tr>
                  <tr><td><strong>Details</strong></td><td>Informasi teknis proses seperti PID, status, dan priority.</td></tr>
                  <tr><td><strong>Services</strong></td><td>Melihat dan mengontrol layanan latar belakang: Start atau Stop.</td></tr>
                </tbody>
              </table>
            </div>
            <div class="warn-box"><strong>Manfaat keamanan:</strong> proses mencurigakan atau konsumsi resource tidak wajar bisa menjadi indikasi malware/virus. Jangan mematikan proses sebelum memahami fungsi dan asalnya.</div>

            <h3>3. Software Benchmarking &amp; Monitoring</h3>
            <p><strong>Benchmark</strong> mengukur performa, stabilitas, dan efisiensi hardware secara terukur. Hasilnya perlu dibandingkan dengan spesifikasi pabrikan dan hasil sebelumnya.</p>
            <div class="base-grid">
              <div class="base-card"><strong>Sintesis</strong><span>Skor performa sistem secara umum</span></div>
              <div class="base-card"><strong>Workload</strong><span>Simulasi gaming, 3D, atau kompresi</span></div>
              <div class="base-card"><strong>Mikro-Benchmark</strong><span>Tes spesifik CPU, GPU, RAM, atau storage</span></div>
              <div class="base-card"><strong>Stress Test</strong><span>Menguji stabilitas pada beban berat</span></div>
            </div>

            <h3>4. Alat Pengujian dan Identifikasi</h3>
            <div class="two-col">
              <div class="sub-card">
                <h4>Benchmark &amp; stress test</h4>
                <ul>
                  <li><strong>NovaBench:</strong> Pengujian ringkas menyeluruh untuk CPU, GPU, RAM, dan storage.</li>
                  <li><strong>Cinebench:</strong> Membandingkan performa CPU melalui rendering 3D intensif.</li>
                  <li><strong>AIDA64:</strong> Diagnostik hardware mendalam serta stress test CPU, RAM, dan storage.</li>
                  <li><strong>MSI Afterburner:</strong> Monitoring, overclocking GPU, pengaturan kipas, suhu, dan FPS.</li>
                </ul>
              </div>
              <div class="sub-card">
                <h4>Identifikasi &amp; sensor (bukan benchmark)</h4>
                <ul>
                  <li><strong>CPU-Z:</strong> Spesifikasi detail CPU, motherboard, dan RAM.</li>
                  <li><strong>GPU-Z:</strong> Spesifikasi dan sensor GPU: suhu serta frekuensi.</li>
                  <li><strong>HWiNFO:</strong> Sensor lengkap: suhu, voltase, dan RPM kipas.</li>
                </ul>
              </div>
            </div>
            <p><strong>DLL (<em>Dynamic Link Library</em>):</strong> bukan software benchmark. DLL adalah pustaka instruksi/berkas pendukung yang dibutuhkan aplikasi lain agar dapat berjalan.</p>

            <h3>5. Alur Analisis &amp; Optimasi</h3>
            <div class="conversion-flow" aria-label="Alur benchmarking dan optimasi">
              <span class="flow-node">Benchmark</span><span class="flow-arrow">→</span>
              <span class="flow-node">Skor terendah</span><span class="flow-arrow">→</span>
              <span class="flow-node">Bandingkan spesifikasi</span><span class="flow-arrow">→</span>
              <span class="flow-node">Pantau tren</span><span class="flow-arrow">→</span>
              <span class="flow-node">Optimasi/upgrade</span><span class="flow-arrow">→</span>
              <span class="flow-node">Re-benchmark</span>
            </div>
            <p>Optimasi dapat berupa membersihkan debu dan memperbaiki airflow, menutup aplikasi background, menurunkan beban, atau mengganti/menambah hardware. Setelah perubahan, jalankan pengujian lagi untuk memastikan hasilnya benar-benar meningkat.</p>

            <h3>6. Tiga Pilar Sistem Komputer</h3>
            <div class="base-grid">
              <div class="base-card"><strong>Hardware</strong><span>Komponen fisik yang menjalankan proses</span></div>
              <div class="base-card"><strong>Software</strong><span>Program dan instruksi yang mengatur sistem</span></div>
              <div class="base-card"><strong>Brainware</strong><span>Pengembang, operator, analis, dan pengambil keputusan</span></div>
            </div>
            <p>Ketiganya harus sinergi: hardware yang kuat tetap membutuhkan software efisien dan brainware yang tepat memahami serta mengoperasikan sistem.</p>
          `
        },
        {
          id: 'kti-b-materi-4',
          folderId: 'kti-b',
          order: 4,
          title: 'Materi 4: Perangkat Lunak Pengolah Kata',
          tags: ['materi', 'dokumen'],
          tldr: 'Pengolah kata digunakan mulai instalasi dan penyusunan dokumen hingga pencetakan. Format jenis dokumen harus mengikuti struktur dan style yang konsisten.',
          snippet: 'Siklus penggunaan word processor, pembuatan dan pencetakan dokumen, struktur surat/buku/laporan/jurnal, dan fitur kolaborasi.',
          html: `
            <h3>1. Siklus Dasar Penggunaan</h3>
            <div class="conversion-flow" aria-label="Siklus penggunaan word processor">
              <span class="flow-node">Identifikasi kebutuhan</span><span class="flow-arrow">→</span>
              <span class="flow-node">Instalasi &amp; preferensi</span><span class="flow-arrow">→</span>
              <span class="flow-node">Buat dokumen</span><span class="flow-arrow">→</span>
              <span class="flow-node">Print Preview</span><span class="flow-arrow">→</span>
              <span class="flow-node">Cetak &amp; verifikasi</span>
            </div>
            <div class="two-col">
              <div class="sub-card">
                <h4>Instalasi &amp; persiapan</h4>
                <ul>
                  <li>Tentukan kebutuhan fitur, kompatibilitas OS, dan anggaran.</li>
                  <li>Unduh dan pasang perangkat lunak dari sumber tepercaya.</li>
                  <li>Atur tema, tata letak, dan preferensi fitur lanjutan.</li>
                </ul>
              </div>
              <div class="sub-card">
                <h4>Pembuatan dokumen</h4>
                <ul>
                  <li>Mulai dari <em>Blank Page</em> atau template.</li>
                  <li>Atur margin, orientasi, dan ukuran kertas.</li>
                  <li>Patuhi <em>style guide</em> dan gunakan heading konsisten.</li>
                </ul>
              </div>
            </div>
            <p><strong>Pencetakan:</strong> gunakan <em>Print Preview</em> untuk memvalidasi layout, lalu pilih orientasi, jenis kertas, dan kualitas cetak. Setelah pencetakan, verifikasi hasil fisik agar tidak ada pemotongan atau salah format.</p>

            <h3>2. Struktur Standar Jenis Dokumen</h3>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Jenis Dokumen</th><th>Komponen Wajib &amp; Urutan</th></tr></thead>
                <tbody>
                  <tr><td><strong>Surat Resmi</strong></td><td>Kepala surat (pengirim, tanggal, alamat tujuan) → isi formal dan terstruktur → penutup (salam, nama, jabatan).</td></tr>
                  <tr><td><strong>Buku</strong></td><td>Halaman judul (judul, penulis, penerbit) → isi dengan heading dan format kolom yang nyaman → sampul belakang berisi sinopsis.</td></tr>
                  <tr><td><strong>Laporan</strong></td><td><em>Executive Summary</em> → judul dan bab konsisten → tabel/grafik/visualisasi → daftar pustaka.</td></tr>
                  <tr><td><strong>Jurnal Ilmiah</strong></td><td>Judul artikel → abstrak → pendahuluan (latar belakang dan tujuan) → metode → hasil/pembahasan → referensi standar.</td></tr>
                </tbody>
              </table>
            </div>

            <h3>3. Fitur Lanjutan Produktivitas</h3>
            <ul>
              <li><strong>Kolaborasi real-time:</strong> Banyak pengguna dapat mengedit dokumen bersamaan.</li>
              <li><strong><em>Track Changes</em>:</strong> Melacak dan mengelola riwayat modifikasi teks.</li>
              <li><strong>Spell check:</strong> Koreksi ejaan secara otomatis.</li>
              <li><strong>Grammar check:</strong> Menyediakan koreksi tata bahasa secara otomatis.</li>
            </ul>
            <div class="warn-box"><strong>Penting:</strong> fitur koreksi otomatis membantu, tetapi hasilnya tetap perlu dibaca oleh manusia agar konteks, istilah, dan makna tidak berubah.</div>
          `
        },
        {
          id: 'kti-b-materi-5',
          folderId: 'kti-b',
          order: 5,
          title: 'Materi 5: Teknik Dasar Spreadsheet untuk Bisnis',
          tags: ['materi', 'data', 'bisnis'],
          tldr: 'Spreadsheet mengolah dan menganalisis data, memvisualisasikannya, membuat laporan, mendukung kolaborasi, serta mengintegrasikan data lintas sistem.',
          snippet: '6 fungsi spreadsheet, analisis pivot dan what-if, visualisasi dashboard, otomatisasi macro, integrasi, serta dampaknya pada keputusan bisnis.',
          html: `
            <h3>1. Enam Fungsi Utama Spreadsheet</h3>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>No.</th><th>Fungsi</th><th>Penerapan</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td><strong>Pengolahan data</strong></td><td>Input, edit, sorting, filtering, dan pengelompokan data berbasis baris dan kolom.</td></tr>
                  <tr><td>2</td><td><strong>Analisis data</strong></td><td><em>Pivot Table</em>, <em>Conditional Formatting</em>, dan <em>What-If Analysis</em> untuk menemukan tren/pola.</td></tr>
                  <tr><td>3</td><td><strong>Visualisasi data</strong></td><td>Bar chart, line chart, pie chart, scatter chart, dan dashboard ringkasan eksekutif.</td></tr>
                  <tr><td>4</td><td><strong>Pelaporan</strong></td><td>Laporan dinamis dan interaktif yang diperbarui otomatis saat data berubah.</td></tr>
                  <tr><td>5</td><td><strong>Kolaborasi</strong></td><td>Bekerja simultan dengan tim melalui platform <em>cloud</em>.</td></tr>
                  <tr><td>6</td><td><strong>Integrasi data</strong></td><td>Impor/ekspor lintas format dan koneksi ke Database, ERP, CRM, atau Web API.</td></tr>
                </tbody>
              </table>
            </div>

            <h3>2. Fitur Lanjutan &amp; Nilai Bisnis</h3>
            <div class="two-col">
              <div class="sub-card">
                <h4>Kapabilitas modern</h4>
                <ul>
                  <li>Formula statistik, finansial, dan logika.</li>
                  <li><em>Data validation</em> untuk menjaga integritas input.</li>
                  <li>Makro atau skrip untuk mengotomatisasi tugas rutin.</li>
                  <li><em>What-If Analysis</em> untuk mensimulasikan perubahan parameter.</li>
                </ul>
              </div>
              <div class="sub-card">
                <h4>Dampak untuk bisnis</h4>
                <ul>
                  <li>Keputusan berbasis data dapat dibuat lebih cepat.</li>
                  <li>Proses manual berkurang serta risiko <em>human error</em> turun.</li>
                  <li>Akuntansi, budgeting, dan forecast dapat diselaraskan lintas divisi.</li>
                  <li>Kerja pemasaran, operasi, manajemen, dan keuangan dapat memakai satu sumber data.</li>
                </ul>
              </div>
            </div>
            <h3>3. Contoh Alur Penggunaan Bisnis</h3>
            <div class="conversion-flow" aria-label="Alur spreadsheet bisnis">
              <span class="flow-node">Impor data</span><span class="flow-arrow">→</span>
              <span class="flow-node">Validasi &amp; bersihkan</span><span class="flow-arrow">→</span>
              <span class="flow-node">Analisis formula/Pivot</span><span class="flow-arrow">→</span>
              <span class="flow-node">Dashboard</span><span class="flow-arrow">→</span>
              <span class="flow-node">Keputusan</span>
            </div>
            <div class="analogy-box"><strong>Tujuan akhir:</strong> spreadsheet bukan sekadar tempat menyimpan angka, tetapi alat untuk mengubah data mentah menjadi laporan, pola, simulasi, dan keputusan yang dapat ditindaklanjuti.</div>
          `
        },

        // ==================== SISIPAN CATATAN KTI B ====================
        {
          id: 'kti-b-os-optimization',
          folderId: 'kti-b',
          order: 1,
          title: 'Sistem Operasi & Optimasi Performa Komputer',
          tags: ['materi', 'penting', 'sistem-operasi'],
          tldr: 'OS mengelola hardware, proses, memori, storage, dan keamanan melalui kernel serta antarmuka. Performa meningkat lewat optimasi startup, memory, storage, update, power plan, dan perawatan hardware.',
          snippet: 'Arsitektur OS, peran Resource Manager dan abstraction layer, manajemen proses/memori, virtual memory, pemeliharaan SSD/HDD, serta keputusan upgrade hardware.',
          html: `
            <h3>1. Sistem Operasi sebagai Penghubung Komponen</h3>
            <p><strong>Sistem Operasi (Operating System/OS)</strong> adalah perangkat lunak sistem inti yang mengelola sumber daya perangkat keras dan menyediakan layanan dasar bagi aplikasi serta pengguna.</p>
            <div class="conversion-flow" aria-label="Arsitektur sistem operasi">
              <span class="flow-node">Hardware</span><span class="flow-arrow">↔</span>
              <span class="flow-node">Kernel / OS</span><span class="flow-arrow">↔</span>
              <span class="flow-node">Aplikasi</span><span class="flow-arrow">↔</span>
              <span class="flow-node">Pengguna / Brainware</span>
            </div>
            <div class="two-col">
              <div class="sub-card">
                <h4>Komponen inti OS</h4>
                <ul>
                  <li><strong>Kernel:</strong> mengatur interaksi langsung dengan CPU, memori, dan I/O.</li>
                  <li><strong>User Interface:</strong> <strong>CLI</strong> untuk terminal/command line dan <strong>GUI</strong> untuk antarmuka visual.</li>
                  <li><strong>File system:</strong> mengatur penyimpanan dan hierarki data, misalnya NTFS atau ext4.</li>
                </ul>
              </div>
              <div class="sub-card">
                <h4>Contoh OS populer</h4>
                <ul>
                  <li><strong>Desktop:</strong> Windows, Linux, dan macOS.</li>
                  <li><strong>Mobile:</strong> Android dan iOS.</li>
                  <li><strong>Linux:</strong> memiliki distro seperti Ubuntu dan Debian.</li>
                </ul>
              </div>
            </div>

            <h3>2. Peran Utama Sistem Operasi</h3>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Peran</th><th>Fungsi yang Dipelajari</th><th>Contoh Dampak</th></tr></thead>
                <tbody>
                  <tr><td><strong>Resource Manager</strong></td><td>Alokasi CPU, RAM, storage, dan I/O antar proses</td><td>Pembagian sumber daya lebih adil dan efisien</td></tr>
                  <tr><td><strong>Extended Machine / Abstraction</strong></td><td>Menyembunyikan instruksi hardware rendah melalui API dan UI</td><td>User/aplikasi tidak perlu mengatur register hardware langsung</td></tr>
                  <tr><td><strong>Process &amp; multitasking</strong></td><td>Eksekusi, scheduling, sinkronisasi, dan penghentian proses</td><td>Beberapa aplikasi dapat aktif secara <em>concurrent</em></td></tr>
                  <tr><td><strong>Memory management</strong></td><td>Melacak RAM, virtual memory, paging/swap, dan isolasi alamat</td><td>Aplikasi tidak mudah tabrakan alamat memori</td></tr>
                  <tr><td><strong>Storage &amp; file management</strong></td><td>Operasi baca/tulis, direktori, dan hak akses file</td><td>Data tersusun, dapat dibaca, dan dibatasi sesuai izin</td></tr>
                  <tr><td><strong>Security &amp; access control</strong></td><td>Autentikasi, permissions, dan isolasi proses</td><td>Akses tidak sah dan konflik antar proses dapat dikurangi</td></tr>
                </tbody>
              </table>
            </div>

            <h3>3. Optimasi Kinerja Sistem Operasi</h3>
            <div class="base-grid">
              <div class="base-card"><strong>Startup &amp; layanan</strong><span>Batasi aplikasi auto-start dan service yang tidak diperlukan</span></div>
              <div class="base-card"><strong>Memori</strong><span>Tutup aplikasi berat dan pantau memory leak</span></div>
              <div class="base-card"><strong>Penyimpanan</strong><span>Hapus sampah; gunakan TRIM/defrag dengan tepat</span></div>
              <div class="base-card"><strong>Update &amp; daya</strong><span>Update OS/driver dan sesuaikan power plan</span></div>
            </div>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Area Optimasi</th><th>Langkah Konkret</th><th>Catatan Penting</th></tr></thead>
                <tbody>
                  <tr><td><strong>Startup/background</strong></td><td>Nonaktifkan aplikasi auto-start dan layanan tidak krusial</td><td>Tujuannya mengurangi beban idle saat boot dan penggunaan RAM/CPU</td></tr>
                  <tr><td><strong>Memori virtual</strong></td><td>Tutup aplikasi RAM tinggi; atur Pagefile Windows atau Swap Linux proporsional</td><td>Swap lebih lambat daripada RAM fisik; tidak menggantikan penambahan RAM</td></tr>
                  <tr><td><strong>SSD</strong></td><td>Hapus temporary/cache dan jalankan TRIM berkala</td><td>TRIM membantu menjaga kecepatan tulis; jangan defrag SSD</td></tr>
                  <tr><td><strong>HDD</strong></td><td>Bersihkan file tidak perlu dan defragmentasi bila diperlukan</td><td>Defragmentasi khusus HDD mekanik</td></tr>
                  <tr><td><strong>Update</strong></td><td>Perbarui OS, chipset, GPU, dan driver jaringan</td><td>Update dapat memperbaiki bug, patch keamanan, dan efisiensi</td></tr>
                  <tr><td><strong>Power &amp; visual</strong></td><td>Pilih High Performance untuk beban berat; kurangi efek visual berlebih</td><td>Efek visual dapat membebani perangkat berspesifikasi terbatas</td></tr>
                </tbody>
              </table>
            </div>

            <h3>4. Cara Meningkatkan Performa Komputer</h3>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Pendekatan</th><th>Langkah Konkret</th><th>Dampak Utama</th></tr></thead>
                <tbody>
                  <tr><td><strong>Optimasi software/OS</strong></td><td>Hapus bloatware, batasi startup, bersihkan cache, update driver, dan scan malware</td><td>Menurunkan beban CPU/RAM latar belakang serta mempercepat respons</td></tr>
                  <tr><td><strong>Upgrade storage</strong></td><td>Ganti/migrasikan OS dan aplikasi utama dari HDD ke SSD SATA atau NVMe</td><td>Peningkatan boot, buka aplikasi, dan transfer data paling signifikan</td></tr>
                  <tr><td><strong>Tambah RAM</strong></td><td>Dari 8 GB ke 16 GB atau gunakan konfigurasi Dual-Channel</td><td>Melancarkan multitasking dan mengurangi ketergantungan pada swap</td></tr>
                  <tr><td><strong>Upgrade komputasi</strong></td><td>Ganti CPU sesuai soket motherboard atau tingkatkan GPU</td><td>Meningkatkan rendering, kompilasi, pemrosesan data, dan grafis 3D</td></tr>
                  <tr><td><strong>Perawatan fisik</strong></td><td>Bersihkan kipas/heatsink, ganti thermal paste, dan jaga airflow</td><td>Mencegah overheating dan thermal throttling</td></tr>
                </tbody>
              </table>
            </div>
            <div class="warn-box"><strong>Urutan diagnosa:</strong> identifikasi bottleneck dengan Task Manager/monitoring terlebih dahulu. Optimasi software dan pemeliharaan fisik dilakukan sebelum upgrade agar hasilnya terukur dan biaya tidak membengkak.</div>

            <h3>5. Alur Optimasi yang Tepat</h3>
            <div class="conversion-flow" aria-label="Alur optimasi performa">
              <span class="flow-node">Pantau beban</span><span class="flow-arrow">→</span>
              <span class="flow-node">Cari bottleneck</span><span class="flow-arrow">→</span>
              <span class="flow-node">Optimasi OS/software</span><span class="flow-arrow">→</span>
              <span class="flow-node">Rawat hardware</span><span class="flow-arrow">→</span>
              <span class="flow-node">Upgrade jika perlu</span><span class="flow-arrow">→</span>
              <span class="flow-node">Tes ulang</span>
            </div>
          `
        },

        // ==================== 9. FISIKA DASAR (Pak Ario) ====================
        {
          id: 'fis-gerak-lurus',
          folderId: 'fisika',
          order: 1,
          title: 'M6: Gerak Lurus (GLB, GLBB & Gerak Jatuh Bebas)',
          tags: ['materi', 'rumus'],
          tldr: 'Jarak = panjang lintasan total (skalar); Perpindahan = jarak terpendek awal-ke-akhir (vektor). GLB kecepatannya tetap; GLBB percepatannya tetap.',
          snippet: 'Beda jarak vs perpindahan (contoh segitiga 3m-4m-5m), kecepatan rata-rata vs sesaat, GLB, GLBB, dan GJB.',
          html: `
            <h3>1. Jarak vs Perpindahan (Contoh Slide M6)</h3>
            <ul>
              <li><strong>Jarak:</strong> Panjang seluruh lintasan yang ditempuh (mis. A→B = 3 m lalu B→C = 4 m → jarak = <strong>7 m</strong>).</li>
              <li><strong>Perpindahan:</strong> Garis lurus terdekat dari titik awal A ke titik akhir C (dengan Pythagoras <code>√(3²+4²) = 5 m</code>).</li>
              <li><strong>Kecepatan vs Kelajuan:</strong> Kecepatan = Perpindahan / waktu; Kelajuan = Jarak / waktu. Versi <em>sesaat</em> dihitung saat selang waktu <code>Δt → 0</code> (bentuk diferensial).</li>
            </ul>
            <h3>2. GLB, GLBB &amp; Gerak Jatuh Bebas (GJB)</h3>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Jenis Gerak</th><th>Ciri Utama</th><th>Rumus Inti</th></tr></thead>
                <tbody>
                  <tr><td><strong>GLB</strong></td><td>Kecepatan tetap (<code>a = 0</code>)</td><td><code>s = v · t</code></td></tr>
                  <tr><td><strong>GLBB</strong></td><td>Percepatan <code>a</code> tetap</td><td><code>v = v₀ + a·t</code> · <code>s = v₀·t + ½ a·t²</code> · <code>v² = v₀² + 2·a·s</code></td></tr>
                  <tr><td><strong>GJB</strong></td><td>GLBB vertikal ke bawah tanpa kecepatan awal (<code>v₀ = 0</code>, <code>a = g</code>)</td><td><code>v = g·t</code> · <code>h = ½ g·t²</code> · <code>v = √(2·g·h)</code></td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          id: 'fis-bidang-datar',
          folderId: 'fisika',
          order: 2,
          title: 'M8: Gerak Bidang Datar (Parabola, Melingkar & Roda)',
          tags: ['materi', 'rumus'],
          tldr: 'Gerak Parabola adalah gabungan GLB (sumbu x) dan GLBB (sumbu y). Pada hubungan roda: Sepusat → ω sama; Bersinggungan/Setali → v sama.',
          snippet: 'Konsep Gerak Parabola (GLB+GLBB), GMB vs GMBB, dan aturan cepat hubungan roda sepusat, bersinggungan, dan setali.',
          html: `
            <h3>1. Gerak Parabola / Peluru</h3>
            <p>Merupakan perpaduan dua gerak sekaligus:</p>
            <ul>
              <li><strong>Sumbu mendatar (X):</strong> Berlaku <strong>GLB</strong> dengan kecepatan awal <code>v₀ₓ = v₀ cos θ</code> (tetap sepanjang gerak).</li>
              <li><strong>Sumbu tegak (Y):</strong> Berlaku <strong>GLBB</strong> dipengaruhi gravitasi <code>g</code>, kecepatan awal <code>v₀ᵧ = v₀ sin θ</code>. Di titik tertinggi, <code>vᵧ = 0</code>.</li>
            </ul>
            <h3>2. Gerak Melingkar (GMB vs GMBB)</h3>
            <ul>
              <li><strong>GMB (Beraturan):</strong> Kecepatan sudut <code>ω</code> tetap (<code>α = 0</code>), memiliki percepatan sentripetal <code>aₛ = v² / R = ω² · R</code>.</li>
              <li><strong>GMBB (Berubah Beraturan):</strong> Percepatan sudut <code>α</code> tetap, analogi langsung rumus GLBB (<code>ω = ω₀ + α·t</code>).</li>
            </ul>
            <h3>3. Aturan Cepat Hubungan Roda-Roda (Sering Keluar Quiz!)</h3>
            <div class="note-table-wrap">
              <table>
                <thead><tr><th>Hubungan Roda</th><th>Besaran yang Sama</th><th>Rumus</th></tr></thead>
                <tbody>
                  <tr><td><strong>Sepusat (satu poros)</strong></td><td>Kecepatan sudut sama</td><td><code>ω₁ = ω₂</code> → <code>v₁/R₁ = v₂/R₂</code></td></tr>
                  <tr><td><strong>Bersinggungan (gigi)</strong></td><td>Kecepatan linear sama</td><td><code>v₁ = v₂</code> → <code>ω₁·R₁ = ω₂·R₂</code></td></tr>
                  <tr><td><strong>Dihubungkan tali/rantai</strong></td><td>Kecepatan linear sama</td><td><code>v₁ = v₂</code> → <code>ω₁·R₁ = ω₂·R₂</code></td></tr>
                </tbody>
              </table>
            </div>
          `
        }
);
