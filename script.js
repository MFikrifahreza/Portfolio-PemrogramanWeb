/* =====================================================
   PORTOFOLIO - JAVASCRIPT
   Daftar isi:
   1. Tutup menu mobile saat link diklik
   2. Tandai menu aktif saat scroll
   3. Animasi muncul saat scroll
   4. Tombol kembali ke atas
   5. Validasi form kontak
   6. Tahun otomatis di footer
   ===================================================== */


/* 1. TUTUP MENU MOBILE SAAT LINK DIKLIK ---------------------- */
const menuNavbar = document.getElementById("menuNavbar");
const linkMenu = document.querySelectorAll(".navbar .nav-link");

linkMenu.forEach(function (link) {
  link.addEventListener("click", function () {
    if (menuNavbar.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menuNavbar).hide();
    }
  });
});


/* 2. TANDAI MENU AKTIF SAAT SCROLL --------------------------- */
const semuaSection = document.querySelectorAll("main section");

const pengamatSection = new IntersectionObserver(
  function (daftar) {
    daftar.forEach(function (item) {
      if (item.isIntersecting) {
        linkMenu.forEach(function (link) {
          const cocok = link.getAttribute("href") === "#" + item.target.id;
          link.classList.toggle("active", cocok);
        });
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" } // aktif saat section ada di tengah layar
);

semuaSection.forEach(function (section) {
  pengamatSection.observe(section);
});


/* 3. ANIMASI MUNCUL SAAT SCROLL ------------------------------ */
const elemenReveal = document.querySelectorAll(".reveal");

const pengamatReveal = new IntersectionObserver(
  function (daftar) {
    daftar.forEach(function (item) {
      if (item.isIntersecting) {
        item.target.classList.add("tampil");
        pengamatReveal.unobserve(item.target); // cukup sekali
      }
    });
  },
  { threshold: 0.12 }
);

elemenReveal.forEach(function (elemen) {
  pengamatReveal.observe(elemen);
});


/* 4. TOMBOL KEMBALI KE ATAS ---------------------------------- */
const tombolTop = document.getElementById("btnTop");

window.addEventListener("scroll", function () {
  tombolTop.classList.toggle("tampil", window.scrollY > 400);
});

tombolTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


/* 5. VALIDASI FORM KONTAK ------------------------------------ */
const formKontak = document.getElementById("formKontak");
const statusForm = document.getElementById("statusForm");

function tampilkanStatus(pesan, jenis) {
  statusForm.textContent = pesan;
  statusForm.className = "form-status " + jenis;
}

formKontak.addEventListener("submit", function (event) {
  event.preventDefault(); // cegah halaman reload

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const pesan = document.getElementById("pesan").value.trim();
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (nama === "" || email === "" || pesan === "") {
    tampilkanStatus("Semua kolom wajib diisi.", "error");
    return;
  }

  if (!polaEmail.test(email)) {
    tampilkanStatus("Format email belum benar.", "error");
    return;
  }

  // Catatan: form ini hanya tampilan (belum mengirim ke server)
  tampilkanStatus("Terima kasih, " + nama + "! Pesanmu sudah diterima.", "sukses");
  formKontak.reset();
});


/* 6. TAHUN OTOMATIS DI FOOTER -------------------------------- */
document.getElementById("tahun").textContent = new Date().getFullYear();
