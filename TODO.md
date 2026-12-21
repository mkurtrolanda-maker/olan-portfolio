# TODO — OLAN Portfolio

## 1. Single-page structure and welcome/about content
- [x] Website hanya terdiri dari satu halaman dengan tepat empat bagian utama dalam urutan: welcome and about, portofolio, gallery, dan EBOOK.
- [x] Bagian welcome and about menampilkan tulisan “welcome” di paling atas dan tengah halaman dengan ukuran teks paling besar dari teks lain.
- [x] Judul “about” berada di sisi kiri halaman dan di bawahnya menampilkan teks persis: “hi and welcome to my HSI BOARDING SCHOOL WEBSITE PORTOFOLIO, this is just a PRACTICE PORTOFOLIO WEBSITE and NOT a real portofolio of the creator, this is just a base task and learning from hsi school, btw... just come take a look then visitor :l”.

## 2. Daftar isi navigation
- [x] Daftar isi berisi tepat empat tautan: welcome and about, portofolio, gallery, dan EBOOK.
- [x] Saat salah satu tautan daftar isi dipencet, halaman langsung scroll ke bagian terkait.

## 3. Portofolio content
- [x] Bagian portofolio menampilkan judul “portofolio” dengan ukuran agak besar di sisi kiri.
- [x] Di bawah judul portofolio menampilkan teks persis: “hi my name is OLAN, i'm a student in hsi boarding school. on that school, i make some little project and it's a video about education. you can see my project on gallery BTW...”.

## 4. Gallery media
- [x] Bagian gallery menampilkan semua file .mp4 dari arsip OLAN_PROJECT_IT.rar.
- [x] Setiap file .mp4 tersedia dalam pemutar video agar user dapat menonton hasil project.

## 5. EBOOK media
- [x] Bagian EBOOK menampilkan semua file .PDF dari arsip OLAN_PROJECT_IT.rar.
- [x] Setiap file .PDF dapat dilihat atau dibuka oleh user.

## 6. Dark mode
- [x] Website memiliki tombol dark mode di header yang dapat mengubah tampilan antara tema terang dan gelap.
- [x] Pilihan tema tersimpan di browser dan, sebelum ada pilihan manual, mengikuti preferensi dark/light dari sistem pengguna.

## 7. EBOOK note
- [x] Bagian EBOOK menampilkan teks persis: “this is a EBOOK that i make for like 3 days, come take a look!”.

## 8. Black and bright red palette
- [x] Website menggunakan hanya hitam sebagai background utama dan merah terang untuk teks serta UI/UX.

## 9. Remove unused theme control
- [x] Tombol light/dark mode dihapus karena website menggunakan satu palet hitam-merah.

## 10. Section naming
- [x] Nama bagian “welcome and about” diubah menjadi “welcome and attantion!” dan nama bagian “portofolio” diubah menjadi “bio/about me”.

## 11. Title adjustments
- [x] Judul “about” di awal halaman diubah menjadi “attantion” dan title “bio/about me” diperkecil tetapi tetap lebih besar dari body text.

## 12. Scroll navigation
- [x] Segitiga dekoratif di awal halaman dihapus.
- [x] Tombol navigasi muncul saat visitor scroll ke bawah, menghilang saat scroll ke atas, dan saat ditekan mengarahkan visitor kembali ke bagian daftar isi.

## 13. EBOOK preview removal
- [x] Preview file PDF di section EBOOK dihapus, tetapi tombol “OPEN IN NEW TAB” tetap tersedia.

## 14. Scroll navigation animation
- [x] Tombol navigasi memiliki animasi transisi halus saat muncul dan menghilang.

## 15. Navigation click sound and mobile gallery
- [x] Tombol navigasi daftar isi memiliki efek suara klik pendek saat ditekan.
- [x] Gallery video memiliki layout yang lebih responsif di perangkat mobile, dengan video full-width dan metadata yang tidak overflow.

