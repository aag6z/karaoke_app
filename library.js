(async function initLibrary() {
    const songList = document.getElementById("song-list");

    let songs;
    try {
        const res = await fetch("songs/manifest.json");
        songs = await res.json();
    } catch (e) {
        songList.innerHTML = '<p style="color:#ffd700;text-align:center;font-size:1.4rem;">Could not load songs.</p>';
        return;
    }

    songs.forEach((song) => {
        const card = document.createElement("a");
        card.className = "song-card";
        card.href = "player.html?song=" + encodeURIComponent(song.id);
        card.innerHTML =
            '<span class="song-title">' + song.title + "</span>" +
            '<span class="song-artist">' + (song.artist || "") + "</span>";
        songList.appendChild(card);
    });
})();
