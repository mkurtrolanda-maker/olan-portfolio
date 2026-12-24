const jumpscareAudio = document.querySelector("#jumpscare-audio");
const backgroundAudio = document.querySelector("#background-audio");
const jumpscareImage = document.querySelector("#jumpscare-image");
const gameoverMessage = document.querySelector("#gameover-message");
const whiteFlash = document.querySelector("#white-flash");
const retryButton = document.querySelector("#audio-retry");
const getUpButton = document.querySelector("#get-up-button");

function finishJumpscare() {
  jumpscareImage.hidden = true;
  gameoverMessage.hidden = false;
  whiteFlash.classList.remove("is-flashing");
  void whiteFlash.offsetWidth;
  whiteFlash.classList.add("is-flashing");
}

async function startSequence() {
  retryButton.hidden = true;
  try {
    const streamerModeEnabled = window.localStorage.getItem("olan-streamer-mode") === "enabled";
    const audioToStart = streamerModeEnabled
      ? [jumpscareAudio.play()]
      : [backgroundAudio.play(), jumpscareAudio.play()];
    await Promise.all(audioToStart);
    jumpscareImage.classList.add("is-shaking");
  } catch (error) {
    backgroundAudio.pause();
    jumpscareAudio.pause();
    retryButton.hidden = false;
    console.warn("Audio autoplay was blocked. Activate the page to start the jumpscare.", error);
  }
}

jumpscareAudio.addEventListener("ended", finishJumpscare, { once: true });
retryButton.addEventListener("click", startSequence);
getUpButton.addEventListener("click", () => {
  window.location.assign("./index.html");
});

startSequence();
