    const envelope = document.getElementById("openButton");
    const openingPage = document.querySelector(".opening");

    const letterPage = document.getElementById("letterPage");
    const nextButton = document.getElementById("nextSection");
    const bottlePage = document.getElementById("bottlePage");

    const nextBottle = document.getElementById("nextBottle");
    const nextPage = document.getElementById("nextPage");

    const backLetter = document.getElementById("backLetter");

    const backBottle = document.getElementById("backBottle");

    const videoSection = document.getElementById("videoSection");
    const goToVideo = document.getElementById("goToVideo");
    const backVideo = document.getElementById("backVideo");
    const finalVideo = document.getElementById("finalVideo");

    // MENYIMPAN HALAMAN TERAKHIR
function savePage(page) {
    localStorage.setItem("lastPage", page);
}

// SETIAP REFRESH KEMBALI KE HALAMAN AWAL
localStorage.removeItem("lastPage");

    // HALAMAN 1: AMPLOP KE SURAT
    if (envelope && letterPage) {
        envelope.addEventListener("click", function () {
            savePage("letter");

            // MULAI BACKGROUND INSTRUMENTAL
            backgroundMusic.dataset.started = "true";
            backgroundMusic.volume = 0.35;
            backgroundMusic.play().catch(error => {
                console.log("Background music gagal diputar:", error);
            });

            envelope.classList.add("open");

            setTimeout(function () {
                openingPage.classList.add("hide");
                letterPage.classList.add("show");
            }, 700);
        });
    }

    // HALAMAN 2: SURAT KE BOTOL
    if (nextButton && letterPage && bottlePage) {
        nextButton.addEventListener("click", function () {
             savePage("bottle");
            letterPage.classList.remove("show");

            setTimeout(function () {
                bottlePage.classList.add("show");
            }, 500);
        });
    }

    // HALAMAN 3: BOTOL KE SECTION 4
    if (nextBottle && nextPage && bottlePage) {
        nextBottle.addEventListener("click", function () {
            savePage("next");
            bottlePage.classList.remove("show");

            setTimeout(function () {
                nextPage.classList.add("show");

                // Menampilkan peta
                initMemoryMap();

                // Menyesuaikan ukuran peta
                setTimeout(function () {
                    if (memoryMap) {
                        memoryMap.invalidateSize();
                    }
                }, 300);

            }, 500);
        });
    }

    // KEMBALI DARI BOTOL KE SURAT
    if (backLetter && bottlePage && letterPage) {
        backLetter.addEventListener("click", function () {
            savePage("letter");
            bottlePage.classList.remove("show");

            setTimeout(function () {
                letterPage.classList.add("show");
            }, 500);
        });
    }

    // SECTION 3: BOTTLE WISHES

    const bottle = document.getElementById("bottle");
    const enableMotion = document.getElementById("enableMotion");
    const bottleHint = document.getElementById("bottleHint");
    const noteContainer = document.getElementById("noteContainer");

    // Daftar pesan
    const notes = [
        "Semoga sesibuk apa pun kita nanti, kita tetap punya waktu buat satu sama lain dan nggak lupa kalo kita punya hubungan yang perlu dijaga.",
        "Semoga kita bisa semakin memahami satu sama lain, termasuk hal-hal kecil yang kadang susah buat diungkapin.",
        "Semoga semua jarak dan waktu yang sekarang harus kita lewatin bisa segera tergantikan sama banyak waktu yang bisa kita habiskan berdua.",
        "Aku berharap kita berdua selalu dikasih umur panjang, kesehatan, dan keselamatan di mana pun kita berada. Semoga Tuhan selalu melindungi kita, menjaga langkah kita, dan menjauhkan kita dari hal-hal buruk. Semoga kita masih punya banyak waktu buat tumbuh bersama dan menikmati lebih banyak hal dalam hidup ini.",
        "Aku berharap kita nggak pernah pelit buat nunjukin rasa sayang, baik lewat kata-kata, perhatian, maupun tindakan kecil sehari-hari.",
        "Kalau ada masalah, semoga kita nggak saling diam terlalu lama, nggak saling menyakiti, dan selalu mau mencari jalan keluarnya bareng-bareng.",
        "Semoga apa pun yang sedang kita perjuangkan, kita bisa terus saling menyemangati, bangga satu sama lain, dan ikut bahagia atas pencapaian masing-masing.",
        "Aku berharap hal-hal yang sering kita omongin dan rencanain bareng nggak cuma jadi wacana. Semoga satu per satu bisa kita wujudin dan kita nikmatin hasilnya sama-sama.",
        "Dari sekian banyak hal yang aku harapkan, aku cuma pengen kita tetap memilih satu sama lain. Semoga masih ada banyak anniversary, ulang tahun, dan momen-momen lainnya yang bisa kita rayain bersama.",
        "Semoga semakin lama kita bersama, semakin besar juga rasa sayang kita. Bukan cuma di awal hubungan, tapi juga di hari-hari biasa, bahkan saat keadaan lagi nggak mudah. Aku mau kita tetap punya alasan buat saling jatuh cinta setiap harinya."
    ];

    let noteIndex = 0;

    // ANIMASI SHAKE BOTOL
    function shakeBottle() {
    bottle.classList.remove("shaking");

    void bottle.offsetWidth;

    bottle.classList.add("shaking");

    setTimeout(function () {
        bottle.classList.remove("shaking");
    }, 600);
}

    const notePopup = document.getElementById("notePopup");
    const noteText = document.getElementById("noteText");
    const noteNumber = document.getElementById("noteNumber");
    const closeNote = document.getElementById("closeNote");

    function showNote() {
        if (noteIndex >= notes.length) {
            noteIndex = 0;
        }

        shakeBottle();

        noteText.textContent = notes[noteIndex];
        noteNumber.textContent = `${noteIndex + 1} / ${notes.length}`;

        notePopup.classList.add("active");

        noteIndex++;

        bottleHint.textContent = "Shake your phone ♡";
    }

    function hideNote() {
        const paper = notePopup.querySelector(".note-paper");

        paper.style.animation = "paperClose 0.25s ease forwards";

        setTimeout(function () {
            notePopup.classList.remove("active");
            paper.style.animation = "";
        }, 230);
    }

    closeNote.addEventListener("click", hideNote);

    notePopup.addEventListener("click", function (event) {
        if (event.target === notePopup) {
            hideNote();
        }
    });

    // Klik botol untuk tes di laptop
    if (bottle) {
        bottle.addEventListener("click", showNote);
    }

    // Sensor gerak untuk HP
    let motionActivated = false;
