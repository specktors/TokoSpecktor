let jumlahKeranjang = 0;

const namaToko = "TokoSpecktor";

console.log(`selamat datang di ${namaToko}!`);
console.log(`jumlah item di keranjang: ${jumlahKeranjang}`);
const tombolKeranjang = document.querySelector("#tombol-keranjang");
const tombolHamburger = document.querySelector("#tombol-hamburger");
const menuMobile = document.querySelector("#menu-mobile");

const semuaTombolTambah = document.querySelectorAll(".btn-tambah-keranjang");

console.log(tombolKeranjang);

tombolKeranjang.addEventListener("click", function () {
    console.log("Tombol keranjang diklik!");
});

tombolKeranjang.addEventListener("click", () => {
    console.log("Tombol keranjang diklik (arrow function)!");
});

tombolHamburger.addEventListener("click", () => {
    menuMobile.classList.toggle("hidden");
});

const formProduk = document.querySelector("#form-produk");
const gridKatalog = document.querySelector("#grid-katalog");
const pesanError = document.querySelector("#pesan-error");

formProduk.addEventListener("submit", (event) => {
    event.preventDefault();

    const nama =document.querySelector("#input-nama").value.trim();
    const harga = document.querySelector("#input-harga").value;

    if (nama === "" || harga ==="" || Number(harga) <= 0) {
        pesanError.textContent = "Nama Produk dan harga (lebih dari 0) wajib di isi!";
        pesanError.classList.remove("hidden");
        return;
    }
    pesanError.classList.add("hidden");

    const kartuBaru = document.createElement("div");
    kartuBaru.className = "ng-white rounded-x1 shadow hover:shadow-lg transition p-4";
    kartuBaru.innerHTML = `
    <div class="w-full h-40 bg-gray-100 rounded-lg mb-3 flex items-center justify-center text-gray-400 text-sm">Belum ada Gambarnya Kocak</div>
    <h4 class="font-semibold text-gray-800">${nama}</h4>
    <P class="text-blue-700 font-bold -mt-1">Rp ${Number(harga).toLocaleString("od-ID")}</p>
    <button class="w-full mt- bg-blue-700 text-white py-2 rounded-lg text-sm btn-tambah-keranjang">Gas Tambah ke Keranjang</button>
    `;

    gridKatalog.appendChild(kartuBaru);
    formProduk.reset();
});

let totalKeranjang = 0;
const labelKeranjang = document.querySelector("#tombol-keranjang");

gridKatalog.addEventListener("click", (event) => {
    if (event.target.classList.contains ("btn-tambah-keranjang")) {
        totalKeranjang++;
        labelKeranjang.textContent = `Keranjang (${totalKeranjang})`;
    }
});