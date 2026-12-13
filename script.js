// Animasi masuk saat bagian terlihat
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Progress bar halaman
const progress = document.getElementById('progress');
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Navigasi mobile
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Ganti detail sesuai titik yang dipilih. Edit nama dan deskripsi di sini.
const points = [
  { title: 'Titik pengamatan pertama', subtitle: 'Tambahkan nama lokasi', description: 'Isi bagian ini dengan deskripsi singkat hasil observasi: fungsi tempat, aktivitas yang terlihat, kondisi fisik, atau cerita yang telah diverifikasi.' },
  { title: 'Titik pengamatan kedua', subtitle: 'Tambahkan nama lokasi', description: 'Tuliskan catatan pengamatan titik kedua. Sertakan waktu, kondisi lokasi, dan sumber informasi jika ada.' },
  { title: 'Titik pengamatan ketiga', subtitle: 'Tambahkan nama lokasi', description: 'Tuliskan catatan pengamatan titik ketiga. Hindari menyebut cerita sejarah yang belum memiliki sumber.' },
  { title: 'Titik pengamatan keempat', subtitle: 'Tambahkan nama lokasi', description: 'Tuliskan catatan pengamatan titik keempat, termasuk aktivitas atau perubahan ruang yang terlihat.' },
  { title: 'Titik pengamatan kelima', subtitle: 'Tambahkan nama lokasi', description: 'Tuliskan catatan pengamatan titik kelima dan kaitannya dengan karakter Jalan Dempo.' }
];
const detail = document.getElementById('pointDetail');
document.querySelectorAll('.point').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.point').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const item = points[Number(button.dataset.point)];
    detail.innerHTML = `<span class="eyebrow">CATATAN TITIK ${String(Number(button.dataset.point) + 1).padStart(2, '0')}</span><p>${item.description}</p>`;
  });
});

// Jika file foto sudah diletakkan di assets/images sesuai nama pada placeholder,
// gambar akan otomatis tampil menggantikan kotak petunjuk.
document.querySelectorAll('[data-photo]').forEach(slot => {
  const src = slot.dataset.photo;
  const img = new Image();
  img.onload = () => {
    const image = document.createElement('img');
    image.src = src;
    image.alt = 'Dokumentasi Jalan Dempo';
    slot.appendChild(image);
    slot.querySelectorAll('span, small').forEach(el => el.style.display = 'none');
  };
  img.src = src;
});
