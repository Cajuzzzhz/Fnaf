function playSound() {
  const audio = document.getElementById("sfx-tab");
  if (audio) {
    audio.currentTime = 0;
    audio
      .play()
      .catch((e) =>
        console.warn("Áudio bloqueado ou arquivo não encontrado:", e)
      );
  }
}

function enterSystem() {
  playSound();
  const loginScreen = document.getElementById("login-screen");
  const interface = document.getElementById("main-interface");

  loginScreen.style.opacity = "0";

  setTimeout(() => {
    loginScreen.style.display = "none";
    interface.style.display = "flex";

    scheduleNextGlitch();
  }, 500);
}

function toggleMenu() {
  if (window.innerWidth <= 768) {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("menu-overlay");

    sidebar.classList.toggle("open");
    overlay.classList.toggle("active");
  }
}

function showPage(pageId, btnElement) {
  playSound();

  const allPages = document.querySelectorAll(".page");
  allPages.forEach((page) => {
    page.classList.remove("active");
  });

  const allBtns = document.querySelectorAll("aside button");
  allBtns.forEach((btn) => {
    btn.classList.remove("active");
  });

  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add("active");
  }

  btnElement.classList.add("active");
}

function toggleVents(btn) {
  playSound();

  const ventOverlay = document.getElementById("vent-overlay");
  const statusSpan = btn.querySelector(".status");

  if (ventOverlay.classList.contains("visible")) {
    ventOverlay.classList.remove("visible");
    btn.classList.remove("active");
    statusSpan.innerText = "OFF";
  } else {
    ventOverlay.classList.add("visible");
    btn.classList.add("active");
    statusSpan.innerText = "ON";
  }
}

function triggerRandomGlitch() {
  const mapContainers = document.querySelectorAll(".map-view-area");
  const glitchDuration = Math.random() * 400 + 200;

  mapContainers.forEach((container) => {
    container.classList.add("glitch-active");
  });

  setTimeout(() => {
    mapContainers.forEach((container) => {
      container.classList.remove("glitch-active");
    });

    scheduleNextGlitch();
  }, glitchDuration);
}

function scheduleNextGlitch() {
  const randomInterval = Math.random() * 7000 + 2000;

  setTimeout(triggerRandomGlitch, randomInterval);
}
