// Registrar Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(() => console.log("✅ Service Worker registrado"))
    .catch(err => console.error("❌ Error al registrar SW:", err));
}
// script.js simplificado para móvil
// … (toda la lógica de PDF.js, IndexedDB, tachado, comentarios igual que antes) …

// NUEVO: Menú hamburguesa
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
menuBtn.addEventListener('click', () => {
  sidebar.classList.toggle('hidden');
});

// NUEVO: MediaSession API (mantener audio en background con controles SO)
function setupMediaSession(){
  if ('mediaSession' in navigator){
    navigator.mediaSession.metadata = new MediaMetadata({
      title: 'Lectura PDF',
      artist: 'ReaderVoice',
      album: 'Dios Habla Hoy®'
    });
    navigator.mediaSession.setActionHandler('play', ()=> playFromProgress());
    navigator.mediaSession.setActionHandler('pause', ()=> speechSynthesis.pause());
    navigator.mediaSession.setActionHandler('stop', ()=> speechSynthesis.cancel());
  }
}
setupMediaSession();

// función usada por MediaSession
function playFromProgress(){
  if (!currentPdfId) return;
  playing = true;
  speakFrom(currentSentenceIdx);
}

// Al hacer playBtn también actualizamos MediaSession
playBtn.addEventListener('click', ()=>{
  setupMediaSession();
  // sigue igual que antes…
});