## 16. Loading and animation performance
- [x] Video gallery dimuat secara lazy saat mendekati viewport agar initial loading lebih cepat.
- [x] Animasi tombol navigasi menggunakan transisi opacity/transform ringan tanpa filter blur yang mahal.

## 17. Custom font
- [x] Font utama website diganti menjadi OlansPixelsFont-Regular.ttf yang dikirim pengguna.

## 18. Search and hero arrangement
- [x] Search bar tampil di awal halaman sebelum text WELCOME; saat dipencet atau difokuskan, muncul pilihan clickable bio/about me, gallery, dan EBOOK.
- [x] Daftar isi berada di atas ATTANTION, text prompt “hey! click here to view :3” tampil di bagian daftar isi, dan judul WELCOME serta ATTANTION menggunakan huruf kapital.

## 19. Attantion spacing and punctuation
- [x] Jarak antara daftar isi dan judul ATTANTION diperbesar, serta judul ditulis sebagai “ATTANTION!”.

## 20. Welcome spacing
- [x] Jarak antar huruf pada text WELCOME diperbesar menggunakan letter spacing, tanpa menambah jarak vertikal antar elemen.

## 21. Initial loading screen
- [x] Loading screen pixel hitam-merah tampil saat halaman pertama kali dibuka dan menghilang setelah halaman serta font siap sebelum menu utama digunakan.

## 22. First-load visual stability
- [x] Halaman tidak menampilkan flash layout/font fallback atau input browser putih sebelum CSS dan font custom siap; loading screen tetap menutup menu utama sampai siap.

## 23. Loader fallback
- [x] Loading screen tidak boleh stuck jika event window.load atau proses font tertunda; loader memiliki fallback timeout dan tetap membuka menu utama.

## 24. Published cache-safe loader
- [x] Fallback inline tetap membuka menu utama jika script eksternal gagal atau cache lama digunakan; asset CSS dan JavaScript memakai query versi baru.

## 25. Functional section search
- [x] Search bar memfilter section berdasarkan teks dan keyword, menampilkan pesan jika tidak ada hasil, serta saat visitor mengetik “EBOOK” lalu menekan Enter, halaman langsung menuju section EBOOK; perilaku yang sama berlaku untuk gallery dan bio/about me.

## 26. Attention copy and creative journey
- [x] Semua label ATTANTION pada tampilan diganti menjadi ATTENTION; isi bio/about me diganti dengan teks baru dari pengguna; section My Creative Journey ditambahkan dengan teks perjalanan kreatif yang diberikan pengguna, termasuk di daftar isi dan search bar.

## 27. Symbol font asset
- [x] Font OlansPixelFont-Regular.ttf yang dikirim pengguna dipakai khusus untuk simbol UI dan ikut tersedia sebagai asset publik dalam build website, tanpa mengganti font utama teks.

## 28. Symbol punctuation coverage
- [x] Karakter simbol/punctuation seperti /, @, #, $, %, ^, &, *, tanda kurung, <>, ?, backslash, |, {}, [], dan simbol sejenis memakai font OlansPixelFont di seluruh teks halaman termasuk konten dinamis.

## 29. Symbol font cache refresh
- [x] URL CSS dan JavaScript memakai versi cache baru agar browser publik tidak menggunakan asset lama tanpa implementasi font simbol.

## 30. Desktop archived visual direction
- [x] Visual desktop mengikuti referensi: background putih, garis border tipis, WELCOME centered, daftar isi full-width, copy section dua kolom, gallery dua kartu, EBOOK visual gelap, dan footer kontak/sosial.

## 31. Mobile archived visual direction
- [x] Layout mobile mengikuti referensi `mobilearchived.png`: search compact full-width, header wordmark disembunyikan, navigasi besar satu kolom, copy section satu kolom dengan typography mobile, video stack, EBOOK visual gelap, contact cards vertikal, footer mark, dan tail text “for now...”.

