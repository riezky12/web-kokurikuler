document.addEventListener('DOMContentLoaded', function() {
    // 1. Ambil elemen-elemen dari HTML
    const form = document.querySelector('form');
    const inputNama = document.getElementById('nama');
    const textareaPesan = document.getElementById('pesan');
    const mainHeading = document.querySelector('h1'); // Heading utama di header

    // ----------------------------------------------------
    // FITUR 1: Validasi Formulir (Form Submission Handling)
    // ----------------------------------------------------

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Mencegah form dikirimkan secara default

            // Cek apakah kolom nama kosong
            if (inputNama.value.trim() === '') {
                alert('Nama Anda wajib diisi!');
                inputNama.focus();
                // Memberikan efek visual error pada input
                inputNama.style.border = '2px solid red';
                return;
            } else {
                 inputNama.style.border = '1px solid var(--gold-accent)'; // Kembalikan ke border normal (dari CSS)
            }

            // Cek apakah kolom pesan kosong
            if (textareaPesan.value.trim() === '') {
                alert('Pesan tidak boleh kosong!');
                textareaPesan.focus();
                // Memberikan efek visual error pada textarea
                textareaPesan.style.border = '2px solid red';
                return;
            } else {
                 textareaPesan.style.border = '1px solid var(--gold-accent)'; // Kembalikan ke border normal (dari CSS)
            }

            // Jika semua valid, tampilkan pesan sukses
            alert('Terima kasih, data berhasil dikirim! (Data yang dikirim: ' + inputNama.value + ')');
            
            // Reset formulir setelah sukses
            form.reset();
        });
    }

    // ----------------------------------------------------
    // FITUR 2: Efek "Glow" Dinamis (Sesuai Tema Emas)
    // ----------------------------------------------------

    if (mainHeading) {
        // Ambil warna emas dari variabel CSS
        const goldGlow = getComputedStyle(document.documentElement).getPropertyValue('--gold-primary').trim();
        
        // Tambahkan efek bayangan emas saat halaman dimuat
        mainHeading.style.transition = 'text-shadow 1s ease-in-out';
        mainHeading.style.textShadow = `0 0 15px ${goldGlow}, 0 0 5px ${goldGlow}`;

        // Hapus efek glow setelah 3 detik untuk memberikan kesan elegan
        setTimeout(() => {
            mainHeading.style.textShadow = 'none';
        }, 3000);
    }

    // ----------------------------------------------------
    // FITUR 3: Peningkatan Interaksi Daftar (Efek Emas)
    // ----------------------------------------------------
    const hoverItems = document.querySelectorAll('.hover-item');
    hoverItems.forEach(item => {
        item.addEventListener('mouseover', () => {
            // Tambahkan box-shadow saat hover
            item.style.boxShadow = `0 0 8px var(--gold-primary)`;
        });
        item.addEventListener('mouseout', () => {
            // Hapus box-shadow saat tidak hover
            item.style.boxShadow = 'none';
        });
    });
});