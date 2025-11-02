path.addEventListener("click", (e) => {
    e.stopPropagation(); // evita conflito com outro clique

    const audioPagina = document.getElementById("audioPagina");
    if (audioPagina && !audioPagina.paused) {
        audioPagina.pause();
        audioPagina.currentTime = 0;
    }

    const audio = document.getElementById(nomeEstado);
    if (!audio) return;

    if (audioAtual === audio && !audio.paused) {
        audio.pause();
        audioAtual = null;
        return;
    }

    if (audioAtual && !audio.paused) {
        audioAtual.pause();
    }

    audio.currentTime = 0;
    audio.play();
    audioAtual = audio;
});

