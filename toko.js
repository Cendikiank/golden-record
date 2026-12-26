// Keranjang belanja dan pencarian
const NOMOR_WA = "62XXXXXXXXXX"; // ganti dengan nomor toko

const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");
const panel = document.getElementById("keranjang");
let keranjang = {};
try { keranjang = JSON.parse(localStorage.getItem("keranjang")) || {}; } catch (e) {}

function tombol(teks, label, aksi) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = teks;
  b.setAttribute("aria-label", label);
  b.addEventListener("click", aksi);
  return b;
}

function ubah(nama, harga, selisih) {
  document.getElementById("sukses").hidden = true;
  const jumlah = (keranjang[nama] ? keranjang[nama].jumlah : 0) + selisih;
  if (jumlah > 0) keranjang[nama] = { harga: harga, jumlah: jumlah };
  else delete keranjang[nama];
  tampilkan();
}

function tampilkan() {
  const isi = document.getElementById("isi");
  isi.innerHTML = "";
  let total = 0, banyak = 0;
  for (const nama in keranjang) {
    const { harga, jumlah } = keranjang[nama];
    total += harga * jumlah;
    banyak += jumlah;
    const li = document.createElement("li");
    const teks = document.createElement("span");
    teks.textContent = nama + " (" + rupiah(harga) + ")";
    const angka = document.createElement("b");
    angka.textContent = jumlah;
    li.append(teks,
      tombol("−", "Decrease " + nama, () => ubah(nama, harga, -1)),
      angka,
      tombol("+", "Increase " + nama, () => ubah(nama, harga, 1)));
    isi.append(li);
  }
  if (!banyak) isi.innerHTML = "<li>Your cart is empty.</li>";
  document.getElementById("jumlah").textContent = banyak;
  document.getElementById("total").textContent = rupiah(total);
  const pesan = document.getElementById("pesan");
  pesan.hidden = !banyak;
  try { localStorage.setItem("keranjang", JSON.stringify(keranjang)); } catch (e) {}
}

document.querySelectorAll(".kartu").forEach(function (kartu) {
  const nama = kartu.querySelector("h3").textContent;
  const harga = Number(kartu.querySelector(".harga").textContent.replace(/\D/g, ""));
  const tambah = kartu.querySelector(".tambah");
  tambah.addEventListener("click", function () {
    ubah(nama, harga, 1);
    tambah.textContent = "✓ Added";
    setTimeout(() => { tambah.textContent = "+ Add to Cart"; }, 1000);
  });
});

document.getElementById("buka-keranjang").addEventListener("click", () => { panel.hidden = !panel.hidden; });
document.getElementById("tutup").addEventListener("click", () => { panel.hidden = true; });

document.getElementById("cari").addEventListener("input", function (e) {
  const kata = e.target.value.trim().toLowerCase();
  let ada = 0;
  document.querySelectorAll(".kartu").forEach(function (kartu) {
    const teks = (kartu.querySelector("h3").textContent + " " + kartu.querySelector("h3 + p").textContent).toLowerCase();
    kartu.hidden = !teks.includes(kata);
    if (!kartu.hidden) ada++;
  });
  document.getElementById("kosong").hidden = ada > 0;
});

// Simulasi pesanan: kosongkan keranjang lalu tampilkan pesan berhasil
document.getElementById("pesan").addEventListener("click", function () {
  keranjang = {};
  tampilkan();
  document.getElementById("sukses").hidden = false;
});

tampilkan();

// Menu, pencarian, form kontak, dan tombol musik
const menu = document.querySelector(".menu");
const tombolMenu = document.getElementById("buka-menu");
tombolMenu.addEventListener("click", function () {
  tombolMenu.setAttribute("aria-expanded", menu.classList.toggle("buka"));
});
document.addEventListener("click", function (e) {
  if (!menu.contains(e.target) || e.target.tagName === "A") {
    menu.classList.remove("buka");
    tombolMenu.setAttribute("aria-expanded", "false");
  }
});

const kotakCari = document.getElementById("kotak-cari");
document.getElementById("buka-cari").addEventListener("click", function () {
  kotakCari.hidden = !kotakCari.hidden;
  if (!kotakCari.hidden) document.getElementById("cari").focus();
});
document.getElementById("cari").addEventListener("input", function () {
  document.getElementById("koleksi").scrollIntoView();
});

document.getElementById("form-pesan").addEventListener("submit", function (e) {
  e.preventDefault();
  const f = new FormData(e.target);
  const teks = "Hi, I am " + f.get("nama") + "\nEmail: " + f.get("email") + "\nPhone: " + f.get("hp");
  window.open("https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(teks), "_blank", "noopener");
});

const tombolMusik = document.getElementById("musik");
tombolMusik.addEventListener("click", function () {
  lobiAktif = !lobiAktif;
  if (lobiAktif) putarLobi();
  else lobi.pause();
});
setInterval(() => tombolMusik.classList.toggle("main", !lobi.paused), 300);
