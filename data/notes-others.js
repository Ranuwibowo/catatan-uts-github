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

        // ==================== 7. FISIKA DASAR (Pak Ario) ====================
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