let lastShake = 0;

if (enableMotion) {
    enableMotion.addEventListener("click", async function () {

        if (motionActivated) return;

        if (
            typeof DeviceMotionEvent !== "undefined" &&
            typeof DeviceMotionEvent.requestPermission === "function"
        ) {
            const permission = await DeviceMotionEvent.requestPermission();

            if (permission !== "granted") {
                bottleHint.textContent = "Sensor belum diizinkan.";
                return;
            }
        }

        motionActivated = true;

        enableMotion.textContent = "✓ Motion Sensor Active";
        enableMotion.disabled = true;

        bottleHint.textContent = "Sensor aktif! Shake your phone ♡";

        window.addEventListener("devicemotion", function (event) {
            const acc = event.accelerationIncludingGravity;

            if (!acc) return;

            const movement =
                Math.abs(acc.x || 0) +
                Math.abs(acc.y || 0) +
                Math.abs(acc.z || 0);

            const now = Date.now();

            if (movement > 25 && now - lastShake > 1200) {
                showNote();
                lastShake = now;
            }
        });
    });
}

// KEMBALI DARI SECTION 4 KE BOTOL
if (backBottle && nextPage && bottlePage) {
    backBottle.addEventListener("click", function () {
        stopAllMusic(); // Matikan semua lagu

        savePage("bottle");
        nextPage.classList.remove("show");

        setTimeout(function () {
            bottlePage.classList.add("show");
        }, 500);
    });
}

// VARIABEL PETA
let memoryMap = null;

// MEMBUAT PETA
function initMemoryMap() {
    const mapElement = document.getElementById("memoryMap");

    if (!mapElement || memoryMap || typeof L === "undefined") return;

    memoryMap = L.map("memoryMap");

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap"
    }).addTo(memoryMap);

    const places = [
        {
            name: "Bandung",
            coords: [-6.9175, 107.6191],
            photo: "images/bandung.jpeg"
        },
        {
            name: "Jakarta Timur",
            coords: [-6.1769, 106.8264],
            photo: "images/jaktim.jpeg"
        },
        {
            name: "Jakarta Selatan",
            coords: [-6.2615, 106.8106],
            photo: "images/jaksel.jpeg"
        },
        {
            name: "Bekasi",
            coords: [-6.2349, 106.9896],
            photo: "images/bekasi.jpeg"
        },
        {
            name: "Tangerang Kota",
            coords: [-6.1783, 106.6319],
            photo: "images/tanggerang.jpeg"
        }
    ];

    const allPoints = places.map(function(place) {
        return place.coords;
    });

    memoryMap.fitBounds(allPoints, {
        padding: [30, 30]
    });

    places.forEach(function(place) {

        const photoIcon = L.divIcon({
            className: "photo-marker",
            html: `
                <div class="custom-map-marker">
                    <img src="${place.photo}" alt="${place.name}">
                </div>
            `,
            iconSize: [38, 38],
            iconAnchor: [19, 19],
            popupAnchor: [0, -29]
        });

        L.marker(place.coords, {
            icon: photoIcon
        })
        .addTo(memoryMap)
        .bindPopup(`<b>${place.name}</b>`);
    });
}

const audioPlayer = document.getElementById("audioPlayer");
const playButton = document.getElementById("playSong");

