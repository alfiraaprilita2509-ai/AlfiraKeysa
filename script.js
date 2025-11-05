// ========== Fungsi utama untuk berpindah halaman ==========
function showPage(pageId) {
  // Ambil semua section dengan class "page" dan semua link di navbar
  const pages = document.querySelectorAll(".page");
  const links = document.querySelectorAll("nav a");

  // Hilangkan class "active" dari semua halaman dan link
  pages.forEach(page => page.classList.remove("active"));
  links.forEach(link => link.classList.remove("active"));

  // Tambahkan class "active" pada halaman dan link yang diklik
  document.getElementById(pageId).classList.add("active");
  const activeLink = document.querySelector(`nav a[onclick="showPage('${pageId}')"]`);
  if (activeLink) activeLink.classList.add("active");

  // === Tampilkan tombol CERTIFICATE hanya di halaman SKILL ===
  const certBtn = document.querySelector(".certificate-btn");
  if (certBtn) {
    if (pageId === "skill") {
      certBtn.style.display = "inline-block";
    } else {
      certBtn.style.display = "none";
    }
  }

  // === SEMBUNYIKAN FOTO FIXED hanya di halaman CERTIFICATE ===
  const photoFixed = document.querySelector(".photo-fixed");
  if (photoFixed) {
    if (pageId === "certificate") {
      photoFixed.style.display = "none";
    } else {
      photoFixed.style.display = "block";
    }
  }
}

// ========== Jalankan saat halaman pertama kali dimuat ==========
document.addEventListener("DOMContentLoaded", () => {
  // Pastikan halaman HOME aktif di awal
  showPage("home");

  // ====== Tombol Certificate ======
  const certBtn = document.querySelector(".certificate-btn");
  if (certBtn) {
    certBtn.addEventListener("click", function (e) {
      e.preventDefault();
      // Arahkan ke halaman CERTIFICATE
      showPage("certificate");
    });
  }
});



