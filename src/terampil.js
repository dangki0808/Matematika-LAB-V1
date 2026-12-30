/* ====== KETERAMPILAN: tiap pola soal masuk tepat satu keterampilan ======
   id bab -> baris "nama|nomor pola|petunjuk pertama". Urutan baris menjadi id (bab.urutan), jadi jangan diubah. */
const _KT={
bil:`Nilai tempat dan menguraikan bilangan|0,1,5,7|Tulis nama tempat setiap angka: satuan, puluhan, ratusan, ribuan, dan seterusnya.
Mengurutkan, membulatkan, dan menaksir|2,3,4,6|Lihat angka di sebelah kanan tempat yang dibulatkan. Angka 5 ke atas menaikkan, di bawah 5 tidak.`,
oper:`Tambah, kurang, kali, dan bagi|2,3,7,8|Tentukan dulu operasinya, lalu taksir kira-kira berapa hasilnya sebelum menghitung.
Urutan operasi|0,4,5,10|Kerjakan kurung, lalu pangkat, lalu kali dan bagi dari kiri, terakhir tambah dan kurang dari kiri.
Hitung cepat dengan sifat operasi|1,6,9|Cari bagian yang sama, pasangan yang menjadi 10 atau 100, atau pola yang berulang.`,
fpb:`Bilangan prima dan faktorisasi|2,8,9,10|Coba bagi dengan bilangan prima dari yang terkecil: 2, 3, 5, 7.
Mencari FPB dan KPK|0,1,6|Tulis faktorisasi prima kedua bilangan. FPB mengambil pangkat terkecil yang sama, KPK mengambil semua pangkat terbesar.
FPB dan KPK dalam cerita|3,4,5,7|Kejadian yang bertemu lagi memakai KPK. Membagi rata menjadi kelompok sebanyak mungkin memakai FPB.`,
pec:`Pecahan senilai dan mengurutkan|7,9|Kalikan atau bagi atas dan bawah dengan bilangan yang sama.
Tambah dan kurang pecahan|0,1|Samakan penyebutnya dulu dengan KPK, baru jumlahkan pembilangnya.
Kali, bagi, dan pecahan bertingkat|2,3,4,5|Ubah pecahan campuran ke pecahan biasa. Membagi berarti mengali dengan kebalikannya.
Pecahan dalam cerita|6,8,10|Tandai pecahan itu diambil dari apa: dari seluruhnya atau dari sisanya.`,
desimal:`Mengubah pecahan, desimal, dan persen|1,3,8|Persen berarti per seratus. Banyak angka di belakang koma menentukan penyebut 10, 100, atau 1.000.
Operasi desimal|0,2,4|Luruskan koma untuk tambah dan kurang. Untuk kali dan bagi, hitung dulu tanpa koma lalu letakkan komanya.
Persen dalam cerita|5,6,7|Tentukan mana nilai awal atau nilai utuhnya, karena persen selalu dihitung dari sana.`,
banding:`Menyederhanakan dan membagi menurut rasio|0,1,2|Hitung nilai satu bagian dulu dari jumlah atau selisihnya.
Senilai, berbalik nilai, dan skala|3,4,5|Tanya dulu: kalau yang satu bertambah, yang lain bertambah atau berkurang?
Rasio gabungan dan bertingkat|6,7,8,9|Samakan bagian yang muncul di kedua perbandingan, atau hitung jumlah kerja seluruhnya.`,
ukur:`Mengubah satuan|0,1,5,6|Hitung banyak tangga di antara kedua satuan. Satuan luas bernilai 100 per tangga, volume 1.000 per tangga.
Kecepatan, jarak, dan waktu|2,3,4,7|Pakai jarak = kecepatan × waktu. Samakan satuannya sebelum menghitung.
Debit dan soal gabungan|8,9|Tentukan perubahan bersihnya setiap satuan waktu, atau jarak seluruhnya yang harus ditempuh.`,
sudut:`Pasangan sudut dan garis sejajar|0,4,5,6|Penyiku berjumlah 90°, pelurus 180°. Pada garis sejajar cari sudut yang sehadap atau sepihak.
Sudut segitiga|1,2,8,10|Jumlah ketiga sudut segitiga selalu 180°.
Segi banyak dan sudut jarum jam|3,7,9|Segi-n terbagi menjadi n − 2 segitiga. Jarum jam bergerak 0,5° setiap menit, jarum menit 6°.`,
datar:`Sifat dan luas bangun dasar|0,3,4,7|Tinggi selalu tegak lurus alas. Sisi miring bukan tinggi.
Keliling dan luas bersama|1,2,6|Tulis rumus keliling dan luasnya, lalu cari panjang yang belum diketahui.
Bangun gabungan dan perbandingan luas|5,8,9|Pecah bangunnya menjadi beberapa bagian yang rumusnya kamu tahu.`,
lingkar:`Keliling dan luas lingkaran|0,1,2,4|Periksa dulu yang diketahui jari-jari atau diameter.
Busur, juring, dan sudut keliling|3,5,7|Bagian juring adalah sudut pusat dibagi 360°. Sudut keliling separuh sudut pusatnya.
Tembereng dan daerah gabungan|6,8,9|Tulis daerah yang dicari sebagai selisih atau jumlah juring, segitiga, dan persegi.`,
ruang:`Volume prisma, tabung, dan satuannya|0,2,6,8|Volume prisma dan tabung adalah luas alas kali tinggi.
Kerucut, limas, dan bola|3,4,5,9|Limas dan kerucut bervolume sepertiga dari prisma atau tabung yang alas dan tingginya sama.
Luas permukaan, unsur, dan diagonal|1,7,10,11|Bayangkan jaring-jaringnya, atau cari segitiga siku-siku yang memuat panjang yang dicari.`,
stat:`Mean, median, dan modus|0,1,2,11|Urutkan datanya dulu untuk median. Untuk mean, jumlahkan lalu bagi banyak data.
Rata-rata gabungan dan nilai baru|3,4,9|Ubah rata-rata menjadi jumlah: rata-rata × banyak data.
Sebaran, diagram, dan memilih ukuran|5,6,7,8,10|Tentukan yang ditanya pusat data atau sebarannya.`,
bulat:`Tambah dan kurang bilangan negatif|0,1,5,8|Bayangkan garis bilangan. Mengurangi negatif berarti maju.
Kali, bagi, dan operasi campuran|2,3,4,6,7|Dua tanda yang sama hasilnya positif, dua tanda yang berbeda hasilnya negatif.
Nilai mutlak|9|Nilai mutlak adalah jarak ke nol, jadi tidak pernah negatif.`,
akar:`Sifat pangkat|0,1,2,10|Samakan bilangan pokoknya, lalu tambahkan atau kurangkan pangkatnya.
Bentuk akar|3,4,5,7,9|Keluarkan faktor kuadrat terbesar dari dalam akar.
Notasi ilmiah|6,8|Tulis satu angka bukan nol di depan koma, lalu hitung berapa tempat komanya bergeser.`,
aljabar:`Menyederhanakan dan substitusi|0,1,2|Hanya suku dengan variabel dan pangkat yang sama yang bisa digabung.
Perkalian suku dua dan bentuk istimewa|3,5,7,8,9|Ingat (a + b)² = a² + 2ab + b² dan (a − b)(a + b) = a² − b².
Memfaktorkan dan pecahan aljabar|4,6|Cari dua bilangan yang jumlahnya koefisien tengah dan hasil kalinya konstanta.`,
linear:`Persamaan satu variabel|0,1,2,9|Lakukan operasi yang sama di kedua ruas sampai variabelnya sendirian.
Pertidaksamaan|3,4,6|Tandanya berbalik kalau kedua ruas dikali atau dibagi bilangan negatif.
Model dari cerita|5,7,8,10|Misalkan yang ditanya sebagai x, lalu terjemahkan setiap kalimat menjadi persamaan.`,
sosial:`Untung dan rugi|0,1,8,10|Persen untung dan rugi dihitung dari harga beli.
Diskon, pajak, dan perubahan harga|2,3,4,7|Diskon kedua dihitung dari harga setelah diskon pertama.
Bunga tunggal, cicilan, dan netto|5,6,9|Bunga tunggal selalu dihitung dari modal awal. Sesuaikan lamanya dalam tahun.`,
venn:`Irisan, gabungan, dan himpunan bagian|0,1,8|Irisan berisi anggota yang ada di keduanya. Gabungan berisi semuanya tanpa diulang.
Diagram Venn dua himpunan|2,3,4,7|Isi irisannya dulu, lalu bagian yang hanya satu himpunan.
Tiga himpunan dan penalaran|5,6,9|Jumlahkan semua, kurangi irisan dua-dua, lalu tambahkan kembali irisan tiganya.`,
relasi:`Titik dan bidang koordinat|0,1,7|Koordinat pertama arah mendatar, koordinat kedua arah tegak.
Fungsi: domain, range, dan banyaknya|3,6,8|Pada fungsi, setiap masukan punya tepat satu hasil.
Nilai fungsi|2,4,5,9|Ganti setiap x dengan masukannya, lengkap dengan kurung.`,
garis:`Gradien|1,2,5|Gradien adalah perubahan y dibagi perubahan x.
Menyusun persamaan garis|3,4,6,7|Cari gradiennya dulu, lalu masukkan satu titik ke y − y₁ = m(x − x₁).
Pemakaian garis lurus|0,8,9,10|Dua titik cukup untuk menentukan garis. Cari perubahan tetapnya per satu satuan.`,
spl:`Menyelesaikan SPLDV|0,1,6,7|Samakan koefisien salah satu variabel, lalu jumlahkan atau kurangkan kedua persamaan.
Banyaknya penyelesaian|5|Bandingkan rasio koefisien x, y, dan konstantanya.
SPLDV dalam cerita|2,3,4,8,9|Pilih dua hal yang belum diketahui sebagai variabel, lalu cari dua kalimat yang menjadi persamaan.`,
kuadrat:`Memfaktorkan dan mencari akar|0,1,5,10|Buat salah satu ruas nol, lalu faktorkan. Salah satu faktornya harus nol.
Diskriminan, jumlah, dan hasil kali akar|2,3,4,7,8,12|D = b² − 4ac, jumlah akar −b/a, hasil kali akar c/a.
Grafik parabola|6,9,11|Sumbu simetrinya di x = −b/(2a). Puncaknya ada di sana.`,
sebangun:`Syarat sebangun dan kongruen|2,3|Pasangkan sudut yang sama besar dulu, baru sisi yang seletak.
Panjang sisi pada bangun bertumpuk|0,4,5,6,7,9|Gambar ulang kedua segitiga secara terpisah, lalu tulis perbandingan sisi seletaknya.
Skala luas|1,8|Kalau sisi menjadi k kali, luasnya menjadi k² kali.`,
pyth:`Mencari sisi dan tripel|0,2,4,6|Tentukan sisi miringnya dulu, yaitu sisi di depan sudut siku-siku.
Jarak dan lintasan|3,7,9|Buat segitiga siku-siku dari selisih mendatar dan selisih tegak.
Jenis segitiga dan soal lanjutan|1,5,8,10|Bandingkan kuadrat sisi terpanjang dengan jumlah kuadrat dua sisi lainnya.`,
trans:`Bayangan titik|0,1,2,3,5,9|Bayangkan letak titiknya di gambar. Tanda koordinat memberi tahu apakah hasilmu masuk akal.
Transformasi berurutan dan simetri|4,10,11|Kerjakan satu transformasi sampai selesai, baru yang berikutnya.
Bayangan garis dan luas|6,7,8|Nyatakan x dan y lama dalam x′ dan y′, lalu masukkan ke persamaannya.`,
peluang:`Peluang satu kejadian|2,4,5,8|Hitung banyak hasil yang diinginkan, lalu bagi dengan banyak semua hasil.
Dadu, koin, dan ruang sampel|0,6,7,9|Daftar semua hasilnya dengan tabel atau diagram pohon.
Komplemen dan frekuensi harapan|1,3|Peluang tidak terjadi adalah 1 dikurangi peluang terjadi. Frekuensi harapan adalah n × P.`,
fungsi:`Nilai fungsi, domain, dan jenisnya|0,6,8,9|Untuk domain, pastikan isi akar tidak negatif dan penyebut tidak nol.
Komposisi fungsi|1,2,5|Kerjakan fungsi yang paling dekat dengan x dulu.
Fungsi invers|3,4,7|Tulis y = f(x), lalu nyatakan x dalam y.`,
tidak:`Pertidaksamaan kuadrat dan rasional|0,1,3,8|Cari pembuat nol, letakkan di garis bilangan, lalu uji tanda setiap selang.
Nilai mutlak|2,6,7|Nilai mutlak kurang dari a berarti di antara −a dan a. Lebih dari a berarti di luarnya.
Definit, akar, dan nilai ekstrem|4,5,9,10|Periksa syaratnya dulu: diskriminan, isi akar, atau kapan kesamaannya tercapai.`,
eks:`Persamaan dan pertidaksamaan eksponen|0,5,7|Ubah kedua ruas ke bilangan pokok yang sama.
Sifat logaritma|1,2,3,4,8,10|Jumlah log menjadi log hasil kali, selisih log menjadi log hasil bagi.
Pertumbuhan dan peluruhan|6,9|Tentukan faktor pengali setiap periode dan banyak periodenya.`,
baris:`Barisan dan deret aritmatika|0,2,3,6,9,10|Uₙ = a + (n − 1)b dan Sₙ = n/2 (a + Uₙ).
Barisan dan deret geometri|1,4,7|Uₙ = a·rⁿ⁻¹. Tentukan rasionya dulu.
Deret tak hingga dan pola lain|5,8,11,12|Tulis beberapa suku pertama dan cari apa yang tetap atau saling menghapus.`,
uang:`Bunga majemuk dan nilai tunai|0,1,6,7|Modal akhir = M(1 + i)ⁿ. Sesuaikan i dan n dengan periode pembayarannya.
Anuitas|4,5,8|Anuitas = angsuran pokok + bunga. Bunga dihitung dari sisa pinjaman.
Penyusutan|2,3|Garis lurus menyusut dengan jumlah tetap, saldo menurun dengan persentase tetap.`,
optim:`Sistem tiga variabel dan linear-kuadrat|0,5,7|Hilangkan satu variabel dulu sampai tersisa sistem yang lebih kecil.
Daerah penyelesaian dan model|1,2,4|Uji satu titik, misalnya (0, 0), untuk mengetahui sisi yang memenuhi.
Nilai optimum|3,6|Nilai optimum ada di titik pojok. Hitung fungsi tujuan di setiap pojok.`,
matriks:`Operasi matriks|1,2,6,8|Pada perkalian, baris matriks kiri dikalikan dengan kolom matriks kanan.
Determinan|0,5,9,10|Untuk 2×2, determinannya ad − bc.
Invers dan sistem persamaan|3,4,7,11|Matriks punya invers hanya kalau determinannya tidak nol.`,
trig:`Perbandingan trigonometri segitiga siku-siku|0,1,6|Sin = depan/miring, cos = samping/miring, tan = depan/samping.
Sudut berapa pun, persamaan, dan grafik|2,3,9,10,11,13|Tentukan kuadrannya untuk tanda, lalu sudut acuannya untuk nilainya.
Aturan sinus, cosinus, dan identitas|4,5,7,8,12,14|Dua sisi dan sudut apit memakai aturan cosinus. Sisi dan sudut di depannya memakai aturan sinus.`,
vektor:`Operasi dan panjang vektor|0,1,2,8|Vektor AB = B − A. Panjangnya akar dari jumlah kuadrat komponennya.
Perkalian titik dan sudut|3,4,5,6|a·b = |a||b| cos θ. Tegak lurus berarti hasil kali titiknya nol.
Titik bagi dan segaris|7,9|Titik segaris berarti vektornya saling berkelipatan.`,
tmat:`Matriks transformasi|1,5|Kolom pertama adalah bayangan (1, 0), kolom kedua bayangan (0, 1).
Komposisi transformasi|3,4|Transformasi yang dikerjakan pertama ditulis paling kanan.
Bayangan titik, garis, dan luas|0,2,6,7|Luas bayangan adalah luas semula dikali nilai mutlak determinannya.`,
poli:`Membagi polinomial|1,3|Tulis koefisien semua pangkat, termasuk yang nol, sebelum memakai Horner.
Teorema sisa dan faktor|0,2,4,7,8|Sisa pembagian oleh x − a adalah P(a). Kalau P(a) = 0, x − a adalah faktornya.
Akar dan rumus Vieta|5,6|Jumlah akar −b/a, jumlah hasil kali dua-dua c/a, hasil kali semuanya −d/a.`,
konik:`Lingkaran|0,1,7|Ubah ke bentuk (x − a)² + (y − b)² = r² dengan melengkapkan kuadrat.
Garis singgung lingkaran|6,8,9|Jarak pusat ke garis singgung sama dengan jari-jari.
Parabola, elips, dan hiperbola|2,3,4,5|Perhatikan tanda di depan x² dan y² untuk mengenali kurvanya.`,
dim3:`Diagonal dan kedudukan garis|0,1,2|Cari segitiga siku-siku yang memuat panjang itu, lalu pakai Pythagoras.
Jarak titik, garis, dan bidang|3,4,7,8|Jarak selalu tegak lurus. Cari segitiga bantu yang memuat ruas tegaknya.
Limas dan sudut garis dengan bidang|5,6|Proyeksikan titik ke bidangnya, lalu lihat segitiga siku-siku yang terbentuk.`,
logika:`Nilai kebenaran dan ingkaran|1,2,3,6|Implikasi hanya salah kalau sebab benar dan akibat salah. Ingkaran "semua" adalah "ada yang tidak".
Konvers, kontraposisi, dan kesimpulan|0,4,5,7|Kontraposisi membalik dan mengingkari keduanya, dan nilainya sama dengan implikasi semula.`,
cacah:`Aturan perkalian dan faktorial|0,5,6|Buat satu kotak untuk setiap tempat, lalu isi banyak pilihannya.
Permutasi dan susunan khusus|1,3,7,8|Kalau urutannya penting, pakai permutasi. Unsur yang sama dibagi dengan faktorialnya.
Kombinasi dan pemakaiannya|2,4,9,10,11|Kalau urutannya tidak penting, pakai kombinasi.`,
pmaj:`Kejadian gabungan dan saling lepas|1,2,4|P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
Kejadian bebas dan pengambilan bola|0,3,5,8|Kalau bolanya tidak dikembalikan, isi kotaknya berubah untuk pengambilan kedua.
Peluang bersyarat|6,7,9,10|Persempit ruang sampelnya ke kejadian yang sudah diketahui.`,
kelompok:`Tabel frekuensi dan kelas|0,1,6|Tepi bawah adalah batas bawah dikurangi setengah satuan. Kelas median memuat data ke-n/2.
Rata-rata, median, dan modus kelompok|2,3,4|Pakai titik tengah untuk rata-rata, dan tepi bawah kelasnya untuk median dan modus.
Ragam dan skor baku|5,7|Skor baku menghitung berapa simpangan baku jaraknya dari rata-rata.`,
regresi:`Menafsirkan korelasi|0,7,8,9|Nilai r di antara −1 dan 1. Tandanya menunjukkan arah, besarnya menunjukkan kekuatan.
Garis regresi dan perkiraan|1,2,3,4,5,6|Garis regresi selalu melewati titik rata-rata x dan rata-rata y.`,
distri:`Distribusi dan nilai harapan|0,1,6,7|Jumlah semua peluang harus 1. Nilai harapan adalah jumlah nilai × peluang.
Distribusi binomial|3,4,8|Peluang tepat k kali = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ.
Distribusi normal|2,5|Ubah dulu ke skor z = (x − μ)/σ.`,
limit:`Substitusi dan kekontinuan|0,10|Masukkan nilainya langsung dulu. Kalau hasilnya bukan 0/0, itulah limitnya.
Bentuk 0/0|1,2,3,8,11|Faktorkan atau kalikan dengan sekawannya sampai pembuat nolnya bisa dicoret.
Limit tak hingga dan trigonometri|4,5,6,7,9|Bandingkan pangkat tertinggi, atau pakai lim sin x / x = 1.`,
turunan:`Aturan pangkat|0,1,2|Turunan xⁿ adalah n·xⁿ⁻¹. Tulis akar dan pecahan sebagai pangkat dulu.
Aturan rantai, kali, dan bagi|3,4,6|Kenali bentuknya: fungsi di dalam fungsi, hasil kali, atau hasil bagi.
Trigonometri, eksponen, dan implisit|5,7,8|Turunkan fungsi luarnya, lalu kalikan dengan turunan bagian dalamnya.`,
apturun:`Garis singgung dan garis normal|0,8|Gradien garis singgung adalah f′ di titik itu. Gradien normal adalah kebalikan negatifnya.
Naik, turun, dan titik ekstrem|1,5,6,7,9|Cari f′(x) = 0, lalu periksa tanda f′ di kiri dan kanannya.
Optimasi dan laju|2,3,4,10,11|Nyatakan yang dicari sebagai fungsi satu variabel, lalu turunkan.`,
integral:`Integral tak tentu|0,2,7|Naikkan pangkatnya satu, lalu bagi dengan pangkat baru. Jangan lupa C.
Integral tentu dan sifatnya|1,4,5,9|Nilai integral tentu adalah F(atas) − F(bawah).
Substitusi|3,6,8|Pilih u sebagai bagian dalam yang turunannya juga muncul.`,
apint:`Luas daerah|0,1,4,5,6|Cari titik potongnya dulu sebagai batas, lalu integralkan kurva atas dikurangi kurva bawah.
Volume benda putar|3,7,9|Volumenya π kali integral kuadrat jari-jarinya.
Gerak dan nilai rata-rata|2,8,10|Integral kecepatan memberi perpindahan. Untuk jarak, pisahkan saat arahnya berbalik.`,
flow:`Membaca dan melacak langkah|0,1,2,3|Buat tabel dengan satu kolom untuk setiap variabel, lalu isi baris demi baris.
Perulangan dan polanya|4,5,6,7,8,9|Jalankan beberapa putaran pertama, lalu cari yang berubah dengan jumlah tetap.`};
/* SK: daftar keterampilan; SKQ: pola -> keterampilan */
const SK=[],SKM={},SKQ={};
MODS.forEach(m=>_KT[m.id].split('\n').forEach((r,i)=>{const [n,p,h]=r.split('|');const s={id:m.id+'.'+i,t:m.id,n,g:p.split(',').map(Number),h};SK.push(s);SKM[s.id]=s;s.g.forEach(g=>SKQ[m.id+'.'+g]=s.id)}));
const skOf=t=>SK.filter(s=>s.t===t);
