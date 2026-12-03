
document.addEventListener("DOMContentLoaded", () => {
  const inputs = [...document.querySelectorAll("#codeInputs input")];
  const unlockButton = document.getElementById("unlockButton");
  const errorMessage = document.getElementById("gateError");

  if (!inputs.length || !unlockButton) return;

  inputs[0].focus();

  inputs.forEach((input, index) => {
    input.addEventListener("input", () => {
      input.value = input.value.replace(/\D/g, "").slice(0, 1);

      if (input.value && index < inputs.length - 1) {
        inputs[index + 1].focus();
      }

      errorMessage.textContent = "";
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "Backspace" && !input.value && index > 0) {
        inputs[index - 1].focus();
      }

      if (event.key === "Enter") {
        unlock();
      }
    });
  });

  function unlock() {
    const enteredCode = inputs.map(input => input.value).join("");

    if (enteredCode === "031226") {
      window.location.href = "home.html";
      return;
    }

    errorMessage.textContent = "Hmm, the code isn't quite right. Try again.";
    inputs.forEach(input => input.value = "");
    inputs[0].focus();
  }

  unlockButton.addEventListener("click", unlock);
});

// MEMORY GALLERY LIGHTBOX

document.addEventListener("DOMContentLoaded", () => {
  const cards = [...document.querySelectorAll(".memory-card")];
  const lightbox = document.getElementById("lightbox");

  if (!cards.length || !lightbox) return;

  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCount = document.getElementById("lightboxCount");

  const closeButton = document.getElementById("lightboxClose");
  const prevButton = document.getElementById("lightboxPrev");
  const nextButton = document.getElementById("lightboxNext");

  let currentIndex = 0;

  function showPhoto(index) {
    currentIndex = (index + cards.length) % cards.length;

    const card = cards[currentIndex];
    const image = card.querySelector("img");
    const caption = card.querySelector(".memory-caption");

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = caption.textContent;
    lightboxCount.textContent =
      `${String(currentIndex + 1).padStart(2, "0")} / ${cards.length}`;
  }

  function openLightbox(index) {
    showPhoto(index);
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  cards.forEach((card, index) => {
    card.addEventListener("click", () => openLightbox(index));
  });

  closeButton.addEventListener("click", closeLightbox);

  prevButton.addEventListener("click", () => {
    showPhoto(currentIndex - 1);
  });

  nextButton.addEventListener("click", () => {
    showPhoto(currentIndex + 1);
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showPhoto(currentIndex - 1);
    if (event.key === "ArrowRight") showPhoto(currentIndex + 1);
  });
});

/* =================================
   INTERACTIVE GIFT BOX
================================= */

document.addEventListener("DOMContentLoaded", () => {
  const giftBox = document.getElementById("giftBox");
  const openGiftButton = document.getElementById("openGiftButton");
  const giftInstruction = document.getElementById("giftInstruction");
  const surpriseMessage = document.getElementById("surpriseMessage");

  if (!giftBox || !openGiftButton || !surpriseMessage) return;

  let isOpened = false;

  openGiftButton.addEventListener("click", () => {
    if (isOpened) return;

    isOpened = true;

    giftBox.classList.add("open");
    giftInstruction.textContent = "A little something, just for you ♡";

    openGiftButton.style.opacity = "0";
    openGiftButton.style.pointerEvents = "none";

    setTimeout(() => {
      surpriseMessage.classList.add("visible");
      surpriseMessage.setAttribute("aria-hidden", "false");

      surpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

      openGiftButton.style.display = "none";
    }, 750);
  });
});

/* ==========================================
   CHAPTER 04 - LETTER INTERACTION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const envelope = document.getElementById("envelope");
  const openButton = document.getElementById("openLetterButton");
  const instruction = document.getElementById("envelopeInstruction");
  const letterAfter = document.getElementById("letterAfter");

  // Berhenti jika bukan halaman surat
  if (!envelope || !openButton || !instruction || !letterAfter) {
    return;
  }

  let isOpened = false;

  openButton.addEventListener("click", () => {

    // Mencegah tombol diklik berulang kali
    if (isOpened) return;

    isOpened = true;

    // Membuka amplop
    envelope.classList.add("open");

    // Mengubah tulisan petunjuk
    instruction.textContent =
      "A little message, written just for you ♡";

    // Menonaktifkan tombol
    openButton.disabled = true;
    openButton.style.opacity = "0";
    openButton.style.pointerEvents = "none";

    // Menghilangkan tombol setelah animasi
    setTimeout(() => {
      openButton.style.display = "none";
    }, 500);

    // Menampilkan ucapan penutup
    setTimeout(() => {

      letterAfter.classList.add("visible");

      letterAfter.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

    }, 1500);

  });

});

/* ==========================================
   CHAPTER 05 - WISH INTERACTION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const wishInput = document.getElementById("wishInput");
  const saveButton = document.getElementById("saveWishButton");
  const wishCounter = document.getElementById("wishCounter");
  const wishFeedback = document.getElementById("wishFeedback");
  const wishList = document.getElementById("wishList");
  const wishEmpty = document.getElementById("wishEmpty");

  // Hanya berjalan pada halaman wishes
  if (
    !wishInput ||
    !saveButton ||
    !wishCounter ||
    !wishList ||
    !wishEmpty
  ) {
    return;
  }

  const STORAGE_KEY = "mitaBirthdayWishes";

  // Mengambil data yang pernah disimpan
  function getWishes() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      return [];
    }
  }

  // Menghitung karakter
  wishInput.addEventListener("input", () => {
    wishCounter.textContent =
      `${wishInput.value.length} / 500`;
  });

  // Membuat kartu harapan
  function renderWishes() {
    const wishes = getWishes();

    wishList.querySelectorAll(".wish-note").forEach(card => {
      card.remove();
    });

    wishEmpty.style.display =
      wishes.length === 0 ? "block" : "none";

    wishes.forEach((wish, index) => {
      const card = document.createElement("article");
      card.className = "wish-note";

      const message = document.createElement("p");
      message.textContent = wish.message;

      const label = document.createElement("span");
      label.textContent =
        `A LITTLE WISH · ${String(index + 1).padStart(2, "0")}`;

      card.appendChild(message);
      card.appendChild(label);

      wishList.appendChild(card);
    });
  }

  // Menyimpan harapan
  saveButton.addEventListener("click", () => {

    const message = wishInput.value.trim();

    if (!message) {
      wishFeedback.textContent =
        "Tulis harapanmu terlebih dahulu ♡";
      wishInput.focus();
      return;
    }

    const wishes = getWishes();

    wishes.push({
      message: message,
      date: new Date().toISOString()
    });

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(wishes)
      );

      wishInput.value = "";
      wishCounter.textContent = "0 / 500";

      wishFeedback.textContent =
        "Your wish has found its place ♡";

      renderWishes();

    } catch (error) {
      wishFeedback.textContent =
        "Harapan belum dapat disimpan di browser ini.";
    }

  });

  // Menampilkan harapan yang sudah tersimpan
  renderWishes();

});

/* ==========================================
   FINAL CHAPTER - BIRTHDAY WISH
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const makeWishButton = document.getElementById("makeWishButton");
  const candleFlame = document.getElementById("candleFlame");
  const cakeInstruction = document.getElementById("cakeInstruction");
  const finalMessage = document.getElementById("finalMessage");

  // Hanya berjalan pada halaman final
  if (
    !makeWishButton ||
    !candleFlame ||
    !cakeInstruction ||
    !finalMessage
  ) {
    return;
  }

  let wishMade = false;

  makeWishButton.addEventListener("click", () => {

    if (wishMade) return;

    wishMade = true;

    // Mematikan lilin
    candleFlame.classList.add("extinguished");

    // Mengubah instruksi
    cakeInstruction.textContent =
      "May your wish come true, Mita. ♡";

    // Menonaktifkan tombol
    makeWishButton.disabled = true;
    makeWishButton.style.opacity = "0";
    makeWishButton.style.pointerEvents = "none";

    setTimeout(() => {
      makeWishButton.style.display = "none";
    }, 500);

    // Menampilkan pesan penutup
    setTimeout(() => {

      finalMessage.classList.add("visible");

      finalMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

    }, 900);

  });

});
