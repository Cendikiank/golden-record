// Memutar lagu saat kursor berada di atas foto vinyl
const pemutar = new Audio();

// Lagu lobby: pelan, berulang, berhenti sebentar saat lagu vinyl diputar
const lobi = new Audio();
lobi.src = "lagu/lobi.mp3";
lobi.loop = true;
let lobiAktif = false;
function putarLobi() { lobi.play().catch(function () {}); }

document.querySelectorAll(".putar").forEach(function (kotak) {
  const info = kotak.querySelector(".info");
  const awal = info.textContent;

  kotak.addEventListener("mouseenter", function () {
    lobi.pause();
    pemutar.src = kotak.dataset.lagu;
    pemutar.play()
      .then(function () { info.textContent = "♫ Now playing"; })
      .catch(function (e) {
        info.textContent = e.name === "NotAllowedError"
          ? "Click the page once first"
          : "Song not added yet";
      });
  });

  kotak.addEventListener("mouseleave", function () {
    pemutar.pause();
    info.textContent = awal;
    if (lobiAktif) putarLobi();
  });

  // untuk HP: ketuk foto
  kotak.addEventListener("click", function () {
    if (pemutar.paused) pemutar.play().catch(function () {});
  });
});

// Layar pembuka: satu klik ini mengizinkan browser memutar suara
const pembuka = document.createElement("div");
pembuka.className = "pembuka";
pembuka.innerHTML = "<h2>The Golden Record</h2><p>Turn your sound on, then hover over a record.</p><button class='tombol'>Enter the Shop</button>";
document.body.appendChild(pembuka);

pembuka.querySelector("button").addEventListener("click", function () {
  pemutar.src = document.querySelector(".putar").dataset.lagu;
  pemutar.muted = true;
  pemutar.play()
    .then(function () { pemutar.pause(); })
    .catch(function () {})
    .finally(function () { pemutar.muted = false; });
  lobiAktif = true;
  putarLobi();
  pembuka.remove();
});
