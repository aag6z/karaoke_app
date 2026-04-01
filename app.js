(async function initPlayer() {
    const songId = new URLSearchParams(window.location.search).get("song");
    if (!songId) {
        window.location.href = "index.html";
        return;
    }

    // Fetch lyrics
    let songData;
    try {
        const res = await fetch("songs/" + songId + "/lyrics.json");
        songData = await res.json();
    } catch (e) {
        document.getElementById("song-title").textContent = "Song not found";
        return;
    }

    // Set title, scale, and audio source
    document.getElementById("song-title").textContent = songData.title;
    document.title = songData.title;

    if (songData.scale) {
        document.getElementById("song-scale").textContent = "Scale: " + songData.scale;
    }

    const audio = document.getElementById("audio");
    audio.src = "songs/" + songId + "/audio.m4a";

    const lyricsContainer = document.getElementById("lyrics-container");
    const playBtn = document.getElementById("play-btn");
    const progressBar = document.getElementById("progress-bar");
    const progressFill = document.getElementById("progress-fill");
    const currentTimeEl = document.getElementById("current-time");
    const totalTimeEl = document.getElementById("total-time");

    // Build lyric elements
    songData.lines.forEach((text) => {
        const div = document.createElement("div");
        div.className = "lyric-line";
        div.textContent = text;
        lyricsContainer.appendChild(div);
    });

    // Playback control
    playBtn.addEventListener("click", () => {
        if (audio.paused) {
            audio.play();
        } else {
            audio.pause();
        }
    });

    audio.addEventListener("play", () => {
        playBtn.textContent = "⏸";
    });

    audio.addEventListener("pause", () => {
        playBtn.textContent = "▶";
    });

    // Progress bar seek
    progressBar.addEventListener("click", (e) => {
        if (!audio.duration) return;
        const rect = progressBar.getBoundingClientRect();
        const pct = (e.clientX - rect.left) / rect.width;
        audio.currentTime = pct * audio.duration;
    });

    // Time formatting
    function formatTime(sec) {
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return m + ":" + (s < 10 ? "0" : "") + s;
    }

    audio.addEventListener("loadedmetadata", () => {
        totalTimeEl.textContent = formatTime(audio.duration);
    });

    // Update progress bar only — lyrics are manually scrolled
    audio.addEventListener("timeupdate", () => {
        if (audio.duration) {
            progressFill.style.width = (audio.currentTime / audio.duration) * 100 + "%";
            currentTimeEl.textContent = formatTime(audio.currentTime);
        }
    });
})();
