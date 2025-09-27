document.addEventListener('DOMContentLoaded', () => {
    // 1. Ambil elemen-elemen DOM
    const durationSelect = document.getElementById('duration');
    const display = document.getElementById('display');
    const startStopBtn = document.getElementById('startStopBtn');
    const eggImage = document.getElementById('eggImage');
    const completionMessage = document.getElementById('completionMessage');

    // Ambil jalur gambar yang sudah matang dari atribut data
    const cookedEggSrc = eggImage.getAttribute('data-done-src');
    const rawEggSrc = eggImage.src; // Ambil jalur gambar awal
    
    // --- JavaScript BARU UNTUK SUARA ---
    const alarmSound = new Audio('bell.mp3'); // Pastikan Anda memiliki file bell.mp3 di folder yang sama
    alarmSound.loop = true; // Agar berdering terus sampai dihentikan
    // --- AKHIR JavaScript BARU ---
    let timerInterval;
    let timeLeft;
    let isRunning = false;

    // 2. Fungsi untuk format waktu (detik ke MM:SS)
    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        const formattedMinutes = String(minutes).padStart(2, '0');
        const formattedSeconds = String(remainingSeconds).padStart(2, '0');
        return `${formattedMinutes}:${formattedSeconds}`;
    }

    // 3. Fungsi untuk inisialisasi atau mengatur ulang tampilan
    function initializeTimer() {
        // Hentikan suara jika sedang berdering
        alarmSound.pause();
        alarmSound.currentTime = 0; // Reset ke awal

        // Hapus animasi jika ada
        eggImage.classList.remove('egg-cooked-animation');

        // Ambil nilai detik dari pilihan durasi
        timeLeft = parseInt(durationSelect.value);
        display.textContent = formatTime(timeLeft);
        completionMessage.classList.add('hidden');
        eggImage.src = rawEggSrc; // Pastikan gambar kembali ke telur mentah
        startStopBtn.textContent = 'Mulai';
        isRunning = false;
    }

       initializeTimer()
// ... (Kode lain di bawah)
    // 4. Fungsi yang berjalan setiap detik
    function countdown() {
        if (timeLeft <= 0) {
            // Waktu Habis!
            clearInterval(timerInterval);
            isRunning = false;
            startStopBtn.textContent = 'Mulai Ulang';
            display.textContent = "SELESAI!!";
            
            // Logika PENGGANTIAN GAMBAR
            eggImage.src = cookedEggSrc; // Mengubah ke telur_matang.jpg
            
            // --- JavaScript BARU UNTUK ANIMASI DAN SUARA ---
            eggImage.classList.add('egg-cooked-animation'); // Tambahkan kelas animasi
            alarmSound.play(); // Putar suara alarm
            // --- AKHIR JavaScript BARU ---

            // Tampilkan pesan
    
            
            return;
        }

        timeLeft--;
        display.textContent = formatTime(timeLeft);
    }

startStopBtn.addEventListener('click', () => {
    if (isRunning) {
        // ===================================
        // LOGIKA TOMBOL BERHENTI (PAUSE/JEDA)
        // ===================================
        
        clearInterval(timerInterval); // Hentikan hitungan mundur
        isRunning = false;
        
        // Ubah teks tombol menjadi 'Lanjutkan'
        startStopBtn.textContent = 'Lanjutkan'; 
        
        // Catatan: Jika Anda ingin tombol ini berfungsi sebagai RESET/STOP
        // total (bukan PAUSE), Anda juga perlu memanggil initializeTimer() di sini.
        // Namun, berdasarkan konteks, ini adalah fungsi PAUSE.

    } else {
        // ========================================
        // LOGIKA TOMBOL MULAI/LANJUTKAN (START/RESUME)
        // ========================================
        
        // --- KODE PERBAIKAN UNTUK AUTOPLAY (sudah ada) ---
        // Coba putar dan hentikan alarm untuk mendapatkan izin dari browser
        try {
            alarmSound.play().then(() => {
                alarmSound.pause();
                alarmSound.currentTime = 0;
            }).catch(e => {
                // console.log("Autoplay diblokir, menunggu interaksi user yang lebih banyak.");
            });
        } catch (e) {
             // Penanganan jika terjadi error sinkronus (jarang)
        }
        // -----------------------------------------------

        if (display.textContent === "SELESAI!!" || startStopBtn.textContent === 'Mulai Ulang') {
            // Atur ulang jika timer sudah selesai
            initializeTimer();
        }
        
        // Mulai hitungan mundur
        timerInterval = setInterval(countdown, 1000);
        
        // Ubah teks tombol menjadi 'Berhenti'
        startStopBtn.textContent = 'Berhenti'; 
        
        completionMessage.classList.add('hidden');
        isRunning = true;
    }
});
    // 6. Listener saat pilihan durasi diubah
    durationSelect.addEventListener('change', () => {
        if (!isRunning) {
            initializeTimer();
        }
    });
});