# Matematika Lab SD–SMA (v1)

Buka `matematika-lab.html` di Chrome, Edge, Safari, atau Firefox. Tidak perlu dipasang dan tidak perlu internet.

## Isi
- 22 materi dalam 24 modul (kalkulus dibagi tiga), berurutan dalam 5 tahap, dari pecahan sampai kalkulus.
- Tiap modul: paham konsep, lihat contoh, kerjakan sendiri, lab, lalu tes naik tangga (10 soal, lulus 80%).
- 239 pola soal. Angkanya dibuat baru setiap kali latihan.
- 27 lab interaktif, 5 model 3D, 124 rumus dan istilah, 10 soal cerita bertahap.
- Hitung Cepat, tes penempatan, ulangan berkala, dan CBT dengan 11 paket.
- Rencana belajar 1, 3, 6, 9, dan 12 bulan, bisa dicetak atau diunduh ke kalender.
- Tanya AI. Tanpa internet ia mencari di materi dan menyelesaikan beberapa jenis soal langkah demi langkah.

## Catatan
- Progres tersimpan di browser yang dipakai. Ganti perangkat atau hapus data browser berarti mulai dari awal.
- Jawaban AI dua arah memerlukan internet dan kunci API Anthropic milik sendiri, diisi di Pengaturan AI. Kunci tersimpan di browser itu saja.

## Mengubah dan membangun ulang
Sumbernya ada di `src/` dan pustakanya di `lib/`. Setelah mengubah, jalankan `python3 src/build.py`.
- `m1.js` sampai `m3.js`: isi materi. `g1.js` sampai `g3.js`: pola soal. `labs.js`: lab. `m3d.js`: model 3D.
- `shell.html`: menu dan tampilan.

Pustaka: three.js r147 dan KaTeX 0.19.4, keduanya berlisensi MIT.