if (audioPlayer && playButton) {

    audioPlayer.addEventListener("loadedmetadata", function () {
        audioPlayer.currentTime = 6;
    });

    playButton.addEventListener("click", function () {

        if (audioPlayer.paused) {
            audioPlayer.currentTime = 6;

            audioPlayer.play();

            playButton.innerHTML = "Ⅱ Pause";
        } else {
            audioPlayer.pause();

            playButton.innerHTML = "▶ Play";
        }

    });

    audioPlayer.addEventListener("ended", function () {
        playButton.innerHTML = "▶ Play";
    });
}

const audioPlayer2 = document.getElementById("audioPlayer2");
const playButton2 = document.getElementById("playSong2");

if (audioPlayer2 && playButton2) {

    playButton2.addEventListener("click", function () {

        if (audioPlayer2.paused) {

            if (audioPlayer2.currentTime < 82 || audioPlayer2.ended) {
                audioPlayer2.currentTime = 82;
            }

            audioPlayer2.play();
            playButton2.innerHTML = "Ⅱ Pause";

        } else {

            audioPlayer2.pause();
            playButton2.innerHTML = "▶ Play";

        }
    });

    audioPlayer2.addEventListener("ended", function () {
        playButton2.innerHTML = "▶ Play";
    });

    audioPlayer2.addEventListener("pause", function () {
        playButton2.innerHTML = "▶ Play";
    });

    audioPlayer2.addEventListener("play", function () {
        playButton2.innerHTML = "Ⅱ Pause";
    });
}

const allAudioPlayers = document.querySelectorAll("audio");

allAudioPlayers.forEach(function (audio) {
    audio.addEventListener("play", function () {

        allAudioPlayers.forEach(function (otherAudio) {
            if (otherAudio !== audio) {
                otherAudio.pause();
            }
        });

    });
});

const audioPlayer3 = document.getElementById("audioPlayer3");
const playButton3 = document.getElementById("playSong3");

if (audioPlayer3 && playButton3) {

    playButton3.addEventListener("click", function () {

        if (audioPlayer3.paused) {

            if (audioPlayer3.currentTime < 44 || audioPlayer3.ended) {
                audioPlayer3.currentTime = 44;
            }

            audioPlayer3.play();
            playButton3.innerHTML = "Ⅱ Pause";

        } else {

            audioPlayer3.pause();
            playButton3.innerHTML = "▶ Play";

        }
    });

    audioPlayer3.addEventListener("play", function () {
        playButton3.innerHTML = "Ⅱ Pause";
    });

    audioPlayer3.addEventListener("pause", function () {
        playButton3.innerHTML = "▶ Play";
    });

    audioPlayer3.addEventListener("ended", function () {
        playButton3.innerHTML = "▶ Play";
    });
}

function stopAllMusic() {
    const allAudioPlayers = document.querySelectorAll("audio");

    allAudioPlayers.forEach(function(audio) {
        audio.pause();
        audio.currentTime = 0;
    });

    // Reset semua tombol Play
    document.querySelectorAll(".play-song").forEach(function(button) {
        button.innerHTML = "▶ Play";
    });
}

// SECTION 4 KE SECTION 5
if (goToVideo && nextPage && videoSection && finalVideo) {
    goToVideo.addEventListener("click", function () {
        savePage("video");
        stopAllMusic();

        nextPage.classList.remove("show");

        setTimeout(function () {
            videoSection.classList.add("show");

            finalVideo.currentTime = 0;
            finalVideo.muted = false;
            finalVideo.volume = 1;

            finalVideo.play().catch(function (error) {
                console.log("Autoplay dengan suara diblokir:", error);
            });

        }, 500);
    });
}

// KEMBALI KE SECTION 4
if (backVideo && videoSection && nextPage) {
    backVideo.addEventListener("click", function () {
        finalVideo.pause();
        finalVideo.currentTime = 0;

        savePage("next");
        videoSection.classList.remove("show");

        setTimeout(function () {
            nextPage.classList.add("show");
        }, 500);
    });
}

const backgroundMusic = document.getElementById("backgroundMusic");

const playlistAudios = [
    document.getElementById("audioPlayer"),
    document.getElementById("audioPlayer2"),
    document.getElementById("audioPlayer3")
];

const foregroundAudios = [
    ...playlistAudios,
    document.getElementById("finalVideo")
];

function syncBackgroundMusic() {
    const isOtherAudioPlaying = foregroundAudios.some(audio =>
        audio && !audio.paused && !audio.ended
    );

    if (isOtherAudioPlaying) {
        backgroundMusic.pause();
    } else if (backgroundMusic.dataset.started === "true") {
        backgroundMusic.play().catch(error => {
            console.log("Background music gagal diputar:", error);
        });
    }
}

// Pantau playlist dan video
foregroundAudios.forEach(audio => {
    if (!audio) return;

    audio.addEventListener("play", syncBackgroundMusic);

    audio.addEventListener("pause", () => {
        setTimeout(syncBackgroundMusic, 100);
    });

    audio.addEventListener("ended", () => {
        setTimeout(syncBackgroundMusic, 100);
    });
});