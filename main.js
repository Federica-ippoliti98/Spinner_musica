const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const musica = document.getElementById('musica');
const carouselExample = document.getElementById('carouselExample');
const spinner = document.getElementById('spinner');
const playText = document.getElementById('playText');
const songSelect = document.getElementById('songSelect');
const bottoniImg = document.getElementById('bottoniImg');

stopBtn.disabled = true;


// PLAY
startBtn.addEventListener("click", () => {

    // controllo se l'utente ha scelto una canzone
    if(songSelect.value === ""){

        alert("Scegli una canzone!");

        return;
    }

    spinner.classList.remove("d-none");

    bottoniImg.classList.add("d-none");

    startBtn.disabled = true;

    stopBtn.disabled = false;

    // cambio testo
    playText.textContent = "Playing";

    setTimeout(() => {

        

        spinner.classList.add("d-none");

        // rotazione
        carouselExample.classList.add("rotate");

        // cambio src audio
        musica.src = songSelect.value;

        // play musica
        musica.play();

    }, 1000);

});


// STOP
stopBtn.addEventListener("click", () => {

    bottoniImg.classList.remove("d-none");

    spinner.classList.add("d-none");

    musica.pause();

    musica.currentTime = 0;

    startBtn.disabled = false;

    stopBtn.disabled = true;

    // testo torna Play
    playText.textContent = "Play";

    // stop rotazione
    carouselExample.classList.remove("rotate");

});