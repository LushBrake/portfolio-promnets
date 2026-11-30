console.log("File script.js (JavaScript eksternal) berhasil dijalankan.");

let namaLengkap = "Luthfi Yusran Fadhilah";
let tagline = "MahaSigma & Web Development Pemula";
let jurusan = "Pendidikan Ilmu Komputer";
let tahunMasuk = 2025;
let sedangMencariMagang = true;


console.log("namaLengkap adalah tipe :", typeof namaLengkap);  
console.log("tahunMasuk adalah tipe  :", typeof tahunMasuk);
console.log("sedangMencariMagang     :", typeof sedangMencariMagang);

let pesanSambutan = "Halo, saya " + namaLengkap + ", mahasiswa " + jurusan + ".";
console.log(pesanSambutan);

document.getElementById("namaSaya").textContent = namaLengkap;
document.getElementById("taglineSaya").textContent = tagline;
document.getElementById("teksSambutan").textContent = pesanSambutan;

let tahunSekarang = new Date().getFullYear();
let lamaKuliah = tahunSekarang - tahunMasuk;

console.log("Sudah kuliah selama " + lamaKuliah + " tahun.");

let teksHakCipta = "\u00A9 " + tahunSekarang + " " + namaLengkap + ". Semua hak cipta dilindungi.";
document.getElementById("teksHakCipta").textContent = teksHakCipta;

let jamSekarang = new Date().getHours();
let sapaan;
if (jamSekarang < 11) {
    sapaan = "Selamat pagi";
} else if (jamSekarang < 15) {
    sapaan = "Selamat siang";
} else if (jamSekarang < 18) {
    sapaan = "Selamat sore";
} else {
    sapaan = "Selamat malam";
}
console.log("Jam " + jamSekarang + " -> " + sapaan);
document.getElementById("teksSambutan").textContent = sapaan + "! " + pesanSambutan;

let mahasiswaBaru = lamaKuliah <= 1 && jurusan === "Pendidikan Ilmu Komputer";
console.log("Termasuk mahasiswa baru? " + mahasiswaBaru);
let statusMagang = sedangMencariMagang ? "Terbuka untuk magang" : "Belum mencari magang";
document.getElementById("statusMagang").textContent = statusMagang;
function buatSambutan(nama) {
    return "Halo " + nama + "! Selamat datang di portofolio saya.";
}
function hitungLamaKuliah(mulai, sekarang) {
    return sekarang - mulai;
}

const hitungTotal = (daftar) => daftar.length;

console.log(buatSambutan("Pengunjung"));
console.log("Lama kuliah: " + hitungLamaKuliah(tahunMasuk, tahunSekarang) + " tahun");

let daftarKeahlian = [
    "HTML Dasar",
    "CSS Dasar",
    "JavaScript Dasar",
    "Kerjasama Tim"
];
let ikonKeahlian = [
    "html.svg",
    "css.svg",
    "javascript.svg",
    "team.svg"
];
let daftarProyek = [
    "ProjectLaravel XI RPL",
    "Project Kelompok UKOM Tess",
    "Aplikasi RW",
    "Penjualan Trigger",
    "UKOM Kasir"
];

let isiList = "";
for (let i = 0; i < daftarKeahlian.length; i++) {
    isiList = isiList + '<li><img class="ikon-keahlian" src="' + ikonKeahlian[i] + '" alt="">' + daftarKeahlian[i] + "</li>";
    console.log("Keahlian ke-" + (i + 1) + ": " + daftarKeahlian[i]);
}

document.getElementById("listKeahlian").innerHTML = isiList;

for (let proyek of daftarProyek) {
    console.log("Proyek: " + proyek);
}

let jumlahKeahlian = hitungTotal(daftarKeahlian);
let jumlahProyek = hitungTotal(daftarProyek);
document.getElementById("infoProyek").textContent =
    "Saya punya " + jumlahProyek + " proyek dan " + jumlahKeahlian + " keahlian:";
window.onload = function () {
    console.log("Halaman sudah selesai dimuat sepenuhnya.");
};

let kotakPesan = document.getElementById("pesan");
kotakPesan.oninput = function () {
    let jumlah = kotakPesan.value.length;
    document.getElementById("jumlahKarakter").textContent = jumlah + " karakter";
};


let kotakEmail = document.getElementById("email");
if (kotakEmail) {
    kotakEmail.onfocus = function () {
        kotakEmail.style.backgroundColor = "#263752";
    };
    kotakEmail.onblur = function () {
        kotakEmail.style.backgroundColor = "";
    };
}