## 32. Exact footer end logo
- [x] Logo gambar tepat di bawah teks “oops! looks like you reach the end.” dikembalikan menggunakan crop asset referensi asli, bukan simbol pengganti, dan ikut tersalin ke static build/public output.

## 33. Footer tail fade-in
- [x] Teks “for now..” tampil di bagian bawah desktop dan mobile dengan jarak yang lebih mudah terlihat dan animasi fade-in ringan saat footer dimuat.

## 34. EBOOK filename readability
- [x] Nama file PDF di EBOOK tampil rapi tanpa pecah vertikal karena span simbol punctuation; hanya label dokumen yang memakai display block.

## 35. Gallery Plus(+) — English Vlog first
- [x] Menambahkan section navigable “Gallery Plus(+)” setelah gallery utama, dengan subsection “ENGLISH VLOG”, deskripsi “An ENGLISH VLOG videos that i make for school”, dan visual card responsif dua kolom desktop serta satu kolom mobile.
- [x] Mengganti placeholder dengan empat video asli dari folder Drive: Videovlog 3.mp4, Videovlog 4.mp4, Videovlog 5.mp4, dan Videovlog 6.mp4, dengan lazy loading.
- [x] Menambahkan subsection “HARDWARE Presentation” setelah bagian vlog dengan visual merah-ungu berbasis presentation.png dan tombol download result.rar.
- [x] Memindahkan seluruh Gallery Plus(+)—ENGLISH VLOG dan HARDWARE Presentation—ke posisi setelah EBOOK serta menyelaraskan daftar isi dan search.
- [x] Menyembunyikan Gallery Plus(+) dan HARDWARE Presentation dari daftar isi serta search, tanpa menghapus section dan isinya dari halaman.
- [x] Menambahkan panel Aqidatunna di dalam Gallery Plus(+) setelah HARDWARE Presentation dengan visual serupa dan download DOCX asli.
- [x] Menyamakan background HARDWARE Presentation dan Aqidatunna dengan gaya visual EBOOK, termasuk gradasi merah-ungu dan aksen dekoratif.

## 36. Secret achievements
- [x] Menambahkan tombol enchievements di kiri search bar untuk melihat status dua achievement.
- [x] Achievement “bored spam” terbuka setelah ATTENTION! dipencet tiga kali berturut-turut tanpa memilih tombol/link lain; layar “2 LIVES 2 ROUNDS” tampil sekali lalu halaman refresh.
- [x] Achievement “death logo” terbuka setelah logo di bawah teks akhir dipencet dan video `gameover-alt.mp4` selesai ditonton; halaman refresh sekali setelah video berakhir.
- [x] Status achievement disimpan di browser dan Gallery Plus(+) tetap tersembunyi sampai kedua achievement terbuka.

## 37. Achievement unlock feedback
- [x] Deskripsi achievement diubah menjadi clue atmosferik tanpa membocorkan langkah persisnya kepada visitor.
- [x] Achievement yang berhasil terbuka menampilkan animasi unlock dan bunyi singkat sebelum refresh otomatis.

## 38. Additional presentation panels
- [x] Menambahkan panel terpisah “MARI MENGENAL BLENDER” dengan tombol download PPTX dan visual yang sama seperti HARDWARE/Aqidatunna.
- [x] Menambahkan panel terpisah “WHICH OS FITS ME” dengan tombol download PPTX dan visual yang sama seperti HARDWARE/Aqidatunna.

## 39. my Notes and open-in-new-tab controls
- [x] Menambahkan section “my Notes” di Gallery Plus(+) dengan dua panel DOCX terpisah dan visual yang sama seperti panel presentasi.
- [x] Menggunakan tombol “open in new tab” untuk kedua file my Notes.
- [x] Mengubah tombol dua file presentasi tambahan sebelumnya menjadi “open in new tab”, sementara HARDWARE dan Aqidatunna tetap memakai tombol download.
