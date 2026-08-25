const radioPlayer = document.getElementById("radioPlayer");
const playButton = document.getElementById("playButton");
const stopButton = document.getElementById("stopButton");
const volumeSlider = document.getElementById("volumeSlider");
const playerMessage = document.getElementById("playerMessage");

radioPlayer.volume = volumeSlider.value;

playButton.addEventListener("click", async () => {
  try {
    if (radioPlayer.paused) {
      playerMessage.textContent = "Connecting to MPT8790 RADIO...";
      await radioPlayer.play();
      playButton.textContent = "❚❚";
      playerMessage.textContent = "🔴 You are listening live to MPT8790 RADIO";
    } else {
      radioPlayer.pause();
      playButton.textContent = "▶";
      playerMessage.textContent = "Radio paused";
    }
  } catch (error) {
    playerMessage.textContent = "Unable to play the stream here. Use the link below.";
    playButton.textContent = "▶";
  }
});

stopButton.addEventListener("click", () => {
  radioPlayer.pause();
  radioPlayer.currentTime = 0;
  playButton.textContent = "▶";
  playerMessage.textContent = "Radio stopped";
});

volumeSlider.addEventListener("input", () => {
  radioPlayer.volume = volumeSlider.value;
});

radioPlayer.addEventListener("waiting", () => {
  playerMessage.textContent = "Buffering live radio...";
});

radioPlayer.addEventListener("error", () => {
  playerMessage.textContent = "Stream could not be played directly. Open the radio player below.";
});

document.getElementById("year").textContent = new Date().getFullYear();