const formKontak = document.getElementById("formKontak");
if (formKontak) {
    formKontak.addEventListener("submit", function (event) {
        event.preventDefault(); // Mencegah halaman dimuat ulang.
        const isiTanggal = document.getElementById("date").value.trim();
        const isiEmail = document.getElementById("email").value.trim();
        const isiPesan = document.getElementById("pesan").value.trim();
        const kotakHasil = document.getElementById("pesanForm");
        if (isiTanggal === "" || isiEmail === "" || isiPesan === "") {
            kotakHasil.textContent = "Semua kolom wajib diisi ya!";
            kotakHasil.style.color = "#f87171";
            return;
        }
        kotakHasil.textContent = "Terima kasih! Pesan berhasil diperiksa. Formulir ini belum mengirim email sungguhan.";
        kotakHasil.style.color = "#55d6c2";
    });
}

function bukaDetailProyek(jenis) {
    const dialog = document.getElementById("detailProyek");
    const judul = document.getElementById("judulDetailProyek");
    const deskripsi = document.getElementById("deskripsiDetailProyek");
    const tautan = document.getElementById("tautanDetailProyek");
    const catatan = document.getElementById("catatanDetailProyek");
    if (!dialog || !judul || !deskripsi || !tautan || !catatan) return;
    if (jenis === "laravel") {
        judul.textContent = "ProjectLaravel XI RPL";
        deskripsi.textContent = "Ini adalah hasil proyek laravel saya pribadi berasal dari tugas individu waktu SMK.";
        tautan.href = "proyek/ProjectLaravelXIRPL.zip";
        tautan.textContent = "Unduh file proyek (.zip)";
        tautan.download = "ProjectLaravelXIRPL.zip";
        tautan.removeAttribute("target");
        catatan.textContent = "File akan diunduh ke perangkat kamu.";
    } else if (jenis === "ukom") {
        judul.textContent = "Project Kelompok UKOM Tess";
        deskripsi.textContent = "Ini adalah hasil proyek UKOM saya dengan kelompok saya.";
        tautan.href = "proyek/Project_kelompok_UKOM_Tess.zip";
        tautan.textContent = "Unduh file proyek (.zip)";
        tautan.download = "Project_kelompok_UKOM_Tess.zip";
        tautan.removeAttribute("target");
        catatan.textContent = "File akan diunduh ke perangkat kamu.";
    } else if (jenis === "rw") {
        judul.textContent = "Aplikasi RW";
        deskripsi.textContent = "Arsip proyek Aplikasi RW dalam format ZIP. Klik tombol di bawah untuk mengunduh file proyek.";
        tautan.href = "proyek/Aplikasi_Rw.zip";
        tautan.textContent = "Unduh file proyek (.zip)";
        tautan.download = "Aplikasi_Rw.zip";
        tautan.removeAttribute("target");
        catatan.textContent = "File akan diunduh ke perangkat kamu.";
    } else if (jenis === "penjualan") {
        judul.textContent = "Penjualan Trigger";
        deskripsi.textContent = "Arsip proyek Penjualan Trigger dalam format ZIP. Klik tombol di bawah untuk mengunduh file proyek.";
        tautan.href = "proyek/penjualan_trigger.zip";
        tautan.textContent = "Unduh file proyek (.zip)";
        tautan.download = "penjualan_trigger.zip";
        tautan.removeAttribute("target");
        catatan.textContent = "File akan diunduh ke perangkat kamu.";
    } else if (jenis === "kasir") {
        judul.textContent = "UKOM Kasir";
        deskripsi.textContent = "Arsip proyek UKOM Kasir dalam format ZIP. Klik tombol di bawah untuk mengunduh file proyek.";
        tautan.href = "proyek/Ukom_Kasir.zip";
        tautan.textContent = "Unduh file proyek (.zip)";
        tautan.download = "Ukom_Kasir.zip";
        tautan.removeAttribute("target");
        catatan.textContent = "File akan diunduh ke perangkat kamu.";
    } else {
        return;
    }
    if (typeof dialog.showModal === "function") dialog.showModal();
}
function tutupDetailProyek() {
    const dialog = document.getElementById("detailProyek");
    if (dialog && dialog.open) dialog.close();
}
console.log("Seluruh bagian script.js selesai dijalankan.");