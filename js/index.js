(function () {
  var audio = document.getElementById("audio");
  var buttons = document.querySelectorAll(".sound[data-sound]");
  var status = document.getElementById("status");
  var statusText = document.getElementById("statusText");
  var nowPlaying = document.getElementById("nowPlaying");
  var restartBtn = document.getElementById("restartBtn");
  var stopBtn = document.getElementById("stopBtn");
  var current = null; // the button whose clip is loaded

  function render() {
    var playing = !audio.paused && !audio.ended;
    if (playing && !current) current = document.querySelector('.sound[data-sound="j"]');
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", b === current && playing ? "true" : "false");
    });
    status.classList.toggle("cv-status--positive", playing);
    status.classList.toggle("cv-status--neutral", !playing);
    statusText.textContent = playing ? "正在播放" : audio.ended ? "播放完毕" : current ? "已停止" : "未在播放";
    nowPlaying.textContent = current ? current.textContent : "";
    restartBtn.disabled = !current;
    stopBtn.disabled = !playing;
  }

  function play() {
    var p = audio.play();
    if (p && p.catch) p.catch(function () { render(); });
  }

  buttons.forEach(function (btn) {
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", function () {
      current = btn;
      audio.src = "res/" + btn.getAttribute("data-sound") + ".mp3";
      play();
      render();
    });
  });

  restartBtn.addEventListener("click", function () {
    audio.currentTime = 0;
    play();
  });

  stopBtn.addEventListener("click", function () {
    audio.pause();
  });

  ["play", "playing", "pause", "ended", "emptied"].forEach(function (e) {
    audio.addEventListener(e, render);
  });

  // Greet with "鸡" on load, as the original did; browsers may block autoplay until the first tap.
  play();
  render();
})();
