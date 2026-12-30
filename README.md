# Matematika Lab SD–SMA (v3)

Aplikasi belajar matematika mandiri, dari bilangan cacah sampai kalkulus. Buka `index.html` di Chrome, Edge, Safari, atau Firefox. Tidak perlu dipasang dan tidak perlu internet.

Panduan terbaru ada di menu **Panduan** di dalam aplikasi. PDF di `docs/` masih menjelaskan versi 2: [Panduan_MatematikaLab_v2.pdf](docs/Panduan_MatematikaLab_v2.pdf). Ringkasan satu halaman: [Resume_MatematikaLab_v2.pdf](docs/Resume_MatematikaLab_v2.pdf).

## Isi
| Tahap | Bab | Jenjang | Materi |
|---|---|---|---|
| 1 | 1–7 | SD | Fondasi bilangan |
| 2 | 8–12 | SD–SMP | Geometri dan data dasar |
| 3 | 13–22 | SMP | Aljabar |
| 4 | 23–26 | SMP | Geometri dan peluang |
| 5 | 27–40 | SMA | Inti SMA: fungsi sampai logika |
| 6 | 41–45 | SMA | Peluang dan statistika |
| 7 | 46–50 | SMA | Kalkulus |
| Pengayaan | P1 | semua | Flowchart dan algoritma |

- Tiap bab: paham konsep, lihat contoh, kerjakan sendiri, pendalaman dengan satu soal tantangan, lalu tes naik tangga (10 soal, lulus 80%). Prasyaratnya tertulis.
- 532 pola soal. Angkanya dibuat baru setiap kali latihan.
- 44 lab interaktif, 6 model 3D, 191 rumus dan istilah, 10 soal cerita bertahap.
- 150 keterampilan dengan lima tingkat penguasaan, latihan 4 soal dengan petunjuk bertahap, kuis, tes tahap, dan tantangan setiap 12 jam.
- Contoh soal yang bisa diputar langkah demi langkah, dibacakan kalau perangkat punya suara bahasa Indonesia.
- Kelas: tugas dan laporan siswa lewat kode, tanpa akun dan tanpa server.
- Hitung Cepat, tes penempatan, ulangan berkala, dan CBT dengan 13 paket.
- Rencana belajar 1, 3, 6, 9, dan 12 bulan, bisa dicetak atau diunduh ke kalender.
- Tanya AI. Tanpa internet ia mencari di materi dan menyelesaikan beberapa jenis soal langkah demi langkah.

## Yang berubah dari v2
- Menu baru Penguasaan dan Kelas. Semua fitur v2 tetap ada, dan progres v2 terbawa. Bab yang sudah lulus dimulai dari tingkat "Mulai paham".
- Cara kerjanya dipelajari dari platform belajar umum seperti Khan Academy. Soal, teks, dan tampilannya milik Matematika Lab sendiri. Aplikasi ini tidak berafiliasi dengan Khan Academy.

## Yang berubah dari v1
- 24 modul menjadi 50 bab dalam 7 tahap, ditambah 1 pengayaan. Pola soal naik dari 239 menjadi 532.
- Setiap bab punya bagian Pendalaman, soal tantangan, dan daftar prasyarat.
- 17 lab baru, 1 model 3D baru, dan 67 rumus baru.
- Halaman Panduan, serta tombol untuk mengunduh dan memuat progres.
- Progres v1 di browser dan alamat yang sama dipindahkan otomatis. Materi v1 yang dipecah perlu dites lagi, dan rencana belajar dimulai ulang.

## Catatan
- Pembagian jenjang mengikuti pola umum di sekolah Indonesia dan belum dicocokkan dengan dokumen kurikulum resmi. Di SMA, sebagian bab Tahap 5 sampai 7 biasanya masuk matematika tingkat lanjut atau peminatan.
- Progres tersimpan di browser yang dipakai. Untuk pindah perangkat, pakai Unduh progres dan Muat progres di menu Panduan.
- Jawaban AI dua arah memerlukan internet dan kunci API Anthropic milik sendiri, diisi di Pengaturan AI. Kunci tersimpan di browser itu saja. Jangan menuliskannya di repo ini.

## Mengubah dan membangun ulang
Sumbernya ada di `src/` dan pustakanya di `lib/`. Setelah mengubah, jalankan `python3 src/build.py`. Hasilnya `index.html`.
- `susun.js`: susunan tahap. `b1.js` sampai `b7.js`: isi dan soal bab per tahap.
- `m1.js` sampai `m3.js` dan `g1.js` sampai `g3.js`: isi dan soal v1 yang dipakai ulang oleh bab baru.
- `terampil.js`: peta pola soal ke keterampilan. `kuasa.js`: tingkat, latihan, kuis, lencana. `papan.js`: pemutar contoh. `kelas.js`: tugas dan laporan.
- `labs.js`, `labs2.js`: lab. `m3d.js`: model 3D. `rumus.js`, `cerita.js`, `cbt.js`, `rencana.js`, `panduan.js`: sesuai namanya. `shell.html`: menu dan tampilan.
- Jangan mengubah urutan pola soal di dalam satu bab. Nomor soal yang tersimpan di progres bergantung pada urutan itu. Urutan keterampilan di `terampil.js` juga jangan diubah.

Pustaka: three.js r147 dan KaTeX 0.19.4, keduanya berlisensi MIT.
