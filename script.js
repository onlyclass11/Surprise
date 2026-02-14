const lines = [
  "The day I saw you at Saraswati Puja 🪷, I fell in love with your eyes 👁.",
  "Those gol-gol ankhein, and that little bindi between them 🫠 — I swear, I forgot the whole world for a moment.",
  "And when we started talking, I knew… you are the one with whom I want to spend the rest of my life 🥹.",
  "I will buy you ROSES 🌹 (tum kaho toh lotus 🤭).",
  "I will buy you CHOCOLATES 🍫 (wo bhi Kit Kat).",
  "I will buy you a TEDDY 🧸.",
  "And I PROMISE, I will never, ever make you sad.",
  "I will HUG you at your lowest just to make you feel safe in my arms 🫂.",
  "I will KISS you softly on your forehead when you feel tired, on your cheeks when you blush, and one day, on your lips with all the love I carry in my heart 💋❤️.",
  "So today, with all my love and sincerity, I am PROPOSING to you…",
  "Will you be my VALENTINE? ❤️"
  ];
  
  let index = 0;
  const textElement = document.getElementById("text");
  const nextBtn = document.getElementById("nextBtn");
  const envelope = document.getElementById("envelope");
  const envelopeScreen = document.getElementById("envelopeScreen");
  const mainContent = document.getElementById("mainContent");
  
  /* Envelope Opening */
  envelope.addEventListener("click", () => {
    envelope.classList.add("open");
  
    setTimeout(() => {
      envelopeScreen.style.display = "none";
      mainContent.classList.remove("hidden");
    }, 900);
  });
  
  /* Typewriter Effect */
  function typeWriter(text, i = 0) {
    if (i < text.length) {
      textElement.innerHTML += text.charAt(i);
      setTimeout(() => typeWriter(text, i + 1), 35);
    }
  }
  
  nextBtn.addEventListener("click", () => {
    if (index < lines.length) {
      textElement.innerHTML = "";
      typeWriter(lines[index]);
      index++;
    } else {
      nextBtn.style.display = "none";
    }
  });
  
  /* Floating Balloons */
  const balloonContainer = document.querySelector(".balloon-container");
  
  function createBalloon() {
    const balloon = document.createElement("img");
    balloon.src = "balloon.png";
    balloon.classList.add("balloon");
  
    const size = Math.random() * 80 + 60;
    balloon.style.width = size + "px";
  
    balloon.style.left = Math.random() * 100 + "vw";
    balloon.style.animationDuration = (Math.random() * 6 + 6) + "s";
  
    balloonContainer.appendChild(balloon);
  
    setTimeout(() => {
      balloon.remove();
    }, 12000);
  }
  
  setInterval(createBalloon, 800);

